import { NextResponse, type NextRequest } from "next/server";
import { deckStore } from "@/lib/decks/store";
import { jsonError, requireInstructor } from "@/lib/http";

export async function POST(request: NextRequest, context: { params: Promise<{ deckId: string }> }) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const { deckId } = await context.params;
  const deck = await deckStore.duplicate(deckId);
  if (!deck) return jsonError("강좌를 찾을 수 없어요.", 404);
  return NextResponse.json({ deck }, { status: 201 });
}
