// PostToolUse(Write|Edit) — 방금 쓴 .md 문서의 frontmatter·관계·링크를 lint한다.
// 위반 시 exit 2 + stderr → Claude에게 피드백(이미 쓰인 파일은 되돌리지 않고 고치게 한다).
// 단독 실행: node tools/hooks/lint-md.mjs <file>  또는  node tools/hooks/lint-md.mjs --all
import fs from "node:fs";
import path from "node:path";
import { ROOT, DOC_DIRS, OUTPUT_DIRS, readStdinJson, parseFrontmatter, buildIdIndex, walkMd, rel, isUnder } from "./_lib.mjs";

// ontology 7종 + 실사용 확장 3종(evidence·knowledge-delta: ledger/*-template.md 가 정의, output: doc-writing-principles §1-2)
const TYPES = new Set(["concept", "case", "design", "moc", "rule", "knowledge", "ledger", "evidence", "knowledge-delta", "output"]);
// 가상 노드: 문서로 존재하지 않지만 관계 대상으로 허용 (ontology §5 최상위 시스템)
const VIRTUAL_IDS = new Set(["youdefine-ai-os"]);
// applies_to 는 id가 아니라 폴더명을 가리킨다 (akm-metadata-standard frontmatter 관례)
const FOLDER_TARGET_KEYS = new Set(["applies_to"]);
const FOLDERS = new Set(["concepts", "knowledge", "rules", "designs", "ledger", "outputs", "workboard", "apps", "AKM-You"]);
// 원전 보관 폴더 — INDEX가 폴더 단위로 등록, 문서층 frontmatter 규칙 미적용
const ARCHIVE_PREFIX = ["knowledge/afterschool-harness/", "knowledge/afterschool-legacy/"];
// akm-metadata-standard v1.1 (2026-09-12): hold·verified·evaluates 추가
const STATUS = new Set(["draft", "candidate", "reviewed", "confirmed", "deprecated", "archived", "hold"]);
const AUTHORITY = new Set(["canonical", "official", "reviewed", "confirmed", "working", "verified", "external", "unknown"]);
const FRESHNESS = new Set(["current", "stale", "review_due", "unknown"]);
const RELATION_KEYS = new Set(["part_of", "has_part", "depends_on", "related", "governed_by", "applies_to", "supersedes", "superseded_by", "evaluates"]);
const REQUIRED = ["id", "title", "type", "status", "version", "updated", "owner"];

function lintFile(file, idIndex, fileIndex) {
  const problems = [];
  const r = rel(file);
  let text;
  try { text = fs.readFileSync(file, "utf8"); } catch { return problems; }

  const inDocs = isUnder(file, DOC_DIRS);
  const inOutputs = isUnder(file, OUTPUT_DIRS);
  if (!inDocs && !inOutputs) return problems;
  if (path.basename(file) === "README.md" || path.basename(file).startsWith("_template")) return problems;
  if (ARCHIVE_PREFIX.some(p => r.startsWith(p))) return problems;

  const fm = parseFrontmatter(text);
  if (!fm) {
    if (inDocs) problems.push("frontmatter 없음 (문서층은 필수, akm-metadata-standard §2)");
    return problems; // 산출물은 frontmatter 비강제
  }
  for (const k of REQUIRED) if (fm[k] === undefined || fm[k] === "" || (typeof fm[k] === "object" && !Array.isArray(fm[k]) && !Object.keys(fm[k]).length)) problems.push(`필수 필드 누락: ${k}`);
  if (fm.type && !TYPES.has(fm.type)) problems.push(`type 허용값 아님: ${fm.type}`);
  if (fm.status && !STATUS.has(fm.status)) problems.push(`status 허용값 아님: ${fm.status}`);
  if (fm.authority && !AUTHORITY.has(fm.authority)) problems.push(`authority 허용값 아님: ${fm.authority}`);
  if (fm.freshness && !FRESHNESS.has(fm.freshness)) problems.push(`freshness 허용값 아님: ${fm.freshness}`);

  // id 유일성
  if (typeof fm.id === "string" && idIndex.get(fm.id)?.includes(" | ")) problems.push(`id 중복: ${fm.id} → ${idIndex.get(fm.id)}`);

  // 산출물: depends_on 필수 (doc-writing-principles §1-2, 2026-09-12)
  const relations = (fm.relations && typeof fm.relations === "object" && !Array.isArray(fm.relations)) ? fm.relations : {};
  if (inOutputs && !(Array.isArray(relations.depends_on) && relations.depends_on.length)) problems.push("산출물은 relations.depends_on: [<case-id>] 필수 (doc-writing-principles §1-2)");

  // relations 대상 실존 + 관계어 허용
  for (const [k, v] of Object.entries(relations)) {
    if (!RELATION_KEYS.has(k)) problems.push(`허용되지 않은 관계어: ${k}`);
    const targets = Array.isArray(v) ? v : (v ? [v] : []);
    for (const t of targets) {
      if (FOLDER_TARGET_KEYS.has(k)) { if (!FOLDERS.has(t) && !idIndex.has(t)) problems.push(`relations.${k} 대상 폴더/id 없음: ${t}`); continue; }
      if (!idIndex.has(t) && !fileIndex.has(t) && !VIRTUAL_IDS.has(t)) problems.push(`relations.${k} 대상 id 없음: ${t}`);
    }
  }
  // depends_on 순환 (2단계)
  if (Array.isArray(relations.depends_on) && typeof fm.id === "string") {
    for (const t of relations.depends_on) {
      const tp = idIndex.get(t); if (!tp || tp.includes(" | ")) continue;
      const tfm = parseFrontmatter(safeRead(path.join(ROOT, tp)));
      const td = tfm?.relations?.depends_on;
      if (Array.isArray(td) && td.includes(fm.id)) problems.push(`depends_on 순환: ${fm.id} ↔ ${t}`);
    }
    // 판단 27: confirmed는 draft에 의존 불가
    if (fm.status === "confirmed") for (const t of relations.depends_on) {
      const tp = idIndex.get(t); if (!tp || tp.includes(" | ")) continue;
      const ts = parseFrontmatter(safeRead(path.join(ROOT, tp)))?.status;
      if (ts && ts !== "confirmed") problems.push(`confirmed 문서가 ${ts} 문서에 의존: ${t} (k-doc-system 판단 27)`);
    }
  }

  // 위키링크 대상
  const body = text.slice(text.indexOf("\n---", 3) + 4);
  const links = new Set([...body.matchAll(/\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g)].map(m => m[1].trim()));
  for (const l of links) {
    if (l === "영문-id") continue; // 규칙 문서의 예시 표기
    if (!idIndex.has(l) && !fileIndex.has(l)) problems.push(`위키링크 대상 없음: [[${l}]]`);
  }
  return problems;
}

function safeRead(p) { try { return fs.readFileSync(p, "utf8"); } catch { return ""; } }

function buildFileIndex() {
  const s = new Set();
  for (const f of walkMd(ROOT)) s.add(path.basename(f, ".md"));
  s.add("INDEX");
  // ontology §3: 미작성 문서를 가리키려면 INDEX에 ⬜(예정)로 먼저 등록한다 → 그 id는 관계·링크 대상으로 허용
  try {
    const idx = fs.readFileSync(path.join(ROOT, "INDEX.md"), "utf8");
    for (const m of idx.matchAll(/^\|\s*\[\[([^\]|#]+)\]\]\s*\|[^\n]*\|\s*⬜\s*\|/gm)) s.add(m[1].trim());
  } catch {}
  return s;
}

// ---- main
const args = process.argv.slice(2);
let targets = [];
if (args.includes("--all")) {
  targets = walkMd(ROOT).filter(f => isUnder(f, DOC_DIRS) || (isUnder(f, OUTPUT_DIRS) && f.endsWith(".md")));
} else if (args[0]) {
  targets = [path.resolve(ROOT, args[0])];
} else {
  const input = readStdinJson();
  const fp = input?.tool_input?.file_path;
  if (!fp || !fp.endsWith(".md")) process.exit(0);
  targets = [path.resolve(ROOT, fp)];
}

const idIndex = buildIdIndex();
const fileIndex = buildFileIndex();
let total = 0;
const report = [];
for (const f of targets) {
  const probs = lintFile(f, idIndex, fileIndex);
  if (probs.length) { total += probs.length; report.push(`${rel(f)}\n  - ` + probs.join("\n  - ")); }
}
if (total) {
  process.stderr.write(`[lint-md] ${total}건 위반\n` + report.join("\n") + "\n");
  process.exit(args.length ? 1 : 2);
}
if (args.length) process.stdout.write(`[lint-md] ${targets.length}개 파일 통과\n`);
process.exit(0);
