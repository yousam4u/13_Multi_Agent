// SessionStart — 세션 시작 시각을 기록하고, 열린 HOLD·최근 evidence·규칙 포인터를 요약 출력한다.
// stdout은 Claude의 컨텍스트에 추가된다.
import fs from "node:fs";
import path from "node:path";
import { ROOT, STATE_DIR, SESSION_MARK, rel } from "./_lib.mjs";

fs.mkdirSync(STATE_DIR, { recursive: true });
fs.writeFileSync(SESSION_MARK, JSON.stringify({ startedAt: Date.now(), iso: new Date().toISOString() }));

const lines = [];
lines.push("[YouDefine-AI-OS 하네스] 세션 시작 " + new Date().toISOString().slice(0, 16).replace("T", " "));
lines.push("");

// 1) k-doc-system HOLD 요약 (취소선 ~~...~~ 항목 제외)
try {
  const kd = fs.readFileSync(path.join(ROOT, "knowledge", "k-doc-system.md"), "utf8");
  const m = kd.match(/## HOLD[^\n]*\n([\s\S]*?)(?=\n## |\n*$)/);
  if (m) {
    const items = m[1].split(/\r?\n/).filter(l => l.trim().startsWith("- ") && !l.trim().startsWith("- ~~"));
    lines.push(`열린 HOLD (knowledge/k-doc-system.md): ${items.length}건`);
    for (const it of items.slice(0, 6)) lines.push("  · " + it.trim().slice(2, 110));
  }
} catch { lines.push("(k-doc-system.md 읽기 실패)"); }

// 2) 최근 evidence ledger 3개
try {
  const led = path.join(ROOT, "ledger");
  const ev = fs.readdirSync(led).filter(f => f.startsWith("evidence-") && f.endsWith(".md"))
    .map(f => ({ f, t: fs.statSync(path.join(led, f)).mtimeMs })).sort((a, b) => b.t - a.t).slice(0, 3);
  if (ev.length) {
    lines.push("");
    lines.push("최근 evidence ledger:");
    for (const e of ev) lines.push("  · ledger/" + e.f);
  }
} catch {}

// 3) 고정 포인터
lines.push("");
lines.push("먼저 읽기: AKM-You/knowledge/akm-operating-pointers.md → INDEX.md 상단 → CLAUDE.md 수명주기");
lines.push("실행 원장 SSOT = Supabase action_ledger (AfterSchool-Pro). ledger/action-ledger.md는 동결(쓰기 차단).");
lines.push("검수는 /review <파일>. 리뷰어는 정본을 고치지 않는다.");

process.stdout.write(lines.join("\n") + "\n");
