import type { Deck, LiveClientState, LiveEvent, LivePatch, LiveSession } from "@/lib/types";

/**
 * Live sync boundary.
 *
 * Route handlers depend only on this port. The local adapter keeps one JSON
 * file for durable session state and fans events out through an in-process
 * pub/sub (SSE subscribers). It does not poll.
 *
 * A later Supabase adapter can implement the same methods without changing
 * routes:
 * - `start` / `update` upsert a single `live_sessions` row
 * - `subscribe` listens to Realtime Broadcast on channel `live:{code}`
 * - presence moves to Realtime Presence
 * Avoid polling Postgres for slide changes.
 */
export interface LiveSyncPort {
  start(deck: Deck): Promise<{ session: LiveSession; resumed: boolean }>;
  read(code: string): Promise<LiveSession | null>;
  update(code: string, patch: LivePatch): Promise<LiveSession | null>;
  endForDeck(deckId: string): Promise<void>;
  subscribe(code: string, listener: (event: LiveEvent) => void): () => void;
  heartbeat(code: string, clientId: string): Promise<number | null>;
  leave(code: string, clientId: string): Promise<number | null>;
  liveByDeck(): Promise<Record<string, string>>;
}

export function toClientState(
  session: LiveSession | null,
  studentCount = 0,
  options: { full?: boolean } = {},
): LiveClientState {
  if (!session) {
    return {
      status: "missing",
      code: "",
      mode: "follow",
      slideIndex: 0,
      maxReachedIndex: 0,
      slideCount: 0,
      freeLimit: true,
      studentCount: 0,
      title: "",
      deck: null,
      updatedAt: "",
    };
  }
  const ended = session.status === "ended";
  const slideCount = session.deck.slides.length;
  const maxReachedIndex = Math.min(
    Math.max(session.maxReachedIndex ?? 0, session.slideIndex ?? 0),
    Math.max(slideCount - 1, 0),
  );
  const freeLimit = session.freeLimit !== false;
  let deck = ended ? null : session.deck;
  if (deck && !options.full && freeLimit) {
    deck = { ...deck, slides: deck.slides.slice(0, maxReachedIndex + 1) };
  }
  return {
    status: session.status,
    code: session.code,
    mode: session.mode,
    slideIndex: Math.min(session.slideIndex, maxReachedIndex),
    maxReachedIndex,
    slideCount,
    freeLimit,
    studentCount,
    title: session.deck.title,
    deck,
    updatedAt: session.updatedAt,
  };
}

/** Drop slides the presenter has not reached yet. Presenter views pass the full state through. */
export function forStudent(state: LiveClientState): LiveClientState {
  if (!state.deck || state.freeLimit === false) return state;
  const cap = Math.max(0, state.maxReachedIndex);
  if (state.deck.slides.length <= cap + 1) return state;
  return {
    ...state,
    deck: { ...state.deck, slides: state.deck.slides.slice(0, cap + 1) },
  };
}
