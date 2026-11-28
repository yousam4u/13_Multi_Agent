import { z } from "zod";
import { createId } from "@/lib/deck-ops";
import { themeOf } from "@/lib/themes";
import {
  GRAPHIC_IDS,
  TEMPLATE_IDS,
  type Deck,
  type QuizChoice,
  type Slide,
} from "@/lib/types";

const text = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

const coverSchema = z.object({
  id: z.string().trim().min(1).max(80).optional(),
  layout: z.literal("cover"),
  badge: text(24),
  title: text(48),
  subtitle: text(80),
  instructor: text(40),
  audience: text(40),
});

const bulletsSchema = z.object({
  id: z.string().trim().min(1).max(80).optional(),
  layout: z.literal("bullets"),
  kicker: optionalText(24),
  title: text(48),
  items: z
    .array(
      z.object({
        title: text(24),
        body: text(80),
      }),
    )
    .min(1)
    .max(5),
});

const splitSchema = z.object({
  id: z.string().trim().min(1).max(80).optional(),
  layout: z.literal("split"),
  kicker: optionalText(24),
  title: text(48),
  body: text(180),
  points: z.array(text(40)).max(4).optional().default([]),
  visual: z.object({
    graphic: z.enum(GRAPHIC_IDS),
    eyebrow: text(24),
    headline: text(28),
    caption: text(80),
  }),
});

const missionSchema = z.object({
  id: z.string().trim().min(1).max(80).optional(),
  layout: z.literal("mission"),
  kicker: optionalText(24),
  title: text(48),
  goal: text(120),
  minutes: z.number().int().min(1).max(240).nullable().optional().default(null),
  steps: z
    .array(
      z.object({
        text: text(60),
        tip: optionalText(60),
      }),
    )
    .min(1)
    .max(5),
  caution: optionalText(120),
});

const codeSchema = z.object({
  id: z.string().trim().min(1).max(80).optional(),
  layout: z.literal("code"),
  kicker: optionalText(24),
  title: text(48),
  language: text(24),
  code: z.string().min(1).max(1200),
  explanation: text(180),
  notes: z.array(text(80)).max(4).optional().default([]),
});

const quizSchema = z.object({
  id: z.string().trim().min(1).max(80).optional(),
  layout: z.literal("quiz"),
  kicker: optionalText(24),
  title: text(48),
  prompt: text(120),
  choices: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(80).optional(),
        text: text(80),
        correct: z.boolean().optional().default(false),
      }),
    )
    .min(2)
    .max(4),
  explanation: optionalText(180),
});

export const slideSchema = z.discriminatedUnion("layout", [
  coverSchema,
  bulletsSchema,
  splitSchema,
  missionSchema,
  codeSchema,
  quizSchema,
]);

export const deckSchema = z.object({
  schemaVersion: z.literal(1),
  id: z.string().trim().min(1).max(80).optional(),
  title: text(48),
  summary: text(80),
  template: z.enum(TEMPLATE_IDS),
  category: z.string().trim().max(24).optional(),
  instructor: z.string().trim().min(1).max(40).optional().default("You쌤 유희진"),
  audience: optionalText(40),
  slides: z.array(slideSchema).min(1).max(40),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

const deckBundleSchema = z.union([
  deckSchema,
  z.array(deckSchema).min(1).max(20),
  z.object({ deck: deckSchema }),
  z.object({ decks: z.array(deckSchema).min(1).max(20) }),
]);

export const createDeckSchema = z.object({
  title: text(48),
  summary: text(80),
  template: z.enum(TEMPLATE_IDS),
  instructor: z.string().trim().max(40).optional().default("You쌤 유희진"),
  audience: optionalText(40),
});

export const livePatchSchema = z
  .object({
    slideIndex: z.number().int().min(0).max(200).optional(),
    mode: z.enum(["follow", "free"]).optional(),
    status: z.literal("ended").optional(),
    freeLimit: z.boolean().optional(),
  })
  .refine((value) => value.slideIndex !== undefined || value.mode !== undefined || value.status !== undefined || value.freeLimit !== undefined, {
    message: "바꿀 내용이 없어요.",
  });

export type ParseResult = { ok: true; decks: Deck[] } | { ok: false; error: string };

function issueText(error: z.ZodError): string {
  const lines = error.issues.slice(0, 5).map((issue) => {
    const path = issue.path.length ? issue.path.join(".") : "deck";
    return `${path}: ${issue.message}`;
  });
  return `JSON이 슬라이드 스키마와 맞지 않아요. ${lines.join(" / ")}`;
}

function cleanDate(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  const time = Date.parse(value);
  if (Number.isNaN(time)) return fallback;
  return new Date(time).toISOString();
}

function takeId(preferred: string | undefined, prefix: string, taken: Set<string>): string {
  if (preferred && /^[A-Za-z0-9_-]{2,80}$/.test(preferred) && !taken.has(preferred)) {
    taken.add(preferred);
    return preferred;
  }
  let next = createId(prefix);
  while (taken.has(next)) next = createId(prefix);
  taken.add(next);
  return next;
}

function toSlide(raw: z.output<typeof slideSchema>, taken: Set<string>): Slide {
  const id = takeId(raw.id, "slide", taken);
  switch (raw.layout) {
    case "cover":
      return { ...raw, id };
    case "bullets":
      return { ...raw, id, kicker: raw.kicker };
    case "split":
      return { ...raw, id, kicker: raw.kicker, points: raw.points };
    case "mission":
      return { ...raw, id, kicker: raw.kicker, minutes: raw.minutes, caution: raw.caution };
    case "code":
      return { ...raw, id, kicker: raw.kicker, notes: raw.notes, code: raw.code.replace(/\r\n/g, "\n") };
    case "quiz": {
      const choiceIds = new Set<string>();
      const choices: QuizChoice[] = raw.choices.map((choice) => ({
        id: takeId(choice.id, "choice", choiceIds),
        text: choice.text,
        correct: choice.correct,
      }));
      return { ...raw, id, kicker: raw.kicker, explanation: raw.explanation, choices };
    }
  }
}

export function parseDeckJson(
  input: unknown,
  options: { takenIds?: Set<string>; forceId?: string } = {},
): ParseResult {
  const parsed = deckBundleSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: issueText(parsed.error) };

  const records = Array.isArray(parsed.data)
    ? parsed.data
    : "decks" in parsed.data
      ? parsed.data.decks
      : "deck" in parsed.data
        ? [parsed.data.deck]
        : [parsed.data];

  const taken = new Set(options.takenIds ?? []);
  const now = new Date().toISOString();
  const decks: Deck[] = records.map((record) => {
    const slideIds = new Set<string>();
    const slides = record.slides.map((slide) => toSlide(slide, slideIds));
    const id = options.forceId ?? takeId(record.id, "deck", taken);
    if (options.forceId) taken.add(options.forceId);
    return {
      schemaVersion: 1,
      id,
      title: record.title,
      summary: record.summary,
      template: record.template,
      category: themeOf(record.template).category,
      instructor: record.instructor,
      audience: record.audience,
      slides,
      createdAt: cleanDate(record.createdAt, now),
      updatedAt: cleanDate(record.updatedAt, now),
    };
  });

  return { ok: true, decks };
}
