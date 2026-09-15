// PreToolUse(Write|Edit) — harness.config.json 의 frozen_files / frozen_prefixes 쓰기 차단 + .env 쓰기 차단. exit 2 + stderr.
import path from "node:path";
import { ROOT, CFG, readStdinJson, rel } from "./_lib.mjs";

const input = readStdinJson();
const fp = input?.tool_input?.file_path;
if (!fp) process.exit(0);
const r = rel(path.resolve(ROOT, fp));
if (CFG.frozen_files.includes(r)) { process.stderr.write(`[guard-frozen] ${r} 는 동결 파일이다 (harness.config.json frozen_files). 우회하지 말고 원본 위치에 기록한다.\n`); process.exit(2); }
if (CFG.frozen_prefixes.some(p => r.startsWith(p))) { process.stderr.write(`[guard-frozen] ${r} 는 사용자 관리 영역이다 (frozen_prefixes). 변경이 필요하면 사용자에게 요청한다.\n`); process.exit(2); }
if (/(^|\/)\.env(\.|$)/.test(r) && !/\.example$/.test(r)) { process.stderr.write(`[guard-frozen] ${r} — 비밀값 파일은 AI가 쓰지 않는다. 문서에는 변수명·위치만 적는다.\n`); process.exit(2); }
process.exit(0);
