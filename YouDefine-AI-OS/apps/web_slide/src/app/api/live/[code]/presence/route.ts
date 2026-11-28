import { NextResponse, type NextRequest } from "next/server";
import { liveSync } from "@/lib/sync/local-sync";

export async function POST(request: NextRequest, context: { params: Promise<{ code: string }> }) {
  const { code } = await context.params;
  if (!/^\d{4}$/.test(code)) return NextResponse.json({ error: "수업 코드가 올바르지 않아요." }, { status: 400 });
  const text = await request.text();
  let body: { clientId?: unknown; active?: unknown } | null = null;
  try {
    body = JSON.parse(text) as { clientId?: unknown; active?: unknown };
  } catch {
    body = null;
  }
  const clientId = typeof body?.clientId === "string" ? body.clientId : "";
  if (!/^[a-zA-Z0-9]{8,40}$/.test(clientId)) {
    return NextResponse.json({ error: "참여 정보가 올바르지 않아요." }, { status: 400 });
  }
  if (body?.active === false) {
    const count = await liveSync.leave(code, clientId);
    if (count == null) return NextResponse.json({ error: "수업을 찾을 수 없어요." }, { status: 404 });
    return NextResponse.json({ studentCount: count });
  }
  const count = await liveSync.heartbeat(code, clientId);
  if (count == null) return NextResponse.json({ error: "수업을 찾을 수 없어요." }, { status: 404 });
  return NextResponse.json({ studentCount: count });
}
