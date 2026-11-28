import { NextResponse, type NextRequest } from "next/server";
import { readInstructor } from "@/lib/http";
import { liveSync, studentCount } from "@/lib/sync/local-sync";
import { forStudent, toClientState } from "@/lib/sync/types";

export async function GET(request: NextRequest, context: { params: Promise<{ code: string }> }) {
  const { code } = await context.params;
  if (!/^\d{4}$/.test(code)) return NextResponse.json(toClientState(null));
  const session = await liveSync.read(code);
  const present = Boolean(await readInstructor(request)) && request.nextUrl.searchParams.get("view") === "present";
  const state = toClientState(session, studentCount(code), { full: true });
  return NextResponse.json(present ? state : forStudent(state), {
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
  });
}
