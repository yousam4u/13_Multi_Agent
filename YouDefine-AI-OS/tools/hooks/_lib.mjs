// harness-kit 공용 유틸 — 훅 4개가 공유. node 단독, 외부 의존 없음.
// 설정은 프로젝트 루트의 harness.config.json 에서 읽는다 (없으면 기본값).
import fs from "node:fs";
import path from "node:path";

export const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();
export const STATE_DIR = path.join(ROOT, ".claude", "state");
export const SESSION_MARK = path.join(STATE_DIR, "session-start.json");

const DEFAULTS = {
  kit_version: "1.0",
  os_root: "",
  project_id: path.basename(ROOT),
  wiki_dir: "wiki",
  doc_dirs: ["wiki/knowledge", "wiki/concepts", "wiki/rules", "wiki/designs"],
  ledger_dir: "wiki/ledger",
  output_dirs: ["wiki/outputs"],
  index_file: "wiki/INDEX.md",
  hold_file: "",
  frozen_files: [],
  frozen_prefixes: [],
  skip_dirs: [".git", ".claude", ".obsidian", ".bkit", ".omc", "node_modules", "_trash", "_archive", "__pycache__", ".venv", "venv", "dist", "build", ".next"],
  virtual_ids: ["youdefine-ai-os"],
  session_pointers: [],
  index_extra_dirs: [],        // skip_dirs 라 lint 는 안 하지만 id 색인·링크 대상으로는 포함할 폴더 (예: AKM-You/knowledge)
  lint_exclude_prefixes: [],   // 원전 보관 폴더 등 frontmatter 규칙을 적용하지 않는 경로 접두어
};

export function loadConfig() {
  let cfg = {};
  try { cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "harness.config.json"), "utf8")); } catch {}
  const c = { ...DEFAULTS, ...cfg };
  if (!c.hold_file) c.hold_file = `${c.wiki_dir}/knowledge/k-${c.project_id}.md`;
  if (!c.virtual_ids.includes(c.project_id)) c.virtual_ids = [...c.virtual_ids, c.project_id];
  return c;
}
export const CFG = loadConfig();
export const SKIP_DIRS = new Set(CFG.skip_dirs);

export function readStdinJson() {
  try { const raw = fs.readFileSync(0, "utf8"); return raw.trim() ? JSON.parse(raw) : {}; } catch { return {}; }
}

export function walkMd(dir, out = []) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkMd(p, out);
    else if (e.isFile() && e.name.endsWith(".md")) out.push(p);
  }
  return out;
}

export function parseFrontmatter(text) {
  if (!text.startsWith("---")) return null;
  const end = text.indexOf("\n---", 3);
  if (end < 0) return null;
  const block = text.slice(3, end).replace(/^\r?\n/, "");
  const fm = {};
  let curKey = null;
  for (const rawLine of block.split(/\r?\n/)) {
    const line = rawLine.replace(/\t/g, "  ");
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const top = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (top) { curKey = top[1]; const v = top[2].trim(); fm[curKey] = v === "" ? {} : parseScalarOrList(v); continue; }
    const nested = line.match(/^\s{2,}([A-Za-z_][\w-]*):\s*(.*)$/);
    if (nested && curKey && typeof fm[curKey] === "object" && !Array.isArray(fm[curKey])) { fm[curKey][nested[1]] = parseScalarOrList(nested[2].trim()); continue; }
    const item = line.match(/^\s*-\s+(.*)$/);
    if (item && curKey) { if (!Array.isArray(fm[curKey])) fm[curKey] = []; fm[curKey].push(item[1].trim()); }
  }
  return fm;
}
function parseScalarOrList(v) {
  if (v.startsWith("[") && v.endsWith("]")) {
    const inner = v.slice(1, -1).trim();
    return inner ? inner.split(",").map(s => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean) : [];
  }
  return v.replace(/^["']|["']$/g, "");
}

// index_extra_dirs 항목을 절대 경로로 푼다. 절대 경로(다른 프로젝트·OS 폴더)면 그대로, 아니면 ROOT 기준 상대경로로 본다.
export function resolveExtraDir(d) { return path.isAbsolute(d) ? d : path.join(ROOT, d); }

// 저장소(wiki 층) id 색인 { id: relPath 또는 절대경로(ROOT 밖) }. 여러 파일이 같은 id면 " | "로 이어 붙는다.
export function buildIdIndex() {
  const idx = new Map();
  const files = walkMd(ROOT);
  for (const d of CFG.index_extra_dirs) walkMdAll(resolveExtraDir(d), files);
  for (const f of files) {
    let text; try { text = fs.readFileSync(f, "utf8"); } catch { continue; }
    const fm = parseFrontmatter(text);
    if (fm && typeof fm.id === "string" && fm.id) {
      const relPath = path.relative(ROOT, f).replace(/\\/g, "/");
      const r = relPath.startsWith("..") ? f.replace(/\\/g, "/") : relPath; // ROOT 밖(다른 프로젝트·OS)이면 절대경로로 표시
      idx.set(fm.id, idx.has(fm.id) ? idx.get(fm.id) + " | " + r : r);
    }
  }
  return idx;
}

// skip_dirs 무시하고 걷는다 (index_extra_dirs 전용). 숨김·_trash 만 제외
export function walkMdAll(dir, out = []) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    if (e.name.startsWith(".") || e.name === "_trash" || e.name === "node_modules") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkMdAll(p, out);
    else if (e.isFile() && e.name.endsWith(".md")) out.push(p);
  }
  return out;
}

export function rel(p) { return path.relative(ROOT, p).replace(/\\/g, "/"); }
export function isUnder(file, dirs) {
  const r = rel(path.resolve(ROOT, file));
  return dirs.some(d => r === d || r.startsWith(d + "/"));
}
export function safeRead(p) { try { return fs.readFileSync(p, "utf8"); } catch { return ""; } }
