import { NextResponse, type NextRequest } from "next/server";
import { deckStore } from "@/lib/decks/store";
import { jsonError, requireInstructor } from "@/lib/http";

type Context = { params: Promise<{ deckId: string }> };

export async function GET(request: NextRequest, context: Context) {
  void request.nextUrl.pathname;
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const { deckId } = await context.params;
  const deck = await deckStore.get(deckId);
  if (!deck) return jsonError("강좌를 찾을 수 없어요.", 404);
  return NextResponse.json({ deck });
}

export async function PUT(request: NextRequest, context: Context) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const { deckId } = await context.params;
  const body: unknown = await request.json().catch(() => null);
  const deck = await deckStore.save(deckId, body);
  if ("error" in deck) return jsonError(deck.error, 400);
  return NextResponse.json({ deck });
}

export async function DELETE(request: NextRequest, context: Context) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const { deckId } = await context.params;
  const removed = await deckStore.remove(deckId);
  if (!removed) return jsonError("강좌를 찾을 수 없어요.", 404);
  return NextResponse.json({ ok: true });
}
