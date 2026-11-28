"use client";

import Image from "next/image";
import { useState } from "react";
import { BrandBlocks } from "@/components/brand-blocks";
import { Graphic } from "@/components/slides/graphics";
import { themeOf, type Theme } from "@/lib/themes";
import type { Slide, TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SlideView({
  slide,
  template,
  fit,
  index,
  total,
  instructor,
  interactive = true,
}: {
  slide: Slide;
  template: TemplateId;
  fit: "stage" | "flow";
  index: number;
  total: number;
  instructor: string;
  interactive?: boolean;
}) {
  const theme = themeOf(template);
  const stage = fit === "stage";
  return (
    <article
      data-layout={slide.layout}
      data-fit={fit}
      data-motif={theme.motif}
      className={cn("slide-root relative flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden")}
      style={{ background: theme.bg, color: theme.ink }}
    >
      <EdgeMotif theme={theme} cover={slide.layout === "cover"} />
      <div className={cn("relative z-10 flex h-full min-h-0 flex-1 flex-col", stage ? "px-[4.5cqw] py-[3.2cqh]" : "px-4 py-4")}>
        {slide.layout === "cover" ? (
          <Cover slide={slide} theme={theme} />
        ) : (
          <>
            {theme.motif === "annual" ? (
              // Annual-report running header: report line in note grey, section name in evergreen.
              <p className="t-meta mb-[1.4cqh] flex shrink-0 items-baseline gap-[0.8cqw] font-semibold" style={{ color: theme.muted }}>
                <span>You쌤융합교육원 <span className="font-figure">{REPORT_YEAR}</span></span>
                <span style={{ color: theme.accent }}>{("kicker" in slide && slide.kicker) || (slide.layout === "mission" ? "미션" : theme.category)}</span>
              </p>
            ) : null}
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
              {slide.layout === "bullets" ? <Bullets slide={slide} theme={theme} /> : null}
              {slide.layout === "split" ? <Split slide={slide} theme={theme} stage={stage} /> : null}
              {slide.layout === "mission" ? (
                <Mission key={slide.id} slide={slide} theme={theme} stage={stage} interactive={interactive} />
              ) : null}
              {slide.layout === "code" ? <CodeBlock slide={slide} theme={theme} stage={stage} /> : null}
              {slide.layout === "quiz" ? (
                <Quiz key={slide.id} slide={slide} theme={theme} stage={stage} interactive={interactive} />
              ) : null}
            </div>
            {theme.motif === "annual" ? (
              // Annual-report footer: note bottom-left, page number bottom-right in ink.
              <footer className="t-meta mt-[1.2cqh] flex shrink-0 items-end justify-between font-semibold" style={{ color: theme.muted }}>
                <span>{instructor}</span>
                <span className="font-figure tabular-nums" style={{ color: theme.ink }}>
                  {index + 1}
                  <span style={{ color: theme.muted }}> / {total}</span>
                </span>
              </footer>
            ) : theme.motif === "audit" ? (
              // KPMG-style footer: hairline rule, label left, page number right.
              <footer
                className="t-meta mt-[1.2cqh] flex shrink-0 items-center justify-between border-t pt-[1.2cqh] font-semibold"
                style={{ color: theme.muted, borderColor: theme.line }}
              >
                <span>You쌤융합교육원 · {instructor}</span>
                <span className="tabular-nums">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </footer>
            ) : (
              <footer
                className={cn(
                  "t-meta flex shrink-0 items-center justify-between",
                  theme.motif === "playbook" ? "mt-[1.2cqh] border-t pt-[1.2cqh]" : "pt-[1.5cqh]",
                )}
                style={{ color: theme.muted, borderColor: theme.line }}
              >
                <span className="flex items-center gap-[0.8cqw]">
                  {theme.motif === "playbook" ? <BrandBlocks variant="cluster" className="h-[1.6cqw] w-[1.6cqw] shrink-0" /> : null}
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                <span>{instructor}</span>
              </footer>
            )}
          </>
        )}
      </div>
    </article>
  );
}

/** The reporting year shown as a graphic on annual-report slides. */
const REPORT_YEAR = new Date().getFullYear();

function EdgeMotif({ theme, cover }: { theme: Theme; cover: boolean }) {
  if (theme.motif === "annual" && cover) {
    // The year as a graphic: giant evergreen numerals cropped by the bottom and right edges.
    return (
      <span
        className="annual-year font-figure pointer-events-none absolute select-none leading-none"
        style={{ color: theme.accent }}
        aria-hidden
      >
        {REPORT_YEAR}
      </span>
    );
  }
  if (theme.motif === "audit" && cover) {
    // Title slide: 6px navy bar across the top (6px on the 900px stage = 0.67cqh).
    return <div className="h-[0.67cqh] min-h-[4px] shrink-0" style={{ background: theme.fill }} aria-hidden />;
  }
  if (theme.motif === "lecture" && theme.headerBg && theme.headerFg) {
    return (
      <div
        className="t-meta flex shrink-0 items-center justify-between px-[4.5cqw] font-extrabold"
        style={{ background: theme.headerBg, color: theme.headerFg, minHeight: "2.4rem" }}
      >
        <span>You쌤융합교육원</span>
        <span>교사연수</span>
      </div>
    );
  }
  if (theme.motif === "route" && theme.routes) {
    return (
      <div className="flex h-2 shrink-0" aria-hidden>
        {theme.routes.map((color) => (
          <div key={color} className="h-full flex-1" style={{ background: color }} />
        ))}
      </div>
    );
  }
  if (theme.motif === "level" && theme.xp) {
    return <div className="absolute inset-x-0 bottom-0 z-20 h-2" style={{ background: theme.xp }} aria-hidden />;
  }
  return null;
}

function PhaseLegend({ theme }: { theme: Theme }) {
  if (theme.motif !== "phases" || !theme.phases) return null;
  return (
    <ol className="mb-[1.2cqh] flex flex-wrap gap-2" aria-label="수업 흐름">
      {theme.phases.map((phase) => (
        <li
          key={phase.label}
          className="t-meta rounded-full px-3 py-1 font-extrabold"
          style={{ background: phase.fill, color: phase.ink }}
        >
          {phase.label}
        </li>
      ))}
    </ol>
  );
}

function markStyle(theme: Theme, index: number) {
  if (theme.motif === "annual") {
    // Serif step figures in evergreen, no box.
    return { background: "transparent", color: theme.accent, borderColor: "transparent", borderRadius: "0px" };
  }
  if ((theme.motif === "playbook" || theme.motif === "audit") && theme.marks?.length) {
    const mark = theme.marks[index % theme.marks.length];
    const radius = theme.motif === "audit" ? "0px" : "999px";
    return { background: mark.fill, color: mark.ink, borderColor: mark.fill, borderRadius: radius };
  }
  const phase = theme.phases?.[index % (theme.phases.length || 1)];
  if (theme.motif === "phases" && phase) {
    return { background: phase.fill, color: phase.ink, borderColor: phase.fill, borderRadius: "999px" };
  }
  if (theme.motif === "route") {
    return { background: "#ffffff", color: theme.ink, borderColor: theme.ink, borderRadius: "999px", borderWidth: 3 };
  }
  if (theme.motif === "level") {
    return { background: theme.fill, color: theme.accentInk, borderColor: theme.fill, borderRadius: "10px" };
  }
  return { background: theme.fill, color: theme.accentInk, borderColor: theme.fill, borderRadius: "2px" };
}

/** List rows (key points, mission steps): no fill or box, one hairline under each row. */
function rowStyle(theme: Theme) {
  return {
    background: "transparent",
    borderColor: theme.line,
    borderRadius: "0px",
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 1,
  };
}

/** Programming languages keep the monospace code font; anything else (block steps, logs, prompts) uses the body font. */
const PROGRAM_LANGUAGE = /^(python|py|javascript|js|typescript|ts|html|css|java|c|c\+\+|cpp|c#|json|bash|shell|sh|sql|arduino|kotlin|swift|go|rust|ruby|php|r)$/i;

function cardStyle(theme: Theme) {
  if (theme.motif === "annual") {
    // Ruled rows, not cards: no fill, no box, one 1px rule under each row.
    return {
      background: "transparent",
      borderColor: theme.line,
      borderRadius: "0px",
      borderTopWidth: 0,
      borderLeftWidth: 0,
      borderRightWidth: 0,
      borderBottomWidth: 1,
    };
  }
  return {
    background: theme.card,
    borderColor: theme.line,
    borderRadius: theme.radius,
    borderLeft: theme.motif === "lecture" ? `4px solid ${theme.fill}` : undefined,
  };
}

function Cover({
  slide,
  theme,
}: {
  slide: Extract<Slide, { layout: "cover" }>;
  theme: Theme;
}) {
  if (theme.motif === "playbook") return <PlaybookCover slide={slide} theme={theme} />;
  if (theme.motif === "audit") return <AuditCover slide={slide} theme={theme} />;
  if (theme.motif === "annual") return <AnnualCover slide={slide} theme={theme} />;
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center justify-between gap-4">
        <span
          className="t-meta rounded-full px-[1.2cqw] py-[0.6cqh] font-extrabold"
          style={{ background: theme.badgeBg, color: theme.badgeFg }}
        >
          {slide.badge}
        </span>
        <span className="t-meta font-bold" style={{ color: theme.muted }}>
          {theme.label}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center text-center">
        {theme.motif === "phases" ? <PhaseLegend theme={theme} /> : null}
        <h1 data-testid="slide-title" className="t-cover max-w-[18ch] font-extrabold text-balance">
          {slide.title}
        </h1>
        <p className="t-sub mt-[1.6cqh] max-w-[28ch] text-balance" style={{ color: theme.muted }}>
          {slide.subtitle}
        </p>
      </div>
      <div
        className="t-meta flex shrink-0 flex-wrap items-end justify-between gap-4 border-t pt-[1.4cqh]"
        style={{ borderColor: theme.line }}
      >
        <p className="font-semibold">{slide.instructor}</p>
        <p style={{ color: theme.muted }}>{slide.audience}</p>
      </div>
    </div>
  );
}

/**
 * Annual-report cover: organisation small in evergreen, large title, one-sentence standfirst,
 * a short gold keyline and the meta line. The giant cropped year is drawn by EdgeMotif.
 */
function AnnualCover({
  slide,
  theme,
}: {
  slide: Extract<Slide, { layout: "cover" }>;
  theme: Theme;
}) {
  const meta = [slide.instructor, slide.audience].filter(Boolean).join(" · ");
  return (
    <div className="annual-cover flex h-full min-h-0 flex-1 flex-col">
      <p className="t-meta font-bold" style={{ color: theme.accent }}>
        You쌤융합교육원 · {slide.badge}
      </p>
      <h1 data-testid="slide-title" className="t-cover mt-[3cqh] max-w-[14ch] font-extrabold text-balance" style={{ color: theme.ink, letterSpacing: "-0.02em" }}>
        {slide.title}
      </h1>
      <p className="t-sub mt-[2cqh] max-w-[24ch] text-balance font-semibold" style={{ color: theme.muted }}>
        {slide.subtitle}
      </p>
      <span className="mt-[3cqh] block h-[2px] w-[7.5cqw] min-w-12 shrink-0" style={{ background: "#C9A227" }} aria-hidden />
      <p className="t-meta mt-[2cqh] font-semibold" style={{ color: theme.muted }}>
        {meta}
      </p>
    </div>
  );
}

/**
 * KPMG-style title slide: kicker, two-line left-aligned title, muted subtitle, then a bottom
 * hairline row (instructor · audience · type) closed by a square navy monogram block.
 */
function AuditCover({
  slide,
  theme,
}: {
  slide: Extract<Slide, { layout: "cover" }>;
  theme: Theme;
}) {
  const meta = [slide.instructor, slide.audience, theme.label].filter(Boolean);
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 flex-col justify-center">
        <p className="t-kicker font-bold" style={{ color: theme.accent }}>
          {slide.badge}
        </p>
        <h1
          data-testid="slide-title"
          className="t-cover mt-[1.6cqh] max-w-[16ch] font-extrabold text-balance"
          style={{ color: theme.accent, letterSpacing: "-0.01em" }}
        >
          {slide.title}
        </h1>
        <p className="t-sub mt-[1.8cqh] max-w-[30ch] text-balance font-semibold" style={{ color: theme.muted }}>
          {slide.subtitle}
        </p>
      </div>
      <div className="flex shrink-0 items-end justify-between gap-4 border-t pt-[1.6cqh]" style={{ borderColor: theme.line }}>
        <p className="t-meta flex flex-wrap gap-x-[2cqw] gap-y-1 font-semibold" style={{ color: theme.muted }}>
          {meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
        <span className="audit-monogram grid size-[5.6cqw] shrink-0 place-items-center" style={{ background: theme.fill }} aria-hidden>
          <Image src="/brand/youdefine-symbol-white.png" alt="" width={64} height={64} className="size-[3.4cqw]" />
        </span>
      </div>
    </div>
  );
}

/** Atlassian-style cover: text left, metadata tiles, a pale-blue column of brand blocks right. */
function PlaybookCover({
  slide,
  theme,
}: {
  slide: Extract<Slide, { layout: "cover" }>;
  theme: Theme;
}) {
  const tiles = [
    { label: "강사", value: slide.instructor },
    { label: "대상", value: slide.audience },
    { label: "수업 유형", value: theme.label },
  ].filter((tile) => tile.value);
  return (
    <div className="playbook-cover grid h-full min-h-0 flex-1 grid-cols-[3fr_2fr] gap-[3cqw]">
      <div className="flex min-h-0 flex-col justify-center">
        <span
          className="t-meta self-start px-[1cqw] py-[0.5cqh] font-extrabold"
          style={{ background: theme.badgeBg, color: theme.badgeFg, borderRadius: "4px" }}
        >
          {slide.badge}
        </span>
        <h1 data-testid="slide-title" className="t-cover mt-[2cqh] font-extrabold text-balance" style={{ letterSpacing: "-0.02em" }}>
          {slide.title}
        </h1>
        <p className="t-sub mt-[1.6cqh] max-w-[26ch] text-balance font-semibold" style={{ color: theme.muted }}>
          {slide.subtitle}
        </p>
        <dl className="playbook-tiles mt-[4cqh] grid grid-cols-3 gap-[1cqw]">
          {tiles.map((tile) => (
            <div key={tile.label} className="border px-[1cqw] py-[1.2cqh]" style={{ borderColor: theme.line, borderRadius: "8px" }}>
              <dt className="t-meta font-bold" style={{ color: theme.accent }}>{tile.label}</dt>
              <dd className="t-meta mt-[0.4cqh] font-extrabold" style={{ color: theme.ink }}>{tile.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="playbook-art -my-[3.2cqh] -mr-[4.5cqw] flex items-center justify-center" style={{ background: theme.poster }}>
        <BrandBlocks className="w-[70%]" />
      </div>
    </div>
  );
}

function Bullets({
  slide,
  theme,
}: {
  slide: Extract<Slide, { layout: "bullets" }>;
  theme: Theme;
}) {
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <div className="shrink-0">
        <PhaseLegend theme={theme} />
        <Kicker theme={theme}>{slide.kicker}</Kicker>
        <h2 data-testid="slide-title" className="t-title font-extrabold text-balance">
          {slide.title}
        </h2>
      </div>
      <ul className="slide-spread slide-steps mt-[1.2cqh]">
        {slide.items.map((item, itemIndex) => (
          <li
            key={`${item.title}-${itemIndex}`}
            className="flex min-h-0 items-center gap-[1.2cqw] overflow-y-auto border px-[0.4cqw] py-[0.4cqh]"
            style={rowStyle(theme)}
          >
            <span
              className="t-mark grid shrink-0 place-items-center font-extrabold"
              style={markStyle(theme, itemIndex)}
            >
              {String(itemIndex + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="t-strong block font-extrabold">{item.title}</span>
              <span className="t-body block font-semibold" style={{ color: theme.muted }}>
                {item.body}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Split({
  slide,
  theme,
  stage,
}: {
  slide: Extract<Slide, { layout: "split" }>;
  theme: Theme;
  stage: boolean;
}) {
  return (
    <div className={cn("grid h-full min-h-0 flex-1 gap-[2cqw]", stage ? "grid-cols-2" : "grid-cols-1 grid-rows-2")}>
      <div className="flex h-full min-h-0 flex-col justify-center gap-[1.2cqh] overflow-y-auto border px-[2cqw] py-[2cqh]" style={cardStyle(theme)}>
        <div>
          <p className="t-label font-extrabold" style={{ color: theme.muted }}>
            {slide.visual.eyebrow}
          </p>
          <p className="t-title mt-[0.6cqh] font-extrabold text-balance">{slide.visual.headline}</p>
        </div>
        <Graphic id={slide.visual.graphic} className="slide-graphic" />
        <p className="t-body font-semibold" style={{ color: theme.muted }}>
          {slide.visual.caption}
        </p>
      </div>
      <div className="flex h-full min-h-0 flex-col justify-center">
        <PhaseLegend theme={theme} />
        <Kicker theme={theme}>{slide.kicker}</Kicker>
        <h2 data-testid="slide-title" className="t-title font-extrabold text-balance">
          {slide.title}
        </h2>
        <p className="t-body mt-[1cqh] font-semibold" style={{ color: theme.ink }}>
          {slide.body}
        </p>
        {slide.points.length > 0 ? (
          <ul className="mt-[2.4cqh] flex flex-col gap-[1.6cqh]">
            {slide.points.map((point) => (
              <li key={point} className="t-strong flex items-center gap-3 font-extrabold">
                <span className="size-[0.7cqw] min-h-2 min-w-2 shrink-0 rounded-full" style={{ background: theme.fill }} />
                {point}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function Mission({
  slide,
  theme,
  stage,
  interactive,
}: {
  slide: Extract<Slide, { layout: "mission" }>;
  theme: Theme;
  stage: boolean;
  interactive: boolean;
}) {
  const [done, setDone] = useState<boolean[]>(() => slide.steps.map(() => false));
  return (
    <div className={cn("grid h-full min-h-0 flex-1 gap-[2cqw]", stage ? "grid-cols-[2fr_3fr]" : "grid-cols-1 grid-rows-[auto_1fr]")}>
      <div className="flex h-full min-h-0 flex-col overflow-y-auto px-[2cqw] py-[2cqh]" style={{ background: theme.panelBg, color: theme.panelFg, borderRadius: theme.radius }}>
        <p className="t-kicker font-extrabold">{slide.kicker || "미션"}</p>
        <h2 data-testid="slide-title" className="t-title mt-[0.6cqh] font-extrabold text-balance">
          {slide.title}
        </h2>
        <p className="t-body mt-[2.4cqh] font-semibold">{slide.goal}</p>
        {slide.minutes ? (
          <p className={cn("pt-[2cqh]", stage ? "mt-auto" : "mt-2")}>
            <span className="t-label block font-bold">활동 시간</span>
            <span className="t-title block font-extrabold tabular-nums">{slide.minutes}분</span>
          </p>
        ) : null}
      </div>
      <div className="flex h-full min-h-0 flex-col">
        <PhaseLegend theme={theme} />
        <ol className="slide-spread slide-steps">
          {slide.steps.map((step, stepIndex) => {
            const checked = done[stepIndex] === true;
            const mark = (
              <span
                className="t-mark grid shrink-0 place-items-center border font-extrabold"
                style={{
                  ...markStyle(theme, stepIndex),
                  ...(checked ? { background: theme.correctBg, color: theme.correctInk, borderColor: theme.correctInk } : {}),
                }}
              >
                {checked ? "✓" : stepIndex + 1}
              </span>
            );
            const body = (
              <span className="min-w-0 text-left">
                <span className={cn("t-strong block font-bold", checked && "line-through decoration-2")}>{step.text}</span>
                {step.tip ? (
                  <span className="t-body block" style={{ color: theme.muted }}>
                    {step.tip}
                  </span>
                ) : null}
              </span>
            );
            const rowClass = "flex h-full min-h-0 w-full items-center gap-[1.2cqw] overflow-y-auto border px-[0.4cqw] py-[0.3cqh] text-left";
            if (!interactive) {
              return (
                <li key={step.text} className={rowClass} style={rowStyle(theme)}>
                  {mark}
                  {body}
                </li>
              );
            }
            return (
              <li key={step.text} className="min-h-0">
                <button
                  type="button"
                  className={rowClass}
                  style={rowStyle(theme)}
                  aria-pressed={checked}
                  onClick={() =>
                    setDone((current) => current.map((value, index) => (index === stepIndex ? !value : value)))
                  }
                >
                  {mark}
                  {body}
                </button>
              </li>
            );
          })}
        </ol>
        {slide.caution ? (
          <p
            className="slide-caution t-body mt-[1.6cqh] shrink-0 px-[1.2cqw] py-[1cqh] font-semibold"
            style={{ background: theme.badgeBg, color: theme.ink, borderLeft: `0.5cqw solid ${theme.fill}` }}
          >
            <span className="t-label mb-[0.3cqh] block font-extrabold" style={{ color: theme.accent }}>주의</span>
            {slide.caution}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function CodeBlock({
  slide,
  theme,
  stage,
}: {
  slide: Extract<Slide, { layout: "code" }>;
  theme: Theme;
  stage: boolean;
}) {
  const lines = slide.code.replace(/\n$/, "").split("\n");
  const program = PROGRAM_LANGUAGE.test(slide.language.trim());
  return (
    <div className={cn("grid h-full min-h-0 flex-1 gap-[2cqw]", stage ? "grid-cols-[5fr_6fr]" : "grid-cols-1 grid-rows-2")}>
      <div className="flex h-full min-h-0 flex-col justify-center overflow-y-auto">
        <PhaseLegend theme={theme} />
        <Kicker theme={theme}>{slide.kicker}</Kicker>
        <h2 data-testid="slide-title" className="t-title font-extrabold text-balance">
          {slide.title}
        </h2>
        <p className="t-body mt-[0.4cqh] font-semibold" style={{ color: theme.muted }}>
          {slide.explanation}
        </p>
        {slide.notes.length > 0 ? (
          <ul className="mt-[2cqh] flex flex-col gap-[1.4cqh]">
            {slide.notes.map((note) => (
              <li key={note} className="t-body font-semibold" style={{ color: theme.ink }}>
                · {note}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="flex h-full min-h-0 flex-col overflow-hidden px-[1.6cqw] py-[1.6cqh]" style={{ background: theme.codeBg, color: theme.codeFg, borderRadius: theme.radius }}>
        <p className="t-label mb-[1cqh] shrink-0 font-extrabold" style={{ color: theme.codeMeta }}>
          {slide.language}
        </p>
        <div className="flex min-h-0 flex-1 flex-col overflow-auto">
        <pre className={cn("t-code m-auto w-full font-semibold", !program && "code-plain")}>
          {lines.map((line, lineIndex) => {
            // Long lines soft-wrap (like an editor) so code keeps its 24pt+ size;
            // the indent sits in its own column so wrapped text stays aligned.
            const indent = line.match(/^\s*/)?.[0] ?? "";
            return (
              <div key={`${lineIndex}-${line}`} className="flex gap-4">
                <span className="w-[1.2em] shrink-0 text-right font-extrabold" style={{ color: theme.codeMeta }}>{lineIndex + 1}</span>
                {indent ? <span className="shrink-0 whitespace-pre">{indent}</span> : null}
                <span className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{line.slice(indent.length) || " "}</span>
              </div>
            );
          })}
        </pre>
        </div>
      </div>
    </div>
  );
}

function Quiz({
  slide,
  theme,
  stage,
  interactive,
}: {
  slide: Extract<Slide, { layout: "quiz" }>;
  theme: Theme;
  stage: boolean;
  interactive: boolean;
}) {
  const [revealed, setRevealed] = useState(false);
  const columns = stage && slide.choices.length > 2;
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <div className="shrink-0">
        <PhaseLegend theme={theme} />
        <Kicker theme={theme}>{slide.kicker}</Kicker>
        <h2 data-testid="slide-title" className="t-title font-extrabold text-balance">
          {slide.title}
        </h2>
        <p className="t-sub mt-[0.8cqh] max-w-full font-semibold" style={{ color: theme.muted }}>
          {slide.prompt}
        </p>
      </div>
      <ul className={cn("mt-[1.4cqh] grid min-h-0 flex-1", columns ? "grid-cols-2" : "grid-cols-1")} style={{ gridAutoRows: "1fr", gap: "clamp(0.45rem, 1.3cqh, 1.4rem)" }}>
        {slide.choices.map((choice, choiceIndex) => {
          const show = revealed && choice.correct;
          const letter = String.fromCharCode(65 + choiceIndex);
          const className = "t-strong flex h-full min-h-0 w-full items-center gap-3 overflow-y-auto border px-[1.2cqw] py-[0.8cqh] text-left font-semibold";
          const style = {
            ...cardStyle(theme),
            background: show ? theme.correctBg : theme.card,
            color: show ? theme.correctInk : theme.ink,
            borderColor: show ? theme.correctInk : theme.line,
          };
          const inner = (
            <>
              <span className="font-bold">{letter}</span>
              <span className="font-semibold">
                {choice.text}
                {show ? <span className="ml-2 text-[0.8em]">정답</span> : null}
              </span>
            </>
          );
          return (
            <li key={choice.id} className="min-h-0">
              {interactive ? (
                <button type="button" className={cn(className, "w-full")} style={style} onClick={() => setRevealed(true)}>
                  {inner}
                </button>
              ) : (
                <div className={className} style={style}>
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-[1.2cqh] flex shrink-0 flex-wrap items-center gap-4">
        {interactive ? (
          <button
            type="button"
            className="t-strong rounded-full px-[1.4cqw] py-[0.8cqh] font-bold"
            style={{ background: theme.fill, color: theme.accentInk, borderRadius: theme.radius }}
            aria-pressed={revealed}
            onClick={() => setRevealed((value) => !value)}
          >
            {revealed ? "정답 가리기" : "정답 보기"}
          </button>
        ) : null}
        {revealed && slide.explanation ? (
          <p className="t-body max-w-full" style={{ color: theme.muted }}>
            {slide.explanation}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function Kicker({ theme, children }: { theme: Theme; children: string }) {
  if (!children) return null;
  return (
    <p className="t-kicker font-bold" style={{ color: theme.accent }}>
      {children}
    </p>
  );
}
