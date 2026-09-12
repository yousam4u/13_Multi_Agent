// PreToolUse(Write|Edit) — 동결 파일 쓰기를 차단한다. exit 2 + stderr = 차단 사유가 Claude에게 전달된다.
import path from "node:path";
import { ROOT, readStdinJson, rel } from "./_lib.mjs";

const FROZEN = [
  "ledger/action-ledger.md",          // #33까지 동결 미러. 신규 기입은 Supabase action_ledger
];
const FROZEN_PREFIX = [
  "AKM-You/tools/",                    // 예약작업 스크립트 — 사용자 관리
];

const input = readStdinJson();
const fp = input?.tool_input?.file_path;
if (!fp) process.exit(0);

const r = rel(path.resolve(ROOT, fp));
if (FROZEN.includes(r)) {
  process.stderr.write(`[guard-frozen] ${r} 는 동결 파일이다. 실행 원장 신규 행은 Supabase public.action_ledger(AfterSchool-Pro)에 INSERT한다 (CLAUDE.md §SSOT).\n`);
  process.exit(2);
}
if (FROZEN_PREFIX.some(p => r.startsWith(p))) {
  process.stderr.write(`[guard-frozen] ${r} 는 사용자 관리 영역이다. 변경이 필요하면 사용자에게 요청한다.\n`);
  process.exit(2);
}
process.exit(0);
