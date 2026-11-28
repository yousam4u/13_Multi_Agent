"use client";

import { LayoutTemplate, LogOut, Plus, Search, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { DeckCard } from "@/components/catalog/deck-card";
import { Wordmark } from "@/components/wordmark";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api-client";
import { FILTERS, themes } from "@/lib/themes";
import type { CategoryId, Deck, TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface LectureTemplate {
  id: string;
  title: string;
  summary: string;
  template: TemplateId;
  category: CategoryId;
  audience: string;
  slideCount: number;
}

type FilterId = "all" | CategoryId;

export function CatalogScreen() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [decks, setDecks] = useState<Deck[]>([]);
  const [liveCodes, setLiveCodes] = useState<Record<string, string>>({});
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [filter, setFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);
  const [picking, setPicking] = useState(false);
  const [templates, setTemplates] = useState<LectureTemplate[]>([]);
  const [templateState, setTemplateState] = useState<"loading" | "ready" | "error">("loading");
  const [draft, setDraft] = useState({
    title: "",
    summary: "",
    template: "drone" as TemplateId,
    audience: "",
  });

  async function load() {
    try {
      const data = await api<{ decks: Deck[]; liveCodes: Record<string, string> }>("/api/decks");
      setDecks(data.decks);
      setLiveCodes(data.liveCodes);
      setState("ready");
    } catch (error) {
      if (error instanceof Error && error.message === "로그인이 필요합니다.") return;
      setState("error");
    }
  }

  useEffect(() => {
    let cancel = false;
    api<{ decks: Deck[]; liveCodes: Record<string, string> }>("/api/decks")
      .then((data) => {
        if (cancel) return;
        setDecks(data.decks);
        setLiveCodes(data.liveCodes);
        setState("ready");
      })
      .catch(() => {
        if (!cancel) setState("error");
      });
    return () => {
      cancel = true;
    };
  }, []);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return decks.filter((deck) => {
      if (filter !== "all" && deck.category !== filter) return false;
      if (!needle) return true;
      return [deck.title, deck.summary, deck.audience, deck.instructor, deck.category].join(" ").toLowerCase().includes(needle);
    });
  }, [decks, filter, query]);

  async function createDeck() {
    try {
      const data = await api<{ deck: Deck }>("/api/decks", {
        method: "POST",
        body: JSON.stringify({
          title: draft.title,
          summary: draft.summary,
          template: draft.template,
          audience: draft.audience,
          instructor: "You쌤 유희진",
        }),
      });
      setCreating(false);
      router.push(`/editor/${data.deck.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "강좌를 만들지 못했어요.");
    }
  }

  async function importFile(file: File) {
    try {
      const text = await file.text();
      const json: unknown = JSON.parse(text);
      const data = await api<{ decks: Deck[] }>("/api/decks/import", {
        method: "POST",
        body: JSON.stringify(json),
      });
      toast.success(`${data.decks.length}개 강좌를 가져왔어요.`);
      await load();
    } catch (error) {
      const message = error instanceof SyntaxError ? "JSON 파일을 읽지 못했어요." : error instanceof Error ? error.message : "가져오지 못했어요.";
      toast.error(message);
    }
  }

  async function openTemplates() {
    setPicking(true);
    setTemplateState("loading");
    try {
      const data = await api<{ templates: LectureTemplate[] }>("/api/templates");
      setTemplates(data.templates);
      setTemplateState("ready");
    } catch (error) {
      if (error instanceof Error && error.message === "로그인이 필요합니다.") return;
      setTemplateState("error");
    }
  }

  async function createFromTemplate(id: string) {
    try {
      const data = await api<{ deck: Deck }>("/api/templates", {
        method: "POST",
        body: JSON.stringify({ id }),
      });
      setPicking(false);
      router.push(`/editor/${data.deck.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "템플릿으로 강좌를 만들지 못했어요.");
    }
  }

  async function logout() {
    await api("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
      <header className="flex items-center justify-between gap-3">
        <Wordmark />
        <Button type="button" variant="ghost" onClick={() => void logout()}>
          <LogOut />
          로그아웃
        </Button>
      </header>
      <main id="main" className="mt-8 flex-1">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#0A47C2]">강의 카드</p>
            <h1 className="mt-1 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">오늘 어떤 수업을 열까요</h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              카드뉴스로 강좌를 고르고, 편집하거나 바로 수업을 시작해요. 학생은 로그인 없이 QR과 참여 코드로 들어옵니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" className="bg-white" onClick={() => fileRef.current?.click()}>
              <Upload />
              JSON 가져오기
            </Button>
            <Button type="button" variant="outline" className="bg-white" data-testid="open-templates" onClick={() => void openTemplates()}>
              <LayoutTemplate />
              템플릿으로 새 강의 만들기
            </Button>
            <Button type="button" className="bg-[#0A47C2] text-white hover:bg-[#0B3FAE]" onClick={() => setCreating(true)}>
              <Plus />
              새 강좌 만들기
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void importFile(file);
              }}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="강좌 분류" className="flex gap-2 overflow-x-auto pb-1">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={cn(
                    "h-10 shrink-0 rounded-full px-4 text-sm font-semibold",
                    active ? "bg-[#0A47C2] text-white" : "bg-white text-foreground ring-1 ring-border",
                  )}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">강좌 검색</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="강좌, 대상, 강사 검색"
              className="bg-white pl-9"
            />
          </label>
        </div>

        {state === "loading" ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="aspect-[4/5] animate-pulse rounded-[28px] bg-white/70" />
            ))}
          </div>
        ) : null}

        {state === "error" ? (
          <div className="mt-10 rounded-3xl bg-white px-6 py-10 text-center">
            <p className="font-semibold">강좌를 불러오지 못했어요.</p>
            <Button type="button" className="mt-4" onClick={() => void load()}>
              다시 시도
            </Button>
          </div>
        ) : null}

        {state === "ready" && visible.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-white px-6 py-12 text-center">
            <p className="text-lg font-bold">{decks.length === 0 ? "아직 강좌가 없어요." : "이 조건에 맞는 강좌가 없어요."}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {decks.length === 0 ? "새 강좌를 만들거나 JSON 파일을 가져와 보세요." : "다른 분류나 검색어를 골라 보세요."}
            </p>
          </div>
        ) : null}

        {state === "ready" && visible.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visible.map((deck) => (
              <DeckCard key={deck.id} deck={deck} liveCode={liveCodes[deck.id] ?? null} onChanged={() => void load()} />
            ))}
          </div>
        ) : null}
      </main>

      <Dialog open={creating} onOpenChange={setCreating}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>새 강좌</DialogTitle>
            <DialogDescription>템플릿을 고르면 표지와 핵심 포인트 슬라이드가 생겨요. 색과 문장은 편집기에서 바꿀 수 있어요.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <label className="grid gap-1.5 text-sm font-medium">
              강좌 제목
              <Input value={draft.title} maxLength={48} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="예: 하늘 위 첫 10분" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              한 줄 소개
              <Textarea value={draft.summary} maxLength={80} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} placeholder="카드에 보일 한 문장" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              대상
              <Input value={draft.audience} maxLength={40} onChange={(event) => setDraft({ ...draft, audience: event.target.value })} placeholder="예: 초등 5–6학년" />
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.values(themes)).map((theme) => {
                const active = draft.template === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    aria-pressed={active}
                    className={cn("rounded-2xl border p-3 text-left", active ? "border-[#0A47C2] ring-2 ring-[#0A47C2]/30" : "border-border")}
                    onClick={() => setDraft({ ...draft, template: theme.id })}
                  >
                    <span className="mb-2 block h-10 rounded-xl" style={{ background: theme.poster, boxShadow: `inset 0 -6px 0 ${theme.fill}` }} />
                    <span className="block text-sm font-bold">{theme.label}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{theme.blurb}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setCreating(false)}>
              취소
            </Button>
            <Button type="button" onClick={() => void createDeck()} disabled={!draft.title.trim() || !draft.summary.trim()}>
              만들고 편집하기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={picking} onOpenChange={setPicking}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>템플릿으로 새 강의 만들기</DialogTitle>
            <DialogDescription>강의 종류를 고르면 슬라이드가 채워진 강좌 사본이 생겨요. 문장과 순서는 편집기에서 바꿀 수 있어요.</DialogDescription>
          </DialogHeader>
          {templateState === "loading" ? <p className="text-sm text-muted-foreground">템플릿을 불러오는 중이에요.</p> : null}
          {templateState === "error" ? (
            <div className="rounded-2xl bg-[#F5F8FC] px-4 py-6 text-center">
              <p className="text-sm font-semibold">템플릿을 불러오지 못했어요.</p>
              <Button type="button" className="mt-3" onClick={() => void openTemplates()}>
                다시 시도
              </Button>
            </div>
          ) : null}
          {templateState === "ready" && templates.length === 0 ? (
            <p className="text-sm text-muted-foreground">쓸 수 있는 템플릿이 없어요.</p>
          ) : null}
          {templateState === "ready" ? (
            <div className="grid gap-5">
              {FILTERS.filter((item) => item.id !== "all").map((group) => {
                const items = templates.filter((item) => item.category === group.id);
                if (items.length === 0) return null;
                const theme = Object.values(themes).find((item) => item.category === group.id);
                return (
                  <section key={group.id} className="grid gap-2">
                    <h3 className="text-sm font-extrabold">{group.label}</h3>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          data-testid={`template-${item.id}`}
                          className="rounded-2xl border border-border bg-white p-3 text-left hover:border-[#0A47C2]"
                          onClick={() => void createFromTemplate(item.id)}
                        >
                          <span className="mb-2 block h-2 rounded-full" style={{ background: theme?.fill }} />
                          <span className="block text-sm font-bold">{item.title}</span>
                          <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{item.summary}</span>
                          <span className="mt-2 block text-[11px] font-semibold text-[#0A47C2]">
                            {item.audience} · {item.slideCount}장
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : null}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setPicking(false)}>
              닫기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
