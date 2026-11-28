import { NextResponse, type NextRequest } from "next/server";
import { requireInstructor } from "@/lib/http";
import { resolvePublicOrigin } from "@/lib/public-origin";

export async function GET(request: NextRequest) {
  void request.headers.get("host");
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || request.nextUrl.host;
  const proto = request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "");
  return NextResponse.json({ origin: resolvePublicOrigin({ host, proto }) });
}
