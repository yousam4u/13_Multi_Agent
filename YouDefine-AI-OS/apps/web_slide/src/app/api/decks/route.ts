import { NextResponse, type NextRequest } from "next/server";
import { deckStore } from "@/lib/decks/store";
import { jsonError, requireInstructor } from "@/lib/http";
import { liveSync } from "@/lib/sync/local-sync";

export async function GET(request: NextRequest) {
  void request.nextUrl.pathname;
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const [decks, liveCodes] = await Promise.all([deckStore.list(), liveSync.liveByDeck()]);
  return NextResponse.json({ decks, liveCodes });
}

export async function POST(request: NextRequest) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const body: unknown = await request.json().catch(() => null);
  const deck = await deckStore.create(body);
  if ("error" in deck) return jsonError(deck.error, 400);
  return NextResponse.json({ deck }, { status: 201 });
}
