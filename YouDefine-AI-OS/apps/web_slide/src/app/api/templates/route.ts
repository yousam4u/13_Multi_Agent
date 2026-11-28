import { NextResponse, type NextRequest } from "next/server";
import { deckStore } from "@/lib/decks/store";
import { jsonError, requireInstructor } from "@/lib/http";
import { listTemplates } from "@/lib/templates";
import { z } from "zod";

export async function GET(request: NextRequest) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  return NextResponse.json({ templates: listTemplates() });
}

const createSchema = z.object({
  id: z.string().trim().min(1).max(80),
});

export async function POST(request: NextRequest) {
  const auth = await requireInstructor(request);
  if (auth.response) return auth.response;
  const body: unknown = await request.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return jsonError("템플릿을 골라 주세요.", 400);
  const deck = await deckStore.createFromTemplate(parsed.data.id);
  if ("error" in deck) return jsonError(deck.error, 400);
  return NextResponse.json({ deck }, { status: 201 });
}
