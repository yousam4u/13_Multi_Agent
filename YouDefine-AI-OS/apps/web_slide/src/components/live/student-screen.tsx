"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SlideView } from "@/components/slides/slide-view";
import { StageFrame } from "@/components/slides/stage-frame";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api-client";
import { randomId } from "@/lib/deck-ops";
import type { LiveClientState } from "@/lib/types";

export function StudentScreen({ code }: { code: string }) {
  const [state, setState] = useState<LiveClientState | null>(null);
  const [localIndex, setLocalIndex] = useState<number | null>(null);
  const [phase, setPhase] = useState<"loading" | "ready" | "error">("loading");
  const [errorText, setErrorText] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [link, setLink] = useState<"connecting" | "live" | "reconnecting">("connecting");
  const [narrow, setNarrow] = useState(false);
  const clientId = useRef("");
  const swipeStart = useRef<number | null>(null);
  const localIndexRef = useRef<number | null>(null);
  const seenAtRef = useRef(0);

  useEffect(() => {
    const key = "heejin-student";
    const existing = sessionStorage.getItem(key);
    if (existing) clientId.current = existing;
    else {
      clientId.current = randomId(20);
      sessionStorage.setItem(key, clientId.current);
    }
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const apply = () => setNarrow(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const holder: { source: EventSource | null } = { source: null };
    const controller = new AbortController();
    let heartbeat = 0;
    let poll = 0;
    let pollArm = 0;
    let stopped = false;

    function apply(next: LiveClientState) {
      const stamp = Date.parse(next.updatedAt || "");
      if (Number.isFinite(stamp) && stamp < seenAtRef.current) return;
      if (Number.isFinite(stamp)) seenAtRef.current = stamp;
      setState(next);
      if (next.status === "live" && next.deck) {
        const length = next.deck.slides.length;
        const last = Math.max(length - 1, 0);
        const instructorIndex = Math.min(next.slideIndex, last);
        const cap = next.freeLimit === false ? last : Math.min(next.maxReachedIndex ?? last, last);
        if (next.mode === "follow" || localIndexRef.current == null) {
          localIndexRef.current = instructorIndex;
          setLocalIndex(instructorIndex);
        } else if (localIndexRef.current > cap) {
          localIndexRef.current = cap;
          setLocalIndex(cap);
        }
      }
      setPhase("ready");
    }

    async function loadSnapshot(signal?: AbortSignal) {
      const response = await fetch(`/api/live/${code}`, { cache: "no-store", signal });
      const data = (await response.json()) as LiveClientState;
      if (!response.ok) throw new Error("수업을 불러오지 못했어요.");
      return data;
    }

    async function beat(active: boolean) {
      if (!clientId.current) return;
      try {
        await api(`/api/live/${code}/presence`, {
          method: "POST",
          body: JSON.stringify({ clientId: clientId.current, active }),
        });
      } catch {
        // Presence is best-effort. The slide still comes from the snapshot.
      }
    }

    const timeout = window.setTimeout(() => controller.abort(), 12000);

    loadSnapshot(controller.signal)
      .then((data) => {
        if (stopped) return;
        window.clearTimeout(timeout);
        apply(data);
        if (data.status !== "live") return;
        const source = new EventSource(`/api/live/${code}/stream`);
        holder.source = source;
        const startPoll = () => {
          if (poll || stopped) return;
          poll = window.setInterval(() => {
            if (stopped) return;
            void loadSnapshot()
              .then((next) => {
                if (!stopped) apply(next);
              })
              .catch(() => {
                if (!stopped) setLink("reconnecting");
              });
          }, 3000);
        };
        const stopPoll = () => {
          window.clearInterval(poll);
          poll = 0;
        };
        source.onopen = () => setLink("live");
        source.onerror = () => {
          setLink("reconnecting");
          startPoll();
        };
        source.addEventListener("state", (event) => {
          if (stopped) return;
          apply(JSON.parse((event as MessageEvent).data) as LiveClientState);
          setLink("live");
          window.clearTimeout(pollArm);
          stopPoll();
        });
        void beat(true);
        heartbeat = window.setInterval(() => void beat(true), 4000);
        pollArm = window.setTimeout(startPoll, 4000);
      })
      .catch(() => {
        if (stopped) return;
        setPhase("error");
        setErrorText("수업 화면을 불러오지 못했어요. 같은 Wi-Fi인지 확인한 뒤 다시 시도해 주세요.");
      });

    function leave() {
      if (!clientId.current) return;
      const body = JSON.stringify({ clientId: clientId.current, active: false });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(`/api/live/${code}/presence`, new Blob([body], { type: "application/json" }));
      }
    }
    window.addEventListener("pagehide", leave);
    return () => {
      stopped = true;
      controller.abort();
      window.clearTimeout(timeout);
      window.clearTimeout(pollArm);
      window.clearInterval(heartbeat);
      window.clearInterval(poll);
      holder.source?.close();
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [code, attempt]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!state || state.mode !== "free" || state.status !== "live" || !state.deck) return;
      const last = Math.max(state.deck.slides.length - 1, 0);
      const cap = state.freeLimit === false ? last : Math.min(state.maxReachedIndex ?? last, last);
      const move = (delta: number) => {
        const base = localIndexRef.current ?? state.slideIndex ?? 0;
        const next = Math.min(Math.max(base + delta, 0), cap);
        localIndexRef.current = next;
        setLocalIndex(next);
      };
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        move(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state]);

  if (phase === "loading" || !state) {
    return (
      <div className="grid min-h-dvh place-items-center bg-[#F5F8FC] px-6 text-center">
        <p className="text-sm text-muted-foreground">수업에 연결하는 중</p>
      </div>
    );
  }

  if (phase === "error") {
    return (
      <div className="grid min-h-dvh place-items-center bg-[#F5F8FC] px-6 text-center">
        <div className="max-w-sm">
          <h1 className="text-2xl font-extrabold">연결이 오래 걸려요</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{errorText}</p>
          <Button type="button" className="mt-6" onClick={() => { setPhase("loading"); setAttempt((value) => value + 1); }}>
            다시 시도
          </Button>
        </div>
      </div>
    );
  }

  if (state.status === "missing") {
    return (
      <div className="grid min-h-dvh place-items-center bg-[#F5F8FC] px-6 text-center">
        <div className="max-w-sm">
          <h1 className="text-2xl font-extrabold">참여 코드를 다시 확인해 주세요</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">없는 코드이거나, 수업이 아직 열리지 않았어요.</p>
          <Button asChild className="mt-6">
            <Link href="/join">코드 다시 입력</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (state.status === "ended" || !state.deck) {
    return (
      <div className="grid min-h-dvh place-items-center bg-[#F5F8FC] px-6 text-center">
        <div className="max-w-md">
          <p className="text-sm font-semibold text-[#0A47C2]">{state.title}</p>
          <h1 className="mt-3 text-3xl font-extrabold text-balance" data-testid="class-ended">수업이 종료되었어요</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">오늘 수업은 여기까지예요. 함께해 줘서 고마워요. 화면을 닫아도 괜찮아요.</p>
        </div>
      </div>
    );
  }

  const deck = state.deck;
  const following = state.mode === "follow";
  const last = Math.max(deck.slides.length - 1, 0);
  const allowedMax = state.freeLimit === false ? last : Math.min(state.maxReachedIndex ?? last, last);
  const rawIndex = following ? state.slideIndex : (localIndex ?? state.slideIndex);
  const index = Math.min(Math.max(rawIndex, 0), following ? last : allowedMax);
  const slide = deck.slides[index] ?? deck.slides[0];
  if (!slide) return null;
  const total = state.slideCount > 0 ? state.slideCount : deck.slides.length;
  const capped = !following && state.freeLimit !== false && index >= allowedMax && state.maxReachedIndex < total - 1;

  function step(delta: number) {
    if (following) return;
    const base = localIndexRef.current ?? state?.slideIndex ?? 0;
    const next = Math.min(Math.max(base + delta, 0), allowedMax);
    localIndexRef.current = next;
    setLocalIndex(next);
  }

  return (
      <div className="flex min-h-dvh flex-col bg-[#EEF2F7]">
        <header className="flex items-center justify-between gap-3 px-4 py-3">
          <p className="min-w-0 truncate text-sm font-bold">{deck.title}</p>
          <span
            data-testid="student-mode"
            className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0A47C2] ring-1 ring-black/5"
          >
            {following ? "강사 화면 따라가는 중" : "자유보기 모드"}
          </span>
        </header>
        {link === "reconnecting" ? (
          <p className="bg-[#fff4d6] px-4 py-2 text-center text-xs font-semibold text-[#7c4a03]">연결이 잠시 끊겼어요. 다시 잇는 중이에요.</p>
        ) : null}
        <main
          id="main"
          className="flex min-h-0 flex-1 flex-col px-3"
          onPointerDown={(event) => {
            if ((event.target as HTMLElement).closest("button, a, input, textarea")) return;
            swipeStart.current = event.clientX;
          }}
          onPointerUp={(event) => {
            if (swipeStart.current == null || following) return;
            const delta = event.clientX - swipeStart.current;
            swipeStart.current = null;
            if (delta > 48) step(-1);
            else if (delta < -48) step(1);
          }}
        >
          {narrow ? (
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[28px] shadow-lg">
              <SlideView slide={slide} template={deck.template} fit="flow" index={index} total={total} instructor={deck.instructor} />
            </div>
          ) : (
            <div className="h-[calc(100dvh-9.5rem)]">
              <StageFrame>
                <SlideView slide={slide} template={deck.template} fit="stage" index={index} total={total} instructor={deck.instructor} />
              </StageFrame>
            </div>
          )}
        </main>
        <footer className="flex flex-wrap items-center justify-center gap-2 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {following ? (
            <p className="text-sm font-semibold text-[#0A47C2]">선생님 화면과 같은 장을 보고 있어요.</p>
          ) : (
            <>
              <Button type="button" variant="secondary" aria-label="이전 슬라이드" disabled={index === 0} onClick={() => step(-1)}>
                <ChevronLeft />
              </Button>
              <span className="min-w-16 text-center text-sm tabular-nums">
                {index + 1} / {total}
              </span>
              <Button
                type="button"
                variant="secondary"
                aria-label="다음 슬라이드"
                aria-describedby={capped ? "free-limit-hint" : undefined}
                disabled={index >= allowedMax}
                onClick={() => step(1)}
              >
                <ChevronRight />
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  localIndexRef.current = state.slideIndex;
                  setLocalIndex(state.slideIndex);
                }}
              >
                강사 화면으로 돌아가기
              </Button>
              {capped ? (
                <p id="free-limit-hint" data-testid="free-limit-hint" className="w-full text-center text-xs font-semibold text-[#7c4a03]">
                  선생님이 진행한 곳까지만 볼 수 있어요
                </p>
              ) : null}
            </>
          )}
        </footer>
      </div>
  );
}
