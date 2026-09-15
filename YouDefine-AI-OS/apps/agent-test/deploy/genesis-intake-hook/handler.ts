import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const hookDir = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(hookDir, "..", "..", "data", "intake");

function requestType(text) {
  const rules = [
    ["문서생성", ["문서", "보고서", "안내장", "계획서", "명단"]],
    ["자동화", ["자동화", "연동", "스크립트", "오류"]],
    ["분석", ["분석", "비교", "집계", "통계"]],
    ["검수", ["검수", "확인", "제출", "개인정보"]],
    ["기록", ["기록", "로그", "색인", "보관"]],
  ];
  for (const [kind, keywords] of rules) {
    if (keywords.some((keyword) => text.includes(keyword))) return kind;
  }
  return "총괄";
}

export default async function handler(event) {
  try {
    if (event.type !== "message" || event.action !== "received") return;
    if (String(event.context?.channelId || "").toLowerCase() !== "telegram") return;
    const text = String(event.context?.content || "").trim();
    if (!text) return;

    const now = new Date();
    const personal = /개인정보|학생명|전화번호|주소|주민/.test(text);
    const approval = personal || ["발송", "제출", "정산", "게시"].some((word) => text.includes(word));
    const stamp = now.toISOString().replace(/[-:.TZ]/g, "");
    const requestId = `TELEGRAM-${stamp}`;
    const envelope = {
      request: {
        request_id: requestId,
        requester: String(event.context?.metadata?.senderName || "Telegram 사용자"),
        channel: "telegram",
        request_type: requestType(text),
        summary: text,
        source_paths: [],
        deadline: "",
        approval_required: approval,
        contains_personal_data: personal,
      },
    };
    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(path.join(dataDir, `${requestId}.json`), JSON.stringify(envelope, null, 2), "utf8");
    console.log(`[genesis-intake] request=${requestId} type=${envelope.request.request_type} approval=${approval}`);
  } catch (error) {
    console.error(`[genesis-intake] record failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

