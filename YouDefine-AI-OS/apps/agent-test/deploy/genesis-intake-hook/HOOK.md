---
name: genesis-intake
description: "Genesis Telegram 수신 메시지를 You쌤 공통 업무 요청 계약으로 기록"
metadata:
  { "openclaw": { "emoji": "📥", "events": ["message:received"], "requires": { "bins": ["node"] } } }
---

# Genesis Intake

Telegram으로 들어온 실제 사용자 메시지를 공통 요청 JSON으로 기록한다.

- 토큰, 채팅 ID, 발신자 ID를 저장하지 않는다.
- 기록 실패가 Telegram 응답 처리를 막지 않도록 예외를 내부 처리한다.
- 게시, 발송, 제출, 정산, 개인정보 요청은 승인 필요로 표시한다.

