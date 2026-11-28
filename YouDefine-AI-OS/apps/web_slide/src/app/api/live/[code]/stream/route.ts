import type { NextRequest } from "next/server";
import { readInstructor } from "@/lib/http";
import { liveSync, studentCount } from "@/lib/sync/local-sync";
import { forStudent, toClientState } from "@/lib/sync/types";
import type { LiveEvent } from "@/lib/types";

export async function GET(request: NextRequest, context: { params: Promise<{ code: string }> }) {
  const { code } = await context.params;
  if (!/^\d{4}$/.test(code)) {
    return Response.json({ error: "수업 코드가 올바르지 않아요." }, { status: 400 });
  }
  const session = await liveSync.read(code);
  if (!session) return Response.json({ error: "수업을 찾을 수 없어요." }, { status: 404 });
  const present = Boolean(await readInstructor(request)) && request.nextUrl.searchParams.get("view") === "present";

  const encoder = new TextEncoder();
  let close = () => {};
  const stream = new ReadableStream({
    start(controller) {
      const send = (event: LiveEvent) => {
        const payload = event.type === "state" && !present ? { type: "state" as const, ...forStudent(event) } : event;
        controller.enqueue(encoder.encode(`event: ${event.type}\ndata: ${JSON.stringify(payload)}\n\n`));
      };
      send({ type: "state", ...toClientState(session, studentCount(code), { full: true }) });
      const unsubscribe = liveSync.subscribe(code, send);
      const ping = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(`: ping\n\n`));
        } catch {
          close();
        }
      }, 12000);
      close = () => {
        clearInterval(ping);
        unsubscribe();
        try {
          controller.close();
        } catch {
          // The stream is already closed when the student leaves.
        }
      };
      request.signal.addEventListener("abort", close);
    },
    cancel() {
      close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
