import { NextResponse, type NextRequest } from "next/server";
import { instructorCredentials } from "@/lib/auth/credentials";
import { jsonError, requireInstructor } from "@/lib/http";

export async function GET(request: NextRequest) {
  void request.nextUrl.pathname;
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const profile = instructorCredentials();
  if (auth.session?.id !== profile.id) return jsonError("로그인이 필요합니다.", 401);
  return NextResponse.json({ id: profile.id, name: profile.name });
}
