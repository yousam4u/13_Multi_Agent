import { NextResponse, type NextRequest } from "next/server";
import { deckStore } from "@/lib/decks/store";
import { jsonError, requireInstructor } from "@/lib/http";

export async function POST(request: NextRequest) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const body: unknown = await request.json().catch(() => null);
  if (body == null) return jsonError("JSON 파일을 읽지 못했어요.", 400);
  const result = await deckStore.importJson(body);
  if ("error" in result) return jsonError(result.error, 400);
  return NextResponse.json(result, { status: 201 });
}
