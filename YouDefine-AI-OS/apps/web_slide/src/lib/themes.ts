import type { CategoryId, GraphicId, LayoutId, TemplateId } from "@/lib/types";

/** A solid chip. `ink` on `fill` is at least WCAG AAA 7:1. */
export interface ThemeChip {
  label: string;
  fill: string;
  ink: string;
}

export type ThemeMotif = "phases" | "level" | "route" | "lecture";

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
}

const code = {
  codeBg: "#102033",
  codeFg: "#F7FAFC",
  codeMeta: "#C5D0DE",
} as const;

export const themes: Record<TemplateId, Theme> = {
  drone: {
    id: "drone",
    label: "드론 실습형",
    category: "드론",
    audience: "초등, 일부 중등",
    slidespeak: "Lesson Plan",
    slidespeakSlug: "lesson-plan",
    motif: "phases",
    blurb: "초등 수업 보드. 흰 바탕, 남색 글자, 준비·배우기·연습·확인 칩.",
    surface: "light",
    bg: "#ffffff",
    ink: "#1e2b4a",
    muted: "#3b4763",
    accent: "#1e2b4a",
    accentInk: "#ffffff",
    fill: "#1e40af",
    card: "#f1f5fb",
    line: "#d6deea",
    radius: "16px",
    badgeBg: "#1e40af",
    badgeFg: "#ffffff",
    panelBg: "#1e40af",
    panelFg: "#ffffff",
    ...code,
    poster: "#f1f5fb",
    posterInk: "#1e2b4a",
    posterMuted: "#3b4763",
    correctBg: "#E5F2EA",
    correctInk: "#0f5130",
    phases: [
      { label: "준비", fill: "#ffb020", ink: "#1e2b4a" },
      { label: "배우기", fill: "#1e40af", ink: "#ffffff" },
      { label: "연습", fill: "#0b5c3b", ink: "#ffffff" },
      { label: "확인", fill: "#9f1d14", ink: "#ffffff" },
    ],
  },
  coding: {
    id: "coding",
    label: "코딩 실습형",
    category: "코딩",
    audience: "초등, 일부 중등",
    slidespeak: "Level Up",
    slidespeakSlug: "level-up",
    motif: "level",
    blurb: "밝은 학습 게임. 흰 카드, 보라 배지, 글자 없는 연두 막대.",
    surface: "light",
    bg: "#F7F9FF",
    ink: "#1E1B2E",
    muted: "#1E1B2E",
    accent: "#4C1D95",
    accentInk: "#ffffff",
    fill: "#5B21B6",
    card: "#ffffff",
    line: "#D9DEEA",
    radius: "16px",
    badgeBg: "#5B21B6",
    badgeFg: "#ffffff",
    panelBg: "#5B21B6",
    panelFg: "#ffffff",
    ...code,
    poster: "#F7F9FF",
    posterInk: "#1E1B2E",
    posterMuted: "#4C1D95",
    correctBg: "#E5F2EA",
    correctInk: "#0f5130",
    xp: "#84CC16",
  },
  metaverse: {
    id: "metaverse",
    label: "메타버스·진로체험형",
    category: "메타버스",
    audience: "초등, 중등 진로는 조금 더 단정하게",
    slidespeak: "Metro",
    slidespeakSlug: "metro",
    motif: "route",
    blurb: "역 안내판. 흰 바탕, 검은 글자, 위쪽 노선만 색이 있어요.",
    surface: "light",
    bg: "#ffffff",
    ink: "#1A1A1A",
    muted: "#3F3F3F",
    accent: "#004E86",
    accentInk: "#ffffff",
    fill: "#004E86",
    card: "#ffffff",
    line: "#1A1A1A",
    radius: "8px",
    badgeBg: "#004E86",
    badgeFg: "#ffffff",
    panelBg: "#004E86",
    panelFg: "#ffffff",
    ...code,
    poster: "#ffffff",
    posterInk: "#1A1A1A",
    posterMuted: "#3F3F3F",
    correctBg: "#E5F2EA",
    correctInk: "#0f5130",
    routes: ["#9f1d14", "#004E86", "#0b5c3b", "#F8B500"],
  },
  training: {
    id: "training",
    label: "교사연수·정리형",
    category: "교사연수",
    audience: "교사",
    slidespeak: "Seminar",
    slidespeakSlug: "seminar",
    motif: "lecture",
    blurb: "흰 강의 슬라이드. 남색 막대와 왼쪽 선, 장식은 글자 밖에만.",
    surface: "light",
    bg: "#ffffff",
    ink: "#1C3F6E",
    muted: "#374151",
    accent: "#1C3F6E",
    accentInk: "#ffffff",
    fill: "#1C3F6E",
    card: "#ffffff",
    line: "#D8DEE9",
    radius: "2px",
    badgeBg: "#1C3F6E",
    badgeFg: "#ffffff",
    panelBg: "#E8EEF7",
    panelFg: "#1C3F6E",
    ...code,
    poster: "#F4F7FB",
    posterInk: "#1C3F6E",
    posterMuted: "#374151",
    correctBg: "#E5F2EA",
    correctInk: "#0f5130",
    headerBg: "#1C3F6E",
    headerFg: "#ffffff",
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
