#!/usr/bin/env node
// harness-kit 설치기 — 어떤 프로젝트에든 하네스·루프·wiki·리뷰어 4명·/review 를 심는다. 멱등(여러 번 실행해도 안전).
// 사용: node install.mjs <대상 폴더> [--project-id <id>] [--action-ledger "<원장 위치>"] [--dry-run] [--force]
//   --force : 이미 있는 훅·리뷰어·스킬 파일을 키트 최신본으로 덮어쓴다 (CLAUDE.md 는 키트 블록만 교체, wiki 는 절대 덮어쓰지 않음)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KIT = path.dirname(fileURLToPath(import.meta.url));
const OS_ROOT = path.resolve(KIT, "..", "..").replace(/\\/g, "/");
const KIT_VERSION = JSON.parse(fs.readFileSync(path.join(KIT, "kit.json"), "utf8")).version;
const args = process.argv.slice(2);
const target = args.find(a => !a.startsWith("--"));
if (!target) { console.error("사용: node install.mjs <대상 폴더> [--project-id <id>] [--action-ledger <위치>] [--dry-run] [--force]"); process.exit(1); }
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const DRY = args.includes("--dry-run"), FORCE = args.includes("--force");
const T = path.resolve(target);
const PROJECT_ID = opt("--project-id") || path.basename(T).toLowerCase().replace(/[^a-z0-9가-힣_-]+/g, "-");
const ACTION_LEDGER = opt("--action-ledger") || "wiki/ledger/ (실행 원장 SSOT 를 정하면 여기 적는다)";
const DATE = new Date().toISOString().slice(0, 10);
// 이미 harness.config.json 이 있으면 그 경로 설정을 존중한다 (OS 자신처럼 루트가 wiki 인 경우)
let existingCfg = null; try { existingCfg = JSON.parse(fs.readFileSync(path.join(T, "harness.config.json"), "utf8")); } catch {}
const WIKI = existingCfg?.wiki_dir ?? "wiki";
const j = (...p) => p.filter(s => s && s !== ".").join("/");
const INDEX_FILE = existingCfg?.index_file ?? j(WIKI, "INDEX.md");
const HOLD_FILE = existingCfg?.hold_file ?? j(WIKI, "knowledge", `k-${PROJECT_ID}.md`);
const LEDGER_DIR = existingCfg?.ledger_dir ?? j(WIKI, "ledger");
const KNOWLEDGE_DIR = path.posix.dirname(HOLD_FILE);
const VARS = { OS_ROOT, PROJECT_ID, KIT_VERSION, DATE, ACTION_LEDGER, INDEX_FILE, HOLD_FILE, LEDGER_DIR, WIKI_DIR: WIKI };
const fill = s => s.replace(/\{\{(\w+)\}\}/g, (_, k) => VARS[k] ?? `{{${k}}}`);
const log = [];
const act = (kind, relp) => log.push(`${kind.padEnd(8)} ${relp}`);

function put(relp, content, { overwrite = false } = {}) {
  const dst = path.join(T, relp);
  const exists = fs.existsSync(dst);
  if (exists && !overwrite) { act("keep", relp); return; }
  act(exists ? "update" : "create", relp);
  if (DRY) return;
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, content);
}
const tpl = relp => fs.readFileSync(path.join(KIT, "templates", relp), "utf8");
// 원장·판단노트 템플릿은 키트에 사본을 두지 않고 OS 원본(SSOT)에서 읽는다
const osTpl = relp => fs.readFileSync(path.join(OS_ROOT, relp), "utf8");

// 1) 설정
put("harness.config.json", fill(tpl("harness.config.json")));
// 2) 훅 (키트 원본 복사 — 코드는 복사본이어도 되지만 kit_version 으로 구버전을 audit 가 잡는다)
for (const f of fs.readdirSync(path.join(KIT, "hooks"))) put(`tools/hooks/${f}`, fs.readFileSync(path.join(KIT, "hooks", f), "utf8"), { overwrite: FORCE });
// 3) 리뷰어 4명 + /review
for (const f of fs.readdirSync(path.join(KIT, "templates", "agents"))) put(`.claude/agents/${f}`, fill(tpl(`agents/${f}`)), { overwrite: FORCE });
put(".claude/skills/review/SKILL.md", fill(tpl("skills/review/SKILL.md")), { overwrite: FORCE });
// 4) settings.json — hooks 키만 병합 (기존 permissions 등은 보존)
{
  const dst = path.join(T, ".claude", "settings.json");
  const kitHooks = JSON.parse(tpl("settings.json")).hooks;
  let cur = {}; let exists = false;
  try { cur = JSON.parse(fs.readFileSync(dst, "utf8")); exists = true; } catch {}
  cur.hooks = cur.hooks || {};
  let changed = false;
  for (const [ev, arr] of Object.entries(kitHooks)) {
    const have = JSON.stringify(cur.hooks[ev] || []);
    const need = JSON.stringify(arr);
    if (have.includes("tools/hooks/")) continue; // 이미 키트 훅이 걸려 있음
    cur.hooks[ev] = [...(cur.hooks[ev] || []), ...arr]; changed = true;
  }
  if (changed) { act(exists ? "update" : "create", ".claude/settings.json"); if (!DRY) { fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.writeFileSync(dst, JSON.stringify(cur, null, 2) + "\n"); } }
  else act("keep", ".claude/settings.json");
}
// 5) CLAUDE.md — 없으면 생성, 있으면 키트 블록(첫 줄~"## 프로젝트 고유 규칙" 직전)만 삽입/교체
{
  const dst = path.join(T, "CLAUDE.md");
  const kitDoc = fill(tpl("CLAUDE.md"));
  const MARK = "<!-- harness-kit v";
  const CUT = "<!-- 아래는 프로젝트 고유 내용. 키트 갱신 시 위 블록만 교체된다. -->";
  const kitBlock = kitDoc.slice(0, kitDoc.indexOf(CUT) + CUT.length);
  if (!fs.existsSync(dst)) put("CLAUDE.md", kitDoc);
  else {
    const cur = fs.readFileSync(dst, "utf8");
    if (cur.includes(MARK)) {
      if (FORCE) { const i = cur.indexOf(CUT); const next = kitBlock + cur.slice(i + CUT.length); act("update", "CLAUDE.md (키트 블록 교체)"); if (!DRY) fs.writeFileSync(dst, next); }
      else act("keep", "CLAUDE.md");
    } else {
      // 기존 CLAUDE.md 는 프로젝트 고유 규칙으로 보존하고 키트 블록을 위에 얹는다
      const next = kitBlock + "\n## 프로젝트 고유 규칙 (기존 CLAUDE.md 보존)\n\n" + cur;
      act("update", "CLAUDE.md (키트 블록 상단 삽입, 기존 내용 보존)"); if (!DRY) fs.writeFileSync(dst, next);
    }
  }
}
// 6) wiki 뼈대 — 절대 덮어쓰지 않음
put(INDEX_FILE, fill(tpl("wiki/INDEX.md")));
put(HOLD_FILE, fill(tpl("wiki/knowledge/k-project.md")));
if (T !== OS_ROOT.replace(/\//g, path.sep) && path.resolve(T) !== path.resolve(OS_ROOT)) {
  put(j(KNOWLEDGE_DIR, "_template.md"), osTpl("knowledge/_template.md"));
  put(j(LEDGER_DIR, "evidence-ledger-template.md"), osTpl("ledger/evidence-ledger-template.md"));
  put(j(LEDGER_DIR, "knowledge-delta-template.md"), osTpl("ledger/knowledge-delta-template.md"));
} else act("keep", "(OS 자신: 원장·판단노트 템플릿은 원본 그대로)");
// 7) .gitignore 에 .env 와 .claude/state 보장
{
  const dst = path.join(T, ".gitignore");
  const cur = fs.existsSync(dst) ? fs.readFileSync(dst, "utf8") : "";
  const need = [".env", ".env.*", "!.env.example", ".claude/state/"].filter(l => !cur.split(/\r?\n/).includes(l));
  if (need.length) { act(cur ? "update" : "create", `.gitignore (+${need.join(" ")})`); if (!DRY) fs.writeFileSync(dst, (cur ? cur.replace(/\s*$/, "\n") : "") + need.join("\n") + "\n"); }
  else act("keep", ".gitignore");
}

console.log(`harness-kit v${KIT_VERSION} → ${T}${DRY ? "  (dry-run: 아무것도 쓰지 않음)" : ""}`);
console.log(`project_id=${PROJECT_ID}  os_root=${OS_ROOT}`);
console.log(log.map(l => "  " + l).join("\n"));
console.log(`\n다음: (1) AKM-You/INDEX.md 활성 프로젝트 표에 한 줄 등록  (2) node "${OS_ROOT}/AKM-You/harness-kit/audit.mjs" "${T}"  (3) 첫 /review 실행`);
