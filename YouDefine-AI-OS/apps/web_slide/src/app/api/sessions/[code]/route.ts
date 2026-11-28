import { NextResponse, type NextRequest } from "next/server";
import { jsonError, requireInstructor } from "@/lib/http";
import { livePatchSchema } from "@/lib/schema";
import { liveSync, studentCount } from "@/lib/sync/local-sync";
import { toClientState } from "@/lib/sync/types";

export async function PATCH(request: NextRequest, context: { params: Promise<{ code: string }> }) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const { code } = await context.params;
  if (!/^\d{4}$/.test(code)) return jsonError("수업 코드가 올바르지 않아요.", 400);
  const body: unknown = await request.json().catch(() => null);
  const parsed = livePatchSchema.safeParse(body);
  if (!parsed.success) return jsonError("바꿀 내용을 확인해 주세요.", 400);
  const existing = await liveSync.read(code);
  if (!existing) return jsonError("수업을 찾을 수 없어요.", 404);
  if (existing.status === "ended") {
    return NextResponse.json(toClientState(existing, studentCount(code), { full: true }));
  }
  const next = await liveSync.update(code, parsed.data);
  if (!next) return jsonError("수업을 바꾸지 못했어요.", 409);
  return NextResponse.json(toClientState(next, studentCount(code), { full: true }));
}
