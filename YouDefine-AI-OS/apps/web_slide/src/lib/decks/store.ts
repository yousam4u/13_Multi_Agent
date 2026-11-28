import fs from "fs";
import path from "path";
import { createId, starterDeck } from "@/lib/deck-ops";
import { writeJsonAtomic } from "@/lib/json-file";
import { readTemplate } from "@/lib/templates";
import { createDeckSchema, parseDeckJson } from "@/lib/schema";
import { seedDecks } from "@/lib/seed-decks";
import { liveSync } from "@/lib/sync/local-sync";
import type { Deck, TemplateId } from "@/lib/types";

const FILE = path.join(process.cwd(), "data", "decks.json");

function ensureFile() {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  if (!fs.existsSync(FILE)) {
    const seeded = parseDeckJson(seedDecks);
    if (!seeded.ok) throw new Error(seeded.error);
    fs.writeFileSync(FILE, JSON.stringify(seeded.decks, null, 2));
  }
}

function readAll(): Deck[] {
  ensureFile();
  const parsed = parseDeckJson(JSON.parse(fs.readFileSync(FILE, "utf8")));
  if (!parsed.ok) throw new Error(parsed.error);
  return parsed.decks;
}

function writeAll(decks: Deck[]) {
  writeJsonAtomic(FILE, decks);
}

export interface DeckStore {
  list(): Promise<Deck[]>;
  get(id: string): Promise<Deck | null>;
  create(input: unknown): Promise<Deck | { error: string }>;
  save(id: string, input: unknown): Promise<Deck | { error: string }>;
  remove(id: string): Promise<boolean>;
  duplicate(id: string): Promise<Deck | null>;
  importJson(input: unknown): Promise<{ decks: Deck[] } | { error: string }>;
  createFromTemplate(templateId: string): Promise<Deck | { error: string }>;
}

function isDeck(value: Deck | { error: string }): value is Deck {
  return "slides" in value;
}

export const deckStore: DeckStore = {
  async list() {
    return readAll().sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  },

  async get(id: string) {
    return readAll().find((deck) => deck.id === id) ?? null;
  },

  async create(input: unknown) {
    const parsed = createDeckSchema.safeParse(input);
    if (!parsed.success) return { error: "강좌 이름, 한 줄 소개, 템플릿을 확인해 주세요." };
    const deck = starterDeck({
      title: parsed.data.title,
      summary: parsed.data.summary,
      template: parsed.data.template as TemplateId,
      instructor: parsed.data.instructor || "You쌤 유희진",
      audience: parsed.data.audience,
    });
    const decks = readAll();
    decks.push(deck);
    writeAll(decks);
    return deck;
  },

  async save(id, input) {
    const decks = readAll();
    const index = decks.findIndex((deck) => deck.id === id);
    const existing = decks[index];
    if (!existing) return { error: "강좌를 찾을 수 없어요." };
    const taken = new Set(decks.filter((deck) => deck.id !== id).map((deck) => deck.id));
    const parsed = parseDeckJson(input, { takenIds: taken, forceId: id });
    if (!parsed.ok) return { error: parsed.error };
    const next = parsed.decks[0];
    if (!next) return { error: "강좌 JSON이 비어 있어요." };
    next.id = id;
    next.createdAt = existing.createdAt;
    next.updatedAt = new Date().toISOString();
    decks[index] = next;
    writeAll(decks);
    return next;
  },

  async remove(id) {
    const decks = readAll();
    const next = decks.filter((deck) => deck.id !== id);
    if (next.length === decks.length) return false;
    writeAll(next);
    await liveSync.endForDeck(id);
    return true;
  },

  async duplicate(id) {
    const decks = readAll();
    const source = decks.find((deck) => deck.id === id);
    if (!source) return null;
    const now = new Date().toISOString();
    const copy: Deck = {
      ...structuredClone(source),
      id: createId("deck"),
      title: `${source.title} 사본`.slice(0, 48),
      slides: source.slides.map((slide) => ({ ...structuredClone(slide), id: createId("slide") })),
      createdAt: now,
      updatedAt: now,
    };
    const parsed = parseDeckJson(copy, { takenIds: new Set(decks.map((deck) => deck.id)) });
    if (!parsed.ok) return null;
    const deck = parsed.decks[0];
    if (!deck) return null;
    decks.push(deck);
    writeAll(decks);
    return deck;
  },

  async createFromTemplate(templateId) {
    const raw = readTemplate(templateId);
    if (!raw || typeof raw !== "object") return { error: "템플릿을 찾을 수 없어요." };
    const source = structuredClone(raw) as {
      id?: string;
      createdAt?: string;
      updatedAt?: string;
      slides?: Array<{ id?: string; choices?: Array<{ id?: string }> }>;
    };
    delete source.id;
    delete source.createdAt;
    delete source.updatedAt;
    for (const slide of source.slides ?? []) {
      delete slide.id;
      for (const choice of slide.choices ?? []) delete choice.id;
    }
    const decks = readAll();
    const parsed = parseDeckJson(source, { takenIds: new Set(decks.map((deck) => deck.id)) });
    if (!parsed.ok) return { error: parsed.error };
    const deck = parsed.decks[0];
    if (!deck) return { error: "템플릿이 비어 있어요." };
    decks.push(deck);
    writeAll(decks);
    return deck;
  },

  async importJson(input) {
    const taken = new Set(readAll().map((deck) => deck.id));
    const parsed = parseDeckJson(input, { takenIds: taken });
    if (!parsed.ok) return { error: parsed.error };
    const decks = readAll();
    decks.push(...parsed.decks);
    writeAll(decks);
    return { decks: parsed.decks };
  },
};

export function assertDeck(value: Deck | { error: string }): Deck {
  if (!isDeck(value)) throw new Error(value.error);
  return value;
}
