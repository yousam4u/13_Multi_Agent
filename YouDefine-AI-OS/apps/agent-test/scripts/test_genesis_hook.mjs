import handler from "../deploy/genesis-intake-hook/handler.ts";

await handler({
  type: "message",
  action: "received",
  context: {
    channelId: "telegram",
    content: "현재 에이전트 운영 현황 보고서를 검수 후 게시해줘",
    metadata: { senderName: "테스트 사용자" },
  },
});

console.log("PASS: genesis intake hook simulated message");

