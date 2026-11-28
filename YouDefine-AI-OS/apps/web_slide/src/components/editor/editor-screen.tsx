"use client";

import {
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Copy,
  Download,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { SlideFields } from "@/components/editor/slide-fields";
import { SlideView } from "@/components/slides/slide-view";
import { StageFrame } from "@/components/slides/stage-frame";
import { Wordmark } from "@/components/wordmark";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, startClass } from "@/lib/api-client";
import { blankSlide, downloadName, moveItem, slideTitle } from "@/lib/deck-ops";
import { LAYOUT_LABEL, themes } from "@/lib/themes";
import { LAYOUT_IDS, type Deck, type LayoutId, type TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

type SaveState = "saved" | "saving" | "error" | "paused";

const SAVE_LABEL: Record<SaveState, string> = {
  saved: "저장됨",
  saving: "저장 중",
  error: "저장하지 못했어요",
  paused: "제목과 한 줄 소개가 있어야 저장돼요",
};

export function EditorScreen({ deckId }: { deckId: string }) {
  const router = useRouter();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState<SaveState>("saved");
  const [loadError, setLoadError] = useState("");
  const latest = useRef<Deck | null>(null);
  const dirty = useRef(false);
  const flight = useRef(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    let cancel = false;
    api<{ deck: Deck }>(`/api/decks/${deckId}`)
      .then((data) => {
        if (cancel) return;
        latest.current = data.deck;
        setDeck(data.deck);
      })
      .catch((error: unknown) => {
        if (!cancel) setLoadError(error instanceof Error ? error.message : "강좌를 열지 못했어요.");
      });
    return () => {
      cancel = true;
    };
  }, [deckId]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function flush() {
    const snapshot = latest.current;
    if (!snapshot) return;
    if (!snapshot.title.trim() || !snapshot.summary.trim()) {
      setStatus("paused");
      return;
    }
    if (flight.current) {
      dirty.current = true;
      return;
    }
    flight.current = true;
    dirty.current = false;
    setStatus("saving");
    try {
      const data = await api<{ deck: Deck }>(`/api/decks/${snapshot.id}`, {
        method: "PUT",
        body: JSON.stringify(snapshot),
      });
      if (!dirty.current) {
        setDeck((current) => (current ? { ...current, updatedAt: data.deck.updatedAt, category: data.deck.category } : current));
        if (latest.current) latest.current = { ...latest.current, updatedAt: data.deck.updatedAt, category: data.deck.category };
        setStatus("saved");
      }
    } catch (error) {
      setStatus("error");
      toast.error(error instanceof Error ? error.message : "저장하지 못했어요.");
    } finally {
      flight.current = false;
      if (dirty.current) void flush();
    }
  }

  function schedule() {
    dirty.current = true;
    setStatus("saving");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      void flush();
    }, 700);
  }

  function commit(recipe: (current: Deck) => Deck) {
    setDeck((current) => {
      if (!current) return current;
      const next = recipe(current);
      latest.current = next;
      schedule();
      return next;
    });
  }

  async function saveNow() {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
    await flush();
  }

  async function exportJson() {
    await saveNow();
    const snapshot = latest.current;
    if (!snapshot) return;
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = downloadName(snapshot.title);
    link.click();
    URL.revokeObjectURL(url);
  }

  async function present() {
    await saveNow();
    if (!deck) return;
    try {
      const result = await startClass(deck.id);
      router.push(`/present/${result.code}?share=1`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "수업을 시작하지 못했어요.");
    }
  }

  if (loadError) {
    return (
      <div className="grid min-h-dvh place-items-center px-6 text-center">
        <div>
          <p className="font-semibold">{loadError}</p>
          <Button asChild className="mt-4">
            <Link href="/">목록으로</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!deck) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <p className="text-sm text-muted-foreground">강좌를 불러오는 중</p>
      </div>
    );
  }

  const slide = deck.slides[selected] ?? deck.slides[0];
  if (!slide) return null;

  function addSlide(layout: LayoutId) {
    commit((current) => {
      const nextSlides = current.slides.slice();
      nextSlides.splice(selected + 1, 0, blankSlide(layout, {
        title: current.title,
        instructor: current.instructor,
        audience: current.audience,
        template: current.template,
      }));
      return { ...current, slides: nextSlides };
    });
    setSelected((index) => index + 1);
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#F5F8FC] lg:h-dvh">
      <header className="flex shrink-0 flex-wrap items-center gap-3 border-b border-border bg-[#FFFFFF] px-4 py-3">
        <Wordmark />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{deck.title}</p>
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {SAVE_LABEL[status]}
          </p>
        </div>
        <Button type="button" variant="outline" onClick={() => void saveNow()}>
          저장
        </Button>
        <Button type="button" variant="outline" onClick={() => void exportJson()}>
          <Download />
          JSON
        </Button>
        <Button type="button" className="bg-[#0A47C2] text-white hover:bg-[#0B3FAE]" onClick={() => void present()}>
          수업 시작
        </Button>
      </header>
      <div className="grid flex-1 lg:min-h-0 lg:grid-cols-[240px_minmax(0,1fr)_320px]">
        <aside className="border-b border-border bg-[#FFFFFF] lg:overflow-y-auto lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between px-3 py-3">
            <p className="text-sm font-bold">슬라이드</p>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" size="sm" variant="outline">
                  <Plus /> 추가
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {LAYOUT_IDS.map((layout) => (
                  <DropdownMenuItem key={layout} onSelect={() => addSlide(layout)}>
                    {LAYOUT_LABEL[layout]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <ul className="flex gap-2 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
            {deck.slides.map((item, index) => (
              <li key={item.id} className="min-w-44 lg:min-w-0">
                <button
                  type="button"
                  draggable
                  onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    const from = Number(event.dataTransfer.getData("text/plain"));
                    if (Number.isNaN(from)) return;
                    commit((current) => ({ ...current, slides: moveItem(current.slides, from, index) }));
                    setSelected(index);
                  }}
                  onClick={() => setSelected(index)}
                  className={cn(
                    "w-full rounded-2xl border px-3 py-2 text-left",
                    index === selected ? "border-[#0A47C2] bg-[#EEF4FF]" : "border-border bg-white",
                  )}
                >
                  <span className="text-[11px] font-bold text-muted-foreground">
                    {String(index + 1).padStart(2, "0")} · {LAYOUT_LABEL[item.layout]}
                  </span>
                  <span className="mt-1 block truncate text-sm font-semibold">{slideTitle(item)}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <section className="min-h-[280px] bg-[#E9EEF5] p-3 sm:p-5 lg:min-h-0">
          <div className="h-[42vh] min-h-[240px] overflow-hidden rounded-[24px] shadow-lg lg:h-full">
            <StageFrame>
              <SlideView
                slide={slide}
                template={deck.template}
                fit="stage"
                index={selected}
                total={deck.slides.length}
                instructor={deck.instructor}
              />
            </StageFrame>
          </div>
        </section>
        <aside id="main" className="border-t border-border bg-[#FFFFFF] lg:overflow-y-auto lg:border-t-0 lg:border-l">
          <div className="grid gap-5 p-4">
            <section className="grid gap-3">
              <h2 className="text-sm font-bold">카드뉴스 표지</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                목록 카드는 강좌 제목, 한 줄 소개, 템플릿 색으로 만들어져요. 수업 첫 장은 표지 슬라이드입니다.
              </p>
              <label className="grid gap-1.5 text-sm font-medium">
                강좌 제목
                <Input value={deck.title} maxLength={48} onChange={(event) => commit((current) => ({ ...current, title: event.target.value }))} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                한 줄 소개
                <Textarea value={deck.summary} maxLength={80} onChange={(event) => commit((current) => ({ ...current, summary: event.target.value }))} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                강사
                <Input value={deck.instructor} maxLength={40} onChange={(event) => commit((current) => ({ ...current, instructor: event.target.value }))} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                대상
                <Input value={deck.audience} maxLength={40} onChange={(event) => commit((current) => ({ ...current, audience: event.target.value }))} />
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(themes).map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    aria-pressed={deck.template === theme.id}
                    className={cn(
                      "rounded-2xl border p-2 text-left",
                      deck.template === theme.id ? "border-[#0A47C2] ring-2 ring-[#0A47C2]/30" : "border-border",
                    )}
                    onClick={() =>
                      commit((current) => ({
                        ...current,
                        template: theme.id as TemplateId,
                        category: theme.category,
                      }))
                    }
                  >
                    <span className="mb-2 block h-8 rounded-lg" style={{ background: theme.poster }} />
                    <span className="text-xs font-bold">{theme.label}</span>
                  </button>
                ))}
              </div>
            </section>
            <section className="grid gap-3 border-t border-border pt-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold">이 슬라이드</h2>
                <div className="flex gap-1">
                  <Button type="button" size="icon-sm" variant="outline" aria-label="위로" disabled={selected === 0} onClick={() => {
                    commit((current) => ({ ...current, slides: moveItem(current.slides, selected, selected - 1) }));
                    setSelected((index) => index - 1);
                  }}>
                    <ChevronUp />
                  </Button>
                  <Button type="button" size="icon-sm" variant="outline" aria-label="아래로" disabled={selected === deck.slides.length - 1} onClick={() => {
                    commit((current) => ({ ...current, slides: moveItem(current.slides, selected, selected + 1) }));
                    setSelected((index) => index + 1);
                  }}>
                    <ChevronDown />
                  </Button>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    aria-label="복제"
                    onClick={() => {
                      commit((current) => {
                        const source = current.slides[selected];
                        if (!source) return current;
                        const copy = { ...structuredClone(source), id: blankSlide(source.layout).id };
                        const slides = current.slides.slice();
                        slides.splice(selected + 1, 0, copy);
                        return { ...current, slides };
                      });
                      setSelected((index) => index + 1);
                    }}
                  >
                    <Copy />
                  </Button>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    aria-label="삭제"
                    onClick={() => {
                      if (deck.slides.length <= 1) {
                        toast.error("슬라이드가 하나 남았을 때는 지울 수 없어요.");
                        return;
                      }
                      commit((current) => ({ ...current, slides: current.slides.filter((_, index) => index !== selected) }));
                      setSelected((index) => Math.max(0, index - 1));
                    }}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </div>
              <SlideFields
                slide={slide}
                onChange={(next) =>
                  commit((current) => ({
                    ...current,
                    slides: current.slides.map((item, index) => (index === selected ? next : item)),
                  }))
                }
              />
            </section>
            <Link href="/" className="inline-flex items-center gap-1 text-sm font-semibold text-[#0A47C2]">
              <ChevronLeft className="size-4" /> 강좌 목록
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
