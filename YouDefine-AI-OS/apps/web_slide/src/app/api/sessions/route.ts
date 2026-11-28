import { NextResponse, type NextRequest } from "next/server";
import { deckStore } from "@/lib/decks/store";
import { jsonError, requireInstructor } from "@/lib/http";
import { liveSync } from "@/lib/sync/local-sync";

export async function POST(request: NextRequest) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const body = (await request.json().catch(() => null)) as { deckId?: unknown } | null;
  if (!body || typeof body.deckId !== "string") return jsonError("강좌를 지정해 주세요.", 400);
  const deck = await deckStore.get(body.deckId);
  if (!deck) return jsonError("강좌를 찾을 수 없어요.", 404);
  const result = await liveSync.start(deck);
  return NextResponse.json({ code: result.session.code, resumed: result.resumed });
}
