// 공용 유틸 — 훅 스크립트 4개가 공유. node 단독, 외부 의존 없음.
import fs from "node:fs";
import path from "node:path";

export const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();
export const STATE_DIR = path.join(ROOT, ".claude", "state");
export const SESSION_MARK = path.join(STATE_DIR, "session-start.json");

// 스캔 대상 (문서 층). Architecture-Constitution·apps·outputs(txt)·workboard·Inbox는 제외.
export const DOC_DIRS = ["concepts", "knowledge", "rules", "designs", "ledger"];
export const OUTPUT_DIRS = ["outputs"];
export const SKIP_DIRS = new Set([".git", ".claude", ".bkit", ".omc", "node_modules", "_trash", "_archive", "Architecture-Constitution", "apps", "Inbox", "workboard", "AKM-You"]);

export function readStdinJson() {
  try {
    const raw = fs.readFileSync(0, "utf8");
    return raw.trim() ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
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
    if (top) {
      curKey = top[1];
      const v = top[2].trim();
      fm[curKey] = v === "" ? {} : parseScalarOrList(v);
      continue;
    }
    const nested = line.match(/^\s{2,}([A-Za-z_][\w-]*):\s*(.*)$/);
    if (nested && curKey && typeof fm[curKey] === "object" && !Array.isArray(fm[curKey])) {
      fm[curKey][nested[1]] = parseScalarOrList(nested[2].trim());
      continue;
    }
    const item = line.match(/^\s*-\s+(.*)$/);
    if (item && curKey) {
      if (!Array.isArray(fm[curKey])) fm[curKey] = [];
      fm[curKey].push(item[1].trim());
    }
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

// 저장소 전체 id 색인 { id: relPath }
export function buildIdIndex() {
  const idx = new Map();
  const files = [...walkMd(ROOT)];
  // AKM-You는 스캔 제외지만 id 색인에는 포함 (관계 대상이 될 수 있음)
  walkMdInclude(path.join(ROOT, "AKM-You"), files);
  for (const f of files) {
    let text;
    try { text = fs.readFileSync(f, "utf8"); } catch { continue; }
    const fm = parseFrontmatter(text);
    if (fm && typeof fm.id === "string" && fm.id) {
      const rel = path.relative(ROOT, f).replace(/\\/g, "/");
      if (idx.has(fm.id)) idx.set(fm.id, idx.get(fm.id) + " | " + rel);
      else idx.set(fm.id, rel);
    }
  }
  return idx;
}
function walkMdInclude(dir, out) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (e.name.startsWith(".") || e.name === "_trash") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkMdInclude(p, out);
    else if (e.name.endsWith(".md")) out.push(p);
  }
}

export function rel(p) { return path.relative(ROOT, p).replace(/\\/g, "/"); }

export function isUnder(file, dirs) {
  const r = rel(path.resolve(ROOT, file));
  return dirs.some(d => r === d || r.startsWith(d + "/"));
}
