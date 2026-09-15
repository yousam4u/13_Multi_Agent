// SessionStart — 세션 시작 시각 기록 + 열린 HOLD·최근 evidence·선독 포인터 요약. stdout은 Claude 컨텍스트에 들어간다.
import fs from "node:fs";
import path from "node:path";
import { ROOT, CFG, STATE_DIR, SESSION_MARK } from "./_lib.mjs";

fs.mkdirSync(STATE_DIR, { recursive: true });
fs.writeFileSync(SESSION_MARK, JSON.stringify({ startedAt: Date.now(), iso: new Date().toISOString() }));

const L = [];
L.push(`[${CFG.project_id} 하네스 v${CFG.kit_version}] 세션 시작 ` + new Date().toISOString().slice(0, 16).replace("T", " "));
L.push("");
try {
  const kd = fs.readFileSync(path.join(ROOT, CFG.hold_file), "utf8");
  const m = kd.match(/## HOLD[^\n]*\n([\s\S]*?)(?=\n## |\n*$)/);
  if (m) {
    const items = m[1].split(/\r?\n/).filter(l => l.trim().startsWith("- ") && !l.trim().startsWith("- ~~"));
    L.push(`열린 HOLD (${CFG.hold_file}): ${items.length}건`);
    for (const it of items.slice(0, 6)) L.push("  · " + it.trim().slice(2, 110));
  }
} catch { L.push(`(HOLD 파일 없음: ${CFG.hold_file} — 프로젝트 판단 노트를 먼저 만든다)`); }
try {
  const led = path.join(ROOT, CFG.ledger_dir);
  const ev = fs.readdirSync(led).filter(f => f.startsWith("evidence-") && f.endsWith(".md") && !f.includes("template"))
    .map(f => ({ f, t: fs.statSync(path.join(led, f)).mtimeMs })).sort((a, b) => b.t - a.t).slice(0, 3);
  if (ev.length) { L.push(""); L.push("최근 evidence ledger:"); for (const e of ev) L.push(`  · ${CFG.ledger_dir}/${e.f}`); }
} catch {}
L.push("");
const ptr = [CFG.index_file, CFG.hold_file, ...CFG.session_pointers].filter(Boolean);
L.push("먼저 읽기: " + ptr.join(" → ") + " → CLAUDE.md 수명주기");
if (CFG.os_root) L.push(`규칙 원본: ${CFG.os_root}/rules/ (verification-policy · reviewer-output-contract · akm-metadata-standard)`);
L.push("검수는 /review <파일>. 리뷰어는 정본을 고치지 않는다. 지식 문서를 고치면 ledger에 기록 없이는 세션이 안 끝난다.");
process.stdout.write(L.join("\n") + "\n");
