import type { CategoryId, GraphicId, LayoutId, TemplateId } from "@/lib/types";

/** A solid chip. `ink` on `fill` is at least WCAG AAA 7:1. */
export interface ThemeChip {
  label: string;
  fill: string;
  ink: string;
}

export type ThemeMotif = "phases" | "level" | "route" | "lecture" | "playbook";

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
 * YouDefine Playbook — SlideSpeak "Atlassian Style" adapted to the YouDefine palette.
 * Text pairs are all >= 7:1 (see docs/design-themes.md). Bright brand blue #1463FF,
 * Electric Blue #0AA3FF, gold #FFC400 and light blue #CFE1FD are block shapes only; no text on them.
 */
const playbook = {
  slidespeak: "Atlassian Style",
  slidespeakSlug: "atlassian-style",
  motif: "playbook",
  surface: "light",
  bg: "#FFFFFF",
  ink: "#0A1B3A",
  muted: "#3A4560",
  accent: "#0A47C2",
  accentInk: "#FFFFFF",
  fill: "#0A47C2",
  card: "#F5F8FC",
  line: "#DDE3EC",
  radius: "12px",
  badgeBg: "#CFE1FD",
  badgeFg: "#0A1B3A",
  panelBg: "#0A47C2",
  panelFg: "#FFFFFF",
  ...code,
  poster: "#EEF4FF",
  posterInk: "#0A1B3A",
  posterMuted: "#3A4560",
  correctBg: "#E5F2EA",
  correctInk: "#0f5130",
  marks: [
    { label: "blue", fill: "#0A47C2", ink: "#FFFFFF" },
    { label: "navy", fill: "#0A1B3A", ink: "#FFFFFF" },
    { label: "gold", fill: "#FFC400", ink: "#0A1B3A" },
    { label: "green", fill: "#0B5C3B", ink: "#FFFFFF" },
  ],
} as const satisfies Partial<Theme>;

export const themes: Record<TemplateId, Theme> = {
  drone: {
    ...playbook,
    id: "drone",
    label: "드론 실습형",
    category: "드론",
    audience: "초등, 일부 중등",
    blurb: "YouDefine 플레이북. 흰 바탕, 남색 글자, 파랑 패널과 블록 모양.",
    marks: [...playbook.marks],
  },
  coding: {
    ...playbook,
    id: "coding",
    label: "코딩 실습형",
    category: "코딩",
    audience: "초등, 일부 중등",
    blurb: "YouDefine 플레이북. 단계 번호 원, 어두운 코드 창.",
    marks: [...playbook.marks],
  },
  metaverse: {
    ...playbook,
    id: "metaverse",
    label: "메타버스·진로체험형",
    category: "메타버스",
    audience: "초등, 중등 진로는 조금 더 단정하게",
    blurb: "YouDefine 플레이북. 장식은 블록 모양만, 글자는 크고 진하게.",
    marks: [...playbook.marks],
  },
  training: {
    ...playbook,
    id: "training",
    label: "교사연수·정리형",
    category: "교사연수",
    audience: "교사",
    blurb: "YouDefine 플레이북. 연수용 정리 슬라이드, 파랑 패널과 연한 칸.",
    marks: [...playbook.marks],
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
