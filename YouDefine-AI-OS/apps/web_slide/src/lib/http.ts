import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifySession } from "@/lib/auth/session";

export function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function readInstructor(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySession(token);
}

export async function requireInstructor(request: NextRequest) {
  const session = await readInstructor(request);
  if (!session) return { session: null, response: jsonError("로그인이 필요합니다.", 401) };
  return { session, response: null };
}
