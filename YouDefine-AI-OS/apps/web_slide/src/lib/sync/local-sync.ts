import fs from "fs";
import path from "path";
import { randomInt } from "crypto";
import { writeJsonAtomic } from "@/lib/json-file";
import type { Deck, LiveEvent, LivePatch, LiveSession } from "@/lib/types";
import { toClientState, type LiveSyncPort } from "@/lib/sync/types";

const PRESENCE_TTL_MS = 12_000;
const FILE = path.join(process.cwd(), "data", "sessions.json");

type Listener = (event: LiveEvent) => void;

interface LiveGlobal {
  listeners: Map<string, Set<Listener>>;
  presence: Map<string, Map<string, number>>;
  timer?: ReturnType<typeof setInterval>;
}

const GLOBAL_KEY = "__heejinLiveSync";

function bag(): LiveGlobal {
  const root = globalThis as typeof globalThis & { [GLOBAL_KEY]?: LiveGlobal };
  if (!root[GLOBAL_KEY]) {
    const created: LiveGlobal = { listeners: new Map(), presence: new Map() };
    root[GLOBAL_KEY] = created;
    created.timer = setInterval(() => {
      prunePresence();
    }, 3000);
    created.timer.unref?.();
  }
  return root[GLOBAL_KEY];
}

function ensureFile() {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, "[]");
}

function readAll(): LiveSession[] {
  try {
    ensureFile();
    const parsed: unknown = JSON.parse(fs.readFileSync(FILE, "utf8"));
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const session = item as Partial<LiveSession>;
      if (typeof session.code !== "string" || typeof session.deckId !== "string" || !session.deck) return [];
      const slideIndex = session.slideIndex ?? 0;
      const maxReachedIndex = Math.max(typeof session.maxReachedIndex === "number" ? session.maxReachedIndex : slideIndex, slideIndex);
      return [{ ...session, slideIndex, maxReachedIndex, freeLimit: session.freeLimit !== false } as LiveSession];
    });
  } catch {
    return [];
  }
}

function writeAll(sessions: LiveSession[]) {
  writeJsonAtomic(FILE, sessions);
}

function countStudents(code: string) {
  const now = Date.now();
  const room = bag().presence.get(code);
  if (!room) return 0;
  for (const [id, expiry] of room) {
    if (expiry < now) room.delete(id);
  }
  return room.size;
}

function emit(code: string, event: LiveEvent) {
  const listeners = bag().listeners.get(code);
  if (!listeners) return;
  for (const listener of listeners) {
    try {
      listener(event);
    } catch {
      listeners.delete(listener);
    }
  }
}

function publishState(session: LiveSession) {
  emit(session.code, { type: "state", ...toClientState(session, countStudents(session.code), { full: true }) });
}

function publishPresence(code: string) {
  emit(code, { type: "presence", studentCount: countStudents(code) });
}

function prunePresence() {
  const state = bag();
  for (const [code, room] of state.presence) {
    const before = room.size;
    const now = Date.now();
    for (const [id, expiry] of room) {
      if (expiry < now) room.delete(id);
    }
    if (room.size !== before) publishPresence(code);
    if (room.size === 0) state.presence.delete(code);
  }
}

function freshCode(sessions: LiveSession[]) {
  const used = new Set(sessions.map((session) => session.code));
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const code = String(randomInt(1000, 10000));
    if (!used.has(code)) return code;
  }
  throw new Error("참여 코드를 만들지 못했어요.");
}

function clampIndex(index: number, length: number) {
  if (length <= 0) return 0;
  return Math.min(Math.max(index, 0), length - 1);
}

export const liveSync: LiveSyncPort = {
  async start(deck: Deck) {
    const sessions = readAll().filter((session) => session.status === "live" || Date.now() - Date.parse(session.updatedAt) < 12 * 60 * 60 * 1000);
    const existing = sessions.find((session) => session.deckId === deck.id && session.status === "live");
    if (existing) return { session: existing, resumed: true };
    const session: LiveSession = {
      code: freshCode(sessions),
      deckId: deck.id,
      deck: structuredClone(deck),
      slideIndex: 0,
      maxReachedIndex: 0,
      freeLimit: true,
      mode: "follow",
      status: "live",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    sessions.push(session);
    writeAll(sessions);
    publishState(session);
    return { session, resumed: false };
  },

  async read(code: string) {
    return readAll().find((session) => session.code === code) ?? null;
  },

  async update(code: string, patch: LivePatch) {
    const sessions = readAll();
    const index = sessions.findIndex((session) => session.code === code);
    const current = sessions[index];
    if (!current || current.status === "ended") return null;
    const slideIndex = patch.slideIndex === undefined ? current.slideIndex : clampIndex(patch.slideIndex, current.deck.slides.length);
    const next: LiveSession = {
      ...current,
      slideIndex,
      maxReachedIndex: Math.max(current.maxReachedIndex ?? slideIndex, slideIndex),
      freeLimit: patch.freeLimit === undefined ? current.freeLimit !== false : patch.freeLimit,
      mode: patch.mode ?? current.mode,
      status: patch.status ?? current.status,
      updatedAt: new Date().toISOString(),
    };
    sessions[index] = next;
    writeAll(sessions);
    publishState(next);
    if (next.status === "ended") bag().presence.delete(code);
    return next;
  },

  async endForDeck(deckId: string) {
    const sessions = readAll();
    let changed = false;
    for (const session of sessions) {
      if (session.deckId === deckId && session.status === "live") {
        session.status = "ended";
        session.updatedAt = new Date().toISOString();
        changed = true;
        publishState(session);
        bag().presence.delete(session.code);
      }
    }
    if (changed) writeAll(sessions);
  },

  subscribe(code, listener) {
    const listeners = bag().listeners;
    const room = listeners.get(code) ?? new Set<Listener>();
    room.add(listener);
    listeners.set(code, room);
    return () => {
      room.delete(listener);
      if (room.size === 0) listeners.delete(code);
    };
  },

  async heartbeat(code, clientId) {
    const session = readAll().find((item) => item.code === code && item.status === "live");
    if (!session) return null;
    const rooms = bag().presence;
    const room = rooms.get(code) ?? new Map<string, number>();
    const before = countStudents(code);
    room.set(clientId, Date.now() + PRESENCE_TTL_MS);
    rooms.set(code, room);
    const count = countStudents(code);
    if (count !== before) publishPresence(code);
    return count;
  },

  async leave(code, clientId) {
    const session = readAll().find((item) => item.code === code);
    if (!session) return null;
    const room = bag().presence.get(code);
    room?.delete(clientId);
    const count = countStudents(code);
    publishPresence(code);
    return count;
  },

  async liveByDeck() {
    const map: Record<string, string> = {};
    for (const session of readAll()) {
      if (session.status === "live") map[session.deckId] = session.code;
    }
    return map;
  },
};

export function studentCount(code: string) {
  return countStudents(code);
}
