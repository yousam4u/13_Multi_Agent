export const SCHEMA_VERSION = 1 as const;

export const TEMPLATE_IDS = ["drone", "coding", "metaverse", "training"] as const;
export type TemplateId = (typeof TEMPLATE_IDS)[number];

export const CATEGORY_IDS = ["드론", "코딩", "메타버스", "교사연수"] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export const GRAPHIC_IDS = [
  "quadcopter",
  "blocks",
  "avatar",
  "campus",
  "blueprint",
  "quizbot",
  "checklist",
  "signal",
] as const;
export type GraphicId = (typeof GRAPHIC_IDS)[number];

export const LAYOUT_IDS = ["cover", "bullets", "split", "mission", "code", "quiz"] as const;
export type LayoutId = (typeof LAYOUT_IDS)[number];

export interface CoverSlide {
  id: string;
  layout: "cover";
  badge: string;
  title: string;
  subtitle: string;
  instructor: string;
  audience: string;
}

export interface BulletItem {
  title: string;
  body: string;
}

export interface BulletsSlide {
  id: string;
  layout: "bullets";
  kicker: string;
  title: string;
  items: BulletItem[];
}

export interface SlideVisual {
  graphic: GraphicId;
  eyebrow: string;
  headline: string;
  caption: string;
}

export interface SplitSlide {
  id: string;
  layout: "split";
  kicker: string;
  title: string;
  body: string;
  points: string[];
  visual: SlideVisual;
}

export interface MissionStep {
  text: string;
  tip: string;
}

export interface MissionSlide {
  id: string;
  layout: "mission";
  kicker: string;
  title: string;
  goal: string;
  minutes: number | null;
  steps: MissionStep[];
  caution: string;
}

export interface CodeSlide {
  id: string;
  layout: "code";
  kicker: string;
  title: string;
  language: string;
  code: string;
  explanation: string;
  notes: string[];
}

export interface QuizChoice {
  id: string;
  text: string;
  correct: boolean;
}

export interface QuizSlide {
  id: string;
  layout: "quiz";
  kicker: string;
  title: string;
  prompt: string;
  choices: QuizChoice[];
  explanation: string;
}

export type Slide =
  | CoverSlide
  | BulletsSlide
  | SplitSlide
  | MissionSlide
  | CodeSlide
  | QuizSlide;

export interface Deck {
  schemaVersion: typeof SCHEMA_VERSION;
  id: string;
  title: string;
  summary: string;
  template: TemplateId;
  category: CategoryId;
  instructor: string;
  audience: string;
  slides: Slide[];
  createdAt: string;
  updatedAt: string;
}

export type SyncMode = "follow" | "free";
export type SessionStatus = "live" | "ended";

/** Durable live-session record. The deck is a snapshot from the moment class started. */
export interface LiveSession {
  code: string;
  deckId: string;
  deck: Deck;
  slideIndex: number;
  /** Furthest slide index the presenter has opened. Never decreases. */
  maxReachedIndex: number;
  /** When true, free browse stops at maxReachedIndex. Default on. */
  freeLimit: boolean;
  mode: SyncMode;
  status: SessionStatus;
  createdAt: string;
  updatedAt: string;
}

/** Payload students and the presenter share over HTTP and SSE. */
export interface LiveClientState {
  status: SessionStatus | "missing";
  code: string;
  mode: SyncMode;
  slideIndex: number;
  maxReachedIndex: number;
  /** Full deck length, even if this payload only includes slides up to the cap. */
  slideCount: number;
  /** Students in free mode cannot pass maxReachedIndex while this is true. */
  freeLimit: boolean;
  studentCount: number;
  title: string;
  deck: Deck | null;
  updatedAt: string;
}

export type LiveEvent =
  | ({ type: "state" } & LiveClientState)
  | { type: "presence"; studentCount: number };

export interface LivePatch {
  slideIndex?: number;
  mode?: SyncMode;
  status?: "ended";
  freeLimit?: boolean;
}
