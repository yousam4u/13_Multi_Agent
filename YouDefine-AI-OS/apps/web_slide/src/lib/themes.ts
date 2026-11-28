import type { CategoryId, GraphicId, LayoutId, TemplateId } from "@/lib/types";

/** A solid chip. `ink` on `fill` is at least WCAG AAA 7:1. */
export interface ThemeChip {
  label: string;
  fill: string;
  ink: string;
}

export type ThemeMotif = "phases" | "level" | "route" | "lecture" | "playbook" | "audit" | "annual";

export interface Theme {
  id: TemplateId;
  label: string;
  category: CategoryId;
  blurb: string;
  /** Who the slides are projected for. */
  audience: string;
  /** SlideSpeak theme name. */
  slidespeak: string;
  slidespeakSlug: string;
  motif: ThemeMotif;
  surface: "light";
  /** Solid slide background. No gradient under text. */
  bg: string;
  ink: string;
  /** Secondary text. Still at least 7:1 on `bg`. */
  muted: string;
  /** Kicker and labels. At least 7:1 on `bg`. */
  accent: string;
  /** Text on `fill`. */
  accentInk: string;
  /** Solid badge, mark, and button fill. */
  fill: string;
  card: string;
  line: string;
  radius: string;
  badgeBg: string;
  badgeFg: string;
  panelBg: string;
  panelFg: string;
  codeBg: string;
  codeFg: string;
  codeMeta: string;
  poster: string;
  posterInk: string;
  posterMuted: string;
  correctBg: string;
  correctInk: string;
  phases?: ThemeChip[];
  /** Edge stripes only. No text sits on these. */
  routes?: string[];
  /** Bottom bar only. No text sits on it. */
  xp?: string;
  headerBg?: string;
  headerFg?: string;
  /** Numbered step circles, cycled. `ink` on `fill` is at least 7:1. */
  marks?: ThemeChip[];
}

const code = {
  codeBg: "#102033",
  codeFg: "#F7FAFC",
  codeMeta: "#C5D0DE",
} as const;

/**
 * Audit — SlideSpeak "KPMG Style" (unofficial homage), adapted for classrooms.
 * White, hard-edged, hairlines, strict blue ladder. Text pairs are all >= 7:1
 * (see docs/design-themes.md): light blue #0091da and teal #00a3a1 are rules and edges only.
 */
const audit = {
  slidespeak: "KPMG Style",
  slidespeakSlug: "kpmg-style",
  motif: "audit",
  surface: "light",
  bg: "#FFFFFF",
  ink: "#333940",
  muted: "#4A5260",
  accent: "#00338D",
  accentInk: "#FFFFFF",
  fill: "#00338D",
  card: "#F4F6FA",
  line: "#D8DFE9",
  radius: "0px",
  badgeBg: "#E6ECF6",
  badgeFg: "#00338D",
  panelBg: "#00338D",
  panelFg: "#FFFFFF",
  ...code,
  poster: "#F4F6FA",
  posterInk: "#00338D",
  posterMuted: "#4A5260",
  correctBg: "#E0F4F4",
  correctInk: "#005553",
  marks: [{ label: "navy", fill: "#00338D", ink: "#FFFFFF" }],
} as const satisfies Partial<Theme>;

/**
 * Annual — SlideSpeak "Annual Report", adapted for classrooms. White pages, one mint tint,
 * evergreen accents, ruled rows instead of cards. Text pairs are all >= 7:1 (docs/design-themes.md).
 * Gold #c9a227 and pale greens #4f9c7f / #a8d5c2 are rules and chart fills only, never text.
 */
const annual = {
  slidespeak: "Annual Report",
  slidespeakSlug: "annual-report",
  motif: "annual",
  surface: "light",
  bg: "#FFFFFF",
  ink: "#0E2A22",
  muted: "#46574F",
  accent: "#0E4D3C",
  accentInk: "#FFFFFF",
  fill: "#0E4D3C",
  card: "#FFFFFF",
  line: "#CFDED7",
  radius: "0px",
  badgeBg: "#EEF4F1",
  badgeFg: "#0E4D3C",
  panelBg: "#EEF4F1",
  panelFg: "#0E2A22",
  codeBg: "#EEF4F1",
  codeFg: "#0E2A22",
  codeMeta: "#0E4D3C",
  poster: "#EEF4F1",
  posterInk: "#0E2A22",
  posterMuted: "#33443E",
  correctBg: "#EEF4F1",
  correctInk: "#0E4D3C",
  marks: [{ label: "evergreen", fill: "transparent", ink: "#0E4D3C" }],
} as const satisfies Partial<Theme>;

/** Slide styles kept for switching back: spread one into the templates below. */
export const themePresets = { annual, audit } as const;

export const themes: Record<TemplateId, Theme> = {
  drone: {
    ...annual,
    id: "drone",
    label: "드론 실습형",
    category: "드론",
    audience: "초등, 일부 중등",
    blurb: "연간 보고서형. 흰 지면, 상록 녹색, 가는 줄, 큰 연도 숫자.",
    marks: [...annual.marks],
  },
  coding: {
    ...annual,
    id: "coding",
    label: "코딩 실습형",
    category: "코딩",
    audience: "초등, 일부 중등",
    blurb: "연간 보고서형. 흰 지면, 상록 녹색, 가는 줄, 큰 연도 숫자.",
    marks: [...annual.marks],
  },
  metaverse: {
    ...annual,
    id: "metaverse",
    label: "메타버스·진로체험형",
    category: "메타버스",
    audience: "초등, 중등 진로는 조금 더 단정하게",
    blurb: "연간 보고서형. 흰 지면, 상록 녹색, 가는 줄, 큰 연도 숫자.",
    marks: [...annual.marks],
  },
  training: {
    ...annual,
    id: "training",
    label: "교사연수·정리형",
    category: "교사연수",
    audience: "교사",
    blurb: "연간 보고서형. 흰 지면, 상록 녹색, 가는 줄, 큰 연도 숫자.",
    marks: [...annual.marks],
  },
};

export const LAYOUT_LABEL: Record<LayoutId, string> = {
  cover: "표지",
  bullets: "핵심 포인트",
  split: "2단 설명",
  mission: "실습 미션",
  code: "코드",
  quiz: "퀴즈",
};

export const GRAPHIC_LABEL: Record<GraphicId, string> = {
  quadcopter: "쿼드콥터",
  blocks: "블록 코드",
  avatar: "아바타",
  campus: "캠퍼스",
  blueprint: "수업 설계도",
  quizbot: "퀴즈 봇",
  checklist: "체크리스트",
  signal: "신호",
};

export const FILTERS = [
  { id: "all", label: "전체" },
  { id: "드론", label: "드론" },
  { id: "코딩", label: "코딩" },
  { id: "메타버스", label: "메타버스" },
  { id: "교사연수", label: "교사연수" },
] as const;

export function themeOf(template: TemplateId): Theme {
  return themes[template];
}
