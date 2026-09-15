// PostToolUse(Write|Edit) — 방금 쓴 .md 의 frontmatter·관계·위키링크 lint. 위반 시 exit 2 + stderr.
// 단독: node tools/hooks/lint-md.mjs <file>   또는   node tools/hooks/lint-md.mjs --all
import fs from "node:fs";
import path from "node:path";
import { ROOT, CFG, readStdinJson, parseFrontmatter, buildIdIndex, walkMd, walkMdAll, resolveExtraDir, rel, isUnder, safeRead } from "./_lib.mjs";

const TYPES = new Set(["concept", "case", "design", "moc", "rule", "knowledge", "ledger", "evidence", "knowledge-delta", "output"]);
const STATUS = new Set(["draft", "candidate", "reviewed", "confirmed", "deprecated", "archived", "hold"]);
const AUTHORITY = new Set(["canonical", "official", "reviewed", "confirmed", "working", "verified", "external", "unknown"]);
const FRESHNESS = new Set(["current", "stale", "review_due", "unknown"]);
const RELATION_KEYS = new Set(["part_of", "has_part", "depends_on", "related", "governed_by", "applies_to", "supersedes", "superseded_by", "evaluates"]);
const FOLDER_TARGET_KEYS = new Set(["applies_to"]);
const REQUIRED = ["id", "title", "type", "status", "version", "updated", "owner"];
const VIRTUAL = new Set(CFG.virtual_ids);
const DOC_DIRS = [...CFG.doc_dirs, CFG.ledger_dir];
// applies_to 대상 = 문서층 폴더명 + 프로젝트 루트에 실재하는 폴더명 (akm-metadata-standard: id 가 아니라 폴더명)
const FOLDERS = new Set([...DOC_DIRS, ...CFG.output_dirs].map(d => d.split("/").pop()));
try { for (const e of fs.readdirSync(ROOT, { withFileTypes: true })) if (e.isDirectory() && !e.name.startsWith(".")) FOLDERS.add(e.name); } catch {}

function lintFile(file, idIndex, fileIndex) {
  const problems = []; const r = rel(file);
  const text = safeRead(file); if (!text) return problems;
  const inDocs = isUnder(file, DOC_DIRS), inOutputs = isUnder(file, CFG.output_dirs);
  if (!inDocs && !inOutputs) return problems;
  const base = path.basename(file);
  if (base === "README.md" || base.startsWith("_template") || base.includes("-template")) return problems;
  if (CFG.lint_exclude_prefixes.some(p => r.startsWith(p))) return problems;
  const fm = parseFrontmatter(text);
  if (!fm) { if (inDocs) problems.push("frontmatter 없음 (문서층은 필수, akm-metadata-standard §2)"); return problems; }
  for (const k of REQUIRED) if (fm[k] === undefined || fm[k] === "" || (typeof fm[k] === "object" && !Array.isArray(fm[k]) && !Object.keys(fm[k]).length)) problems.push(`필수 필드 누락: ${k}`);
  if (fm.type && !TYPES.has(fm.type)) problems.push(`type 허용값 아님: ${fm.type}`);
  if (fm.status && !STATUS.has(fm.status)) problems.push(`status 허용값 아님: ${fm.status}`);
  if (fm.authority && !AUTHORITY.has(fm.authority)) problems.push(`authority 허용값 아님: ${fm.authority}`);
  if (fm.freshness && !FRESHNESS.has(fm.freshness)) problems.push(`freshness 허용값 아님: ${fm.freshness}`);
  if (typeof fm.id === "string" && idIndex.get(fm.id)?.includes(" | ")) problems.push(`id 중복: ${fm.id} → ${idIndex.get(fm.id)}`);
  const relations = (fm.relations && typeof fm.relations === "object" && !Array.isArray(fm.relations)) ? fm.relations : {};
  if (inOutputs && !(Array.isArray(relations.depends_on) && relations.depends_on.length)) problems.push("산출물은 relations.depends_on: [<case-id>] 필수 (doc-writing-principles §1-2)");
  for (const [k, v] of Object.entries(relations)) {
    if (!RELATION_KEYS.has(k)) problems.push(`허용되지 않은 관계어: ${k}`);
    const targets = Array.isArray(v) ? v : (v ? [v] : []);
    for (const t of targets) {
      if (FOLDER_TARGET_KEYS.has(k)) { if (!FOLDERS.has(t) && !idIndex.has(t)) problems.push(`relations.${k} 대상 폴더/id 없음: ${t}`); continue; }
      if (!idIndex.has(t) && !fileIndex.has(t) && !VIRTUAL.has(t)) problems.push(`relations.${k} 대상 id 없음: ${t}`);
    }
  }
  if (Array.isArray(relations.depends_on) && typeof fm.id === "string") {
    for (const t of relations.depends_on) {
      const tp = idIndex.get(t); if (!tp || tp.includes(" | ")) continue;
      const td = parseFrontmatter(safeRead(path.join(ROOT, tp)))?.relations?.depends_on;
      if (Array.isArray(td) && td.includes(fm.id)) problems.push(`depends_on 순환: ${fm.id} ↔ ${t}`);
    }
    if (fm.status === "confirmed") for (const t of relations.depends_on) {
      const tp = idIndex.get(t); if (!tp || tp.includes(" | ")) continue;
      const ts = parseFrontmatter(safeRead(path.join(ROOT, tp)))?.status;
      if (ts && ts !== "confirmed") problems.push(`confirmed 문서가 ${ts} 문서에 의존: ${t} (confirmed는 draft에 의존 불가)`);
    }
  }
  const body = text.slice(text.indexOf("\n---", 3) + 4);
  const links = new Set([...body.matchAll(/\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g)].map(m => m[1].trim()));
  for (const l of links) { if (l === "영문-id") continue; if (!idIndex.has(l) && !fileIndex.has(l) && !VIRTUAL.has(l)) problems.push(`위키링크 대상 없음: [[${l}]]`); }
  return problems;
}
function buildFileIndex() {
  const s = new Set(); for (const f of walkMd(ROOT)) s.add(path.basename(f, ".md")); s.add("INDEX");
  for (const d of CFG.index_extra_dirs) for (const f of walkMdAll(resolveExtraDir(d))) s.add(path.basename(f, ".md"));
  try { const idx = fs.readFileSync(path.join(ROOT, CFG.index_file), "utf8");
    for (const m of idx.matchAll(/^\|\s*\[\[([^\]|#]+)\]\]\s*\|[^\n]*\|\s*⬜\s*\|/gm)) s.add(m[1].trim()); } catch {}
  return s;
}
const args = process.argv.slice(2);
let targets = [];
if (args.includes("--all")) targets = walkMd(ROOT).filter(f => isUnder(f, DOC_DIRS) || isUnder(f, CFG.output_dirs));
else if (args[0]) targets = [path.resolve(ROOT, args[0])];
else { const fp = readStdinJson()?.tool_input?.file_path; if (!fp || !fp.endsWith(".md")) process.exit(0); targets = [path.resolve(ROOT, fp)]; }
const idIndex = buildIdIndex(), fileIndex = buildFileIndex();
let total = 0; const report = [];
for (const f of targets) { const p = lintFile(f, idIndex, fileIndex); if (p.length) { total += p.length; report.push(`${rel(f)}\n  - ` + p.join("\n  - ")); } }
if (total) { process.stderr.write(`[lint-md] ${total}건 위반\n` + report.join("\n") + "\n"); process.exit(args.length ? 1 : 2); }
if (args.length) process.stdout.write(`[lint-md] ${targets.length}개 파일 통과\n`);
process.exit(0);
