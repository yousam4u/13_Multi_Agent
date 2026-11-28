import { NextResponse, type NextRequest } from "next/server";
import { credentialsMatch, instructorCredentials } from "@/lib/auth/credentials";
import { COOKIE_NAME, signSession } from "@/lib/auth/session";
import { jsonError } from "@/lib/http";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { id?: unknown; password?: unknown } | null;
  const id = typeof body?.id === "string" ? body.id : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!credentialsMatch(id, password)) {
    return jsonError("아이디 또는 비밀번호가 맞지 않아요.", 401);
  }
  const profile = instructorCredentials();
  const response = NextResponse.json({ ok: true, name: profile.name });
  response.cookies.set({
    name: COOKIE_NAME,
    value: await signSession(profile.id),
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
    secure: process.env.COOKIE_SECURE === "true",
  });
  return response;
}
