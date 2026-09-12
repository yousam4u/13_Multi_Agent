// Stop — 복식 기입 대차 검사.
// 이 세션에서 지식 문서(concepts/knowledge/rules/designs)가 바뀌었는데 ledger/에 아무 기록도 없으면
// 종료를 막고(decision: block) 원장 기록을 요구한다. stop_hook_active면(이미 한 번 막았으면) 통과시켜 무한 루프를 피한다.
import fs from "node:fs";
import path from "node:path";
import { ROOT, SESSION_MARK, readStdinJson, walkMd, rel, isUnder } from "./_lib.mjs";

const input = readStdinJson();
if (input.stop_hook_active) process.exit(0);

let since = 0;
try { since = JSON.parse(fs.readFileSync(SESSION_MARK, "utf8")).startedAt || 0; } catch {}
if (!since) process.exit(0);

const KNOWLEDGE_DIRS = ["concepts", "knowledge", "rules", "designs"];
const changed = walkMd(ROOT).filter(f => isUnder(f, KNOWLEDGE_DIRS) && fs.statSync(f).mtimeMs > since);
if (!changed.length) process.exit(0);

const ledgerTouched = walkMd(path.join(ROOT, "ledger")).some(f => fs.statSync(f).mtimeMs > since);
if (ledgerTouched) process.exit(0);

const list = changed.map(f => "  · " + rel(f)).join("\n");
const reason = `[stop-balance] 대차 불일치: 이 세션에서 지식 문서 ${changed.length}개가 바뀌었는데 ledger/에 기록이 없다.\n${list}\n` +
  `복식 기입 규칙(double-entry-knowledge §2): 실행 원장 1행 + 지식 원장 delta. ` +
  `지금 할 것 — (1) Supabase action_ledger에 INSERT할 행을 사용자에게 제시하거나 사용자 승인 하에 INSERT, (2) 해당 k-문서 delta 이력에 한 줄 추가 또는 ledger/에 evidence·delta 파일 작성. 단순 오타 수정이면 그렇게 밝히고 종료해도 된다.`;

process.stdout.write(JSON.stringify({ decision: "block", reason }));
process.exit(0);
