// Stop — 복식 기입 대차 검사. 이 세션에서 doc_dirs 문서가 바뀌었는데 ledger_dir 에 기록이 없으면 종료 차단.
import fs from "node:fs";
import path from "node:path";
import { ROOT, CFG, SESSION_MARK, readStdinJson, walkMd, rel, isUnder } from "./_lib.mjs";

const input = readStdinJson();
if (input.stop_hook_active) process.exit(0);
let since = 0;
try { since = JSON.parse(fs.readFileSync(SESSION_MARK, "utf8")).startedAt || 0; } catch {}
if (!since) process.exit(0);

const changed = walkMd(ROOT).filter(f => isUnder(f, CFG.doc_dirs) && !path.basename(f).startsWith("_template") && fs.statSync(f).mtimeMs > since);
if (!changed.length) process.exit(0);
const ledgerTouched = walkMd(path.join(ROOT, CFG.ledger_dir)).some(f => fs.statSync(f).mtimeMs > since);
if (ledgerTouched) process.exit(0);

const list = changed.map(f => "  · " + rel(f)).join("\n");
const reason = `[stop-balance] 대차 불일치: 이 세션에서 지식 문서 ${changed.length}개가 바뀌었는데 ${CFG.ledger_dir}/ 에 기록이 없다.\n${list}\n` +
  `복식 기입 규칙: 실행 원장 1행 + 지식 원장 delta. 지금 할 것 — (1) 실행 원장 행을 사용자에게 제시, (2) 해당 k-문서 delta 이력에 한 줄 추가 또는 ${CFG.ledger_dir}/ 에 evidence·delta 파일 작성. 단순 오타 수정이면 그렇게 밝히고 종료해도 된다.`;
process.stdout.write(JSON.stringify({ decision: "block", reason }));
process.exit(0);
