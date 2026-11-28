"use client";

import type { ReactNode } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createId } from "@/lib/deck-ops";
import { GRAPHIC_LABEL, LAYOUT_LABEL } from "@/lib/themes";
import { GRAPHIC_IDS, type GraphicId, type Slide } from "@/lib/types";

export function SlideFields({ slide, onChange }: { slide: Slide; onChange: (slide: Slide) => void }) {
  return (
    <div className="grid gap-3">
      <p className="text-xs font-bold tracking-wide text-[#1f4d45]">{LAYOUT_LABEL[slide.layout]}</p>
      {slide.layout === "cover" ? <CoverFields slide={slide} onChange={onChange} /> : null}
      {slide.layout === "bullets" ? <BulletFields slide={slide} onChange={onChange} /> : null}
      {slide.layout === "split" ? <SplitFields slide={slide} onChange={onChange} /> : null}
      {slide.layout === "mission" ? <MissionFields slide={slide} onChange={onChange} /> : null}
      {slide.layout === "code" ? <CodeFields slide={slide} onChange={onChange} /> : null}
      {slide.layout === "quiz" ? <QuizFields slide={slide} onChange={onChange} /> : null}
    </div>
  );
}

function CoverFields({
  slide,
  onChange,
}: {
  slide: Extract<Slide, { layout: "cover" }>;
  onChange: (slide: Slide) => void;
}) {
  return (
    <>
      <Field label="배지">
        <Input value={slide.badge} maxLength={24} onChange={(event) => onChange({ ...slide, badge: event.target.value })} />
      </Field>
      <Field label="제목">
        <Input value={slide.title} maxLength={48} onChange={(event) => onChange({ ...slide, title: event.target.value })} />
      </Field>
      <Field label="부제">
        <Textarea value={slide.subtitle} maxLength={80} onChange={(event) => onChange({ ...slide, subtitle: event.target.value })} />
      </Field>
      <Field label="강사">
        <Input value={slide.instructor} maxLength={40} onChange={(event) => onChange({ ...slide, instructor: event.target.value })} />
      </Field>
      <Field label="대상">
        <Input value={slide.audience} maxLength={40} onChange={(event) => onChange({ ...slide, audience: event.target.value })} />
      </Field>
    </>
  );
}

function BulletFields({
  slide,
  onChange,
}: {
  slide: Extract<Slide, { layout: "bullets" }>;
  onChange: (slide: Slide) => void;
}) {
  return (
    <>
      <Field label="작은 제목">
        <Input value={slide.kicker} maxLength={24} onChange={(event) => onChange({ ...slide, kicker: event.target.value })} />
      </Field>
      <Field label="제목">
        <Input value={slide.title} maxLength={48} onChange={(event) => onChange({ ...slide, title: event.target.value })} />
      </Field>
      {slide.items.map((item, index) => (
        <div key={`${slide.id}-${index}`} className="grid gap-2 rounded-2xl border border-border bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">{index + 1}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="항목 삭제"
              disabled={slide.items.length <= 1}
              onClick={() => onChange({ ...slide, items: slide.items.filter((_, itemIndex) => itemIndex !== index) })}
            >
              <Trash2 />
            </Button>
          </div>
          <Input
            value={item.title}
            maxLength={24}
            aria-label={`항목 ${index + 1} 제목`}
            onChange={(event) =>
              onChange({
                ...slide,
                items: slide.items.map((current, itemIndex) => (itemIndex === index ? { ...current, title: event.target.value } : current)),
              })
            }
          />
          <Textarea
            value={item.body}
            maxLength={80}
            aria-label={`항목 ${index + 1} 설명`}
            onChange={(event) =>
              onChange({
                ...slide,
                items: slide.items.map((current, itemIndex) => (itemIndex === index ? { ...current, body: event.target.value } : current)),
              })
            }
          />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        disabled={slide.items.length >= 5}
        onClick={() => onChange({ ...slide, items: [...slide.items, { title: "새 항목", body: "한 문장으로 적어요." }] })}
      >
        <Plus /> 항목 추가
      </Button>
    </>
  );
}

function SplitFields({
  slide,
  onChange,
}: {
  slide: Extract<Slide, { layout: "split" }>;
  onChange: (slide: Slide) => void;
}) {
  return (
    <>
      <Field label="작은 제목">
        <Input value={slide.kicker} maxLength={24} onChange={(event) => onChange({ ...slide, kicker: event.target.value })} />
      </Field>
      <Field label="제목">
        <Input value={slide.title} maxLength={48} onChange={(event) => onChange({ ...slide, title: event.target.value })} />
      </Field>
      <Field label="설명">
        <Textarea value={slide.body} maxLength={180} onChange={(event) => onChange({ ...slide, body: event.target.value })} />
      </Field>
      <Field label="짧은 포인트" hint="쉼표로 구분, 최대 4개">
        <Input
          value={slide.points.join(", ")}
          onChange={(event) =>
            onChange({
              ...slide,
              points: event.target.value
                .split(",")
                .map((point) => point.trim())
                .filter(Boolean)
                .slice(0, 4),
            })
          }
        />
      </Field>
      <Field label="그림">
        <select
          className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
          value={slide.visual.graphic}
          onChange={(event) =>
            onChange({ ...slide, visual: { ...slide.visual, graphic: event.target.value as GraphicId } })
          }
        >
          {GRAPHIC_IDS.map((id) => (
            <option key={id} value={id}>
              {GRAPHIC_LABEL[id]}
            </option>
          ))}
        </select>
      </Field>
      <Field label="그림 윗글">
        <Input value={slide.visual.eyebrow} maxLength={24} onChange={(event) => onChange({ ...slide, visual: { ...slide.visual, eyebrow: event.target.value } })} />
      </Field>
      <Field label="그림 제목">
        <Input value={slide.visual.headline} maxLength={28} onChange={(event) => onChange({ ...slide, visual: { ...slide.visual, headline: event.target.value } })} />
      </Field>
      <Field label="그림 설명">
        <Input value={slide.visual.caption} maxLength={80} onChange={(event) => onChange({ ...slide, visual: { ...slide.visual, caption: event.target.value } })} />
      </Field>
    </>
  );
}

function MissionFields({
  slide,
  onChange,
}: {
  slide: Extract<Slide, { layout: "mission" }>;
  onChange: (slide: Slide) => void;
}) {
  return (
    <>
      <Field label="작은 제목">
        <Input value={slide.kicker} maxLength={24} onChange={(event) => onChange({ ...slide, kicker: event.target.value })} />
      </Field>
      <Field label="제목">
        <Input value={slide.title} maxLength={48} onChange={(event) => onChange({ ...slide, title: event.target.value })} />
      </Field>
      <Field label="완료 기준">
        <Textarea value={slide.goal} maxLength={120} onChange={(event) => onChange({ ...slide, goal: event.target.value })} />
      </Field>
      <Field label="예상 시간(분)">
        <Input
          inputMode="numeric"
          value={slide.minutes ?? ""}
          onChange={(event) => {
            const value = event.target.value.trim();
            const minutes = value ? Number(value) : null;
            onChange({ ...slide, minutes: minutes && Number.isFinite(minutes) ? Math.min(240, Math.max(1, Math.round(minutes))) : null });
          }}
        />
      </Field>
      {slide.steps.map((step, index) => (
        <div key={`${slide.id}-step-${index}`} className="grid gap-2 rounded-2xl border border-border bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">단계 {index + 1}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="단계 삭제"
              disabled={slide.steps.length <= 1}
              onClick={() => onChange({ ...slide, steps: slide.steps.filter((_, stepIndex) => stepIndex !== index) })}
            >
              <Trash2 />
            </Button>
          </div>
          <Input
            value={step.text}
            maxLength={60}
            aria-label={`단계 ${index + 1}`}
            onChange={(event) =>
              onChange({
                ...slide,
                steps: slide.steps.map((current, stepIndex) => (stepIndex === index ? { ...current, text: event.target.value } : current)),
              })
            }
          />
          <Input
            value={step.tip}
            maxLength={60}
            placeholder="팁 또는 주의, 없으면 비워요"
            aria-label={`단계 ${index + 1} 팁`}
            onChange={(event) =>
              onChange({
                ...slide,
                steps: slide.steps.map((current, stepIndex) => (stepIndex === index ? { ...current, tip: event.target.value } : current)),
              })
            }
          />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        disabled={slide.steps.length >= 5}
        onClick={() => onChange({ ...slide, steps: [...slide.steps, { text: "다음 단계", tip: "" }] })}
      >
        <Plus /> 단계 추가
      </Button>
      <Field label="주의">
        <Textarea value={slide.caution} maxLength={120} onChange={(event) => onChange({ ...slide, caution: event.target.value })} />
      </Field>
    </>
  );
}

function CodeFields({
  slide,
  onChange,
}: {
  slide: Extract<Slide, { layout: "code" }>;
  onChange: (slide: Slide) => void;
}) {
  return (
    <>
      <Field label="작은 제목">
        <Input value={slide.kicker} maxLength={24} onChange={(event) => onChange({ ...slide, kicker: event.target.value })} />
      </Field>
      <Field label="제목">
        <Input value={slide.title} maxLength={48} onChange={(event) => onChange({ ...slide, title: event.target.value })} />
      </Field>
      <Field label="언어 이름">
        <Input value={slide.language} maxLength={24} onChange={(event) => onChange({ ...slide, language: event.target.value })} />
      </Field>
      <Field label="코드">
        <Textarea className="min-h-40 font-mono" value={slide.code} maxLength={1200} onChange={(event) => onChange({ ...slide, code: event.target.value })} />
      </Field>
      <Field label="설명">
        <Textarea value={slide.explanation} maxLength={180} onChange={(event) => onChange({ ...slide, explanation: event.target.value })} />
      </Field>
      <Field label="메모" hint="한 줄에 하나, 최대 4줄">
        <Textarea
          value={slide.notes.join("\n")}
          onChange={(event) =>
            onChange({
              ...slide,
              notes: event.target.value
                .split("\n")
                .map((note) => note.trim())
                .filter(Boolean)
                .slice(0, 4),
            })
          }
        />
      </Field>
    </>
  );
}

function QuizFields({
  slide,
  onChange,
}: {
  slide: Extract<Slide, { layout: "quiz" }>;
  onChange: (slide: Slide) => void;
}) {
  return (
    <>
      <Field label="작은 제목">
        <Input value={slide.kicker} maxLength={24} onChange={(event) => onChange({ ...slide, kicker: event.target.value })} />
      </Field>
      <Field label="제목">
        <Input value={slide.title} maxLength={48} onChange={(event) => onChange({ ...slide, title: event.target.value })} />
      </Field>
      <Field label="질문">
        <Textarea value={slide.prompt} maxLength={120} onChange={(event) => onChange({ ...slide, prompt: event.target.value })} />
      </Field>
      {slide.choices.map((choice, index) => (
        <div key={choice.id} className="grid gap-2 rounded-2xl border border-border bg-white p-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              className="text-xs font-bold text-[#1f4d45]"
              aria-pressed={choice.correct}
              onClick={() =>
                onChange({
                  ...slide,
                  choices: slide.choices.map((item) => ({ ...item, correct: item.id === choice.id })),
                })
              }
            >
              {choice.correct ? "정답" : "정답으로 표시"}
            </button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="선택지 삭제"
              disabled={slide.choices.length <= 2}
              onClick={() => onChange({ ...slide, choices: slide.choices.filter((item) => item.id !== choice.id) })}
            >
              <Trash2 />
            </Button>
          </div>
          <Input
            value={choice.text}
            maxLength={80}
            aria-label={`선택지 ${index + 1}`}
            onChange={(event) =>
              onChange({
                ...slide,
                choices: slide.choices.map((item) => (item.id === choice.id ? { ...item, text: event.target.value } : item)),
              })
            }
          />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        disabled={slide.choices.length >= 4}
        onClick={() =>
          onChange({
            ...slide,
            choices: [...slide.choices, { id: createId("choice"), text: "새 선택지", correct: false }],
          })
        }
      >
        <Plus /> 선택지 추가
      </Button>
      <Field label="정답 해설">
        <Textarea value={slide.explanation} maxLength={180} onChange={(event) => onChange({ ...slide, explanation: event.target.value })} />
      </Field>
    </>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
      {hint ? <span className="text-xs font-normal text-muted-foreground">{hint}</span> : null}
    </label>
  );
}
