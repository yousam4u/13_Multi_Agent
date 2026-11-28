import { themeOf } from "@/lib/themes";
import type { Deck, LayoutId, Slide, TemplateId } from "@/lib/types";

/** Works on http:// LAN addresses, where crypto.randomUUID is unavailable. */
export function randomId(length = 16): string {
  const bytes = new Uint8Array(length);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let index = 0; index < bytes.length; index += 1) bytes[index] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("").slice(0, length);
}

export function createId(prefix: string): string {
  return `${prefix}_${randomId(12)}`;
}

export function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) {
    return list;
  }
  const next = list.slice();
  const [item] = next.splice(from, 1);
  if (!item) return list;
  next.splice(to, 0, item);
  return next;
}

export function slideTitle(slide: Slide): string {
  return slide.title;
}

interface BlankHint {
  title?: string;
  instructor?: string;
  audience?: string;
  template?: TemplateId;
}

export function blankSlide(layout: LayoutId, hint: BlankHint = {}): Slide {
  const id = createId("slide");
  const template = hint.template ?? "training";
  const theme = themeOf(template);
  const instructor = hint.instructor?.trim() || "You쌤 유희진";
  const audience = hint.audience?.trim() || "수업 참여자";

  switch (layout) {
    case "cover":
      return {
        id,
        layout,
        badge: theme.category,
        title: hint.title?.trim() || "새 강좌",
        subtitle: "오늘 수업에서 가져갈 한 가지",
        instructor,
        audience,
      };
    case "bullets":
      return {
        id,
        layout,
        kicker: "핵심",
        title: "오늘 꼭 기억할 것",
        items: [
          { title: "첫 번째", body: "한 문장으로 적어요." },
          { title: "두 번째", body: "예시나 이유를 붙어요." },
          { title: "세 번째", body: "학생이 바로 해볼 행동을 적어요." },
        ],
      };
    case "split":
      return {
        id,
        layout,
        kicker: "살펴보기",
        title: "한 장면을 둘로 나누기",
        body: "왼쪽 그림이 보여주는 것과, 오른쪽에서 설명할 내용을 짝으로 적어요.",
        points: ["보는 포인트", "해볼 질문"],
        visual: {
          graphic: template === "drone" ? "quadcopter" : template === "coding" ? "blocks" : template === "metaverse" ? "avatar" : "blueprint",
          eyebrow: "시각 자료",
          headline: "한 줄 제목",
          caption: "그림 설명을 적어요.",
        },
      };
    case "mission":
      return {
        id,
        layout,
        kicker: "미션",
        title: "함께 하는 실습",
        goal: "끝날 때 무엇이 완료되면 되는지 한 문장으로.",
        minutes: 10,
        steps: [
          { text: "준비물을 확인한다", tip: "" },
          { text: "짝과 역할을 나눈다", tip: "말하는 사람, 적는 사람" },
          { text: "결과를 한 줄로 남긴다", tip: "" },
        ],
        caution: "위험하거나 헷갈리는 지점만 짧게 적어요.",
      };
    case "code":
      return {
        id,
        layout,
        kicker: "코드",
        title: "같이 읽는 코드",
        language: template === "coding" ? "python" : "text",
        code: template === "coding" ? "print(\"안녕, 파이썬\")" : "시작하기\n확인하기\n끝내기",
        explanation: "이 코드가 하는 일을 학생 말로 풀어요.",
        notes: ["숫자를 바꾸면 결과가 달라져요."],
      };
    case "quiz":
      return {
        id,
        layout,
        kicker: "확인",
        title: "잠깐 퀴즈",
        prompt: "학생에게 물어볼 질문을 적어요.",
        choices: [
          { id: createId("choice"), text: "정답인 선택지", correct: true },
          { id: createId("choice"), text: "다른 선택지", correct: false },
          { id: createId("choice"), text: "또 다른 선택지", correct: false },
        ],
        explanation: "정답을 고른 뒤에 보여줄 한 문장.",
      };
  }
}

export function starterDeck(input: {
  title: string;
  summary: string;
  template: TemplateId;
  instructor: string;
  audience: string;
}): Deck {
  const now = new Date().toISOString();
  const theme = themeOf(input.template);
  const hint = {
    title: input.title,
    instructor: input.instructor,
    audience: input.audience,
    template: input.template,
  };
  return {
    schemaVersion: 1,
    id: createId("deck"),
    title: input.title,
    summary: input.summary,
    template: input.template,
    category: theme.category,
    instructor: input.instructor.trim() || "You쌤 유희진",
    audience: input.audience.trim(),
    slides: [blankSlide("cover", hint), blankSlide("bullets", hint)],
    createdAt: now,
    updatedAt: now,
  };
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric" }).format(date);
}

export function downloadName(title: string): string {
  const safe = title.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
  return `${safe || "deck"}.json`;
}
