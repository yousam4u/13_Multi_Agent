"use client";

import { Maximize2, Minimize2, QrCode, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { SlideView } from "@/components/slides/slide-view";
import { StageFrame } from "@/components/slides/stage-frame";
import { Wordmark } from "@/components/wordmark";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { api } from "@/lib/api-client";
import { slideTitle } from "@/lib/deck-ops";
import { originIsLoopback } from "@/lib/public-origin-shared";
import type { LiveClientState, SyncMode } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PresenterScreen({ code }: { code: string }) {
  const router = useRouter();
  const [state, setState] = useState<LiveClientState | null>(null);
  const [error, setError] = useState("");
  const [qrOpen, setQrOpen] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [overview, setOverview] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [origin, setOrigin] = useState("");

  const patch = useCallback(async (body: { slideIndex?: number; mode?: SyncMode; status?: "ended"; freeLimit?: boolean }) => {
    const next = await api<LiveClientState>(`/api/sessions/${code}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    setState(next);
    return next;
  }, [code]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("share") === "1") {
        setQrOpen(true);
        params.delete("share");
        const query = params.toString();
        window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let cancel = false;
    api<{ origin: string }>("/api/join-base")
      .then((data) => {
        if (!cancel && data.origin) setOrigin(data.origin);
      })
      .catch(() => {
        if (!cancel) setOrigin(window.location.origin);
      });
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    const holder: { source: EventSource | null } = { source: null };
    let cancel = false;
    api<LiveClientState>(`/api/live/${code}?view=present`)
      .then((data) => {
        if (cancel) return;
        if (data.status === "missing") {
          setError("이 수업 코드를 찾을 수 없어요.");
          return;
        }
        setState(data);
        const source = new EventSource(`/api/live/${code}/stream?view=present`);
        holder.source = source;
        source.addEventListener("state", (event) => {
          setState(JSON.parse((event as MessageEvent).data) as LiveClientState);
        });
        source.addEventListener("presence", (event) => {
          const payload = JSON.parse((event as MessageEvent).data) as { studentCount: number };
          setState((current) => (current ? { ...current, studentCount: payload.studentCount } : current));
        });
      })
      .catch((reason: unknown) => {
        if (!cancel) setError(reason instanceof Error ? reason.message : "수업을 열지 못했어요.");
      });
    return () => {
      cancel = true;
      holder.source?.close();
    };
  }, [code]);

  useEffect(() => {
    function onFullscreen() {
      setFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => document.removeEventListener("fullscreenchange", onFullscreen);
  }, []);

  const total = state?.deck?.slides.length ?? 0;
  const index = state?.slideIndex ?? 0;

  const goTo = useCallback((nextIndex: number) => {
    if (!state?.deck || state.status !== "live") return;
    const clamped = Math.min(Math.max(nextIndex, 0), state.deck.slides.length - 1);
    setState({ ...state, slideIndex: clamped });
    void patch({ slideIndex: clamped }).catch((reason: unknown) => {
      toast.error(reason instanceof Error ? reason.message : "슬라이드를 바꾸지 못했어요.");
    });
  }, [patch, state]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (qrOpen || confirmEnd) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (event.key === "Escape") {
        setOverview(false);
        return;
      }
      if (event.key === "ArrowRight" || event.key === " " || event.key === "PageDown") {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "Home") {
        goTo(0);
      } else if (event.key === "End") {
        goTo(total - 1);
      } else if (/^[1-9]$/.test(event.key)) {
        goTo(Number(event.key) - 1);
      } else if (event.key === "f" || event.key === "F") {
        void toggleFullscreen();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmEnd, goTo, index, qrOpen, total]);

  async function setMode(mode: SyncMode) {
    if (!state) return;
    setState({ ...state, mode });
    try {
      await patch({ mode });
    } catch (reason) {
      toast.error(reason instanceof Error ? reason.message : "모드를 바꾸지 못했어요.");
    }
  }

  async function setFreeLimit(freeLimit: boolean) {
    if (!state) return;
    setState({ ...state, freeLimit });
    try {
      await patch({ freeLimit });
    } catch (reason) {
      toast.error(reason instanceof Error ? reason.message : "자유보기 범위를 바꾸지 못했어요.");
    }
  }

  async function endClass() {
    try {
      await patch({ status: "ended" });
      toast.success("수업을 종료했어요.");
      router.push("/");
    } catch (reason) {
      toast.error(reason instanceof Error ? reason.message : "수업을 종료하지 못했어요.");
    }
  }

  if (error) {
    return (
      <div className="grid min-h-dvh place-items-center bg-[#0A1B3A] px-6 text-center text-white">
        <div>
          <p className="text-lg font-bold">{error}</p>
          <Button asChild className="mt-4">
            <Link href="/">목록으로</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!state?.deck || state.status !== "live") {
    if (state?.status === "ended") {
      return (
        <EndedScreen title={state.title} />
      );
    }
    return (
      <div className="grid min-h-dvh place-items-center bg-[#0A1B3A] text-sm text-white/70">수업 화면을 준비하고 있어요</div>
    );
  }

  const slide = state.deck.slides[index] ?? state.deck.slides[0];
  if (!slide) return null;
  const joinUrl = origin ? `${origin}/live/${code}` : "";
  const joinUrlIsLocal = Boolean(joinUrl) && originIsLoopback(joinUrl);

  return (
    <div className="flex h-dvh flex-col bg-[#0A1B3A] text-white">
      <header className="flex shrink-0 flex-wrap items-center gap-2 px-3 py-2 sm:px-5">
        <Wordmark tone="light" />
        <p className="min-w-0 flex-1 truncate text-sm text-white/75">{state.deck.title}</p>
        <span className="hidden text-sm font-semibold text-white/80 sm:inline" data-testid="join-code">
          코드 {code}
        </span>
        <span className="inline-flex items-center gap-1 text-sm text-white/80" aria-live="polite">
          <Users className="size-4" />
          {state.studentCount}명
        </span>
        <Button type="button" variant="secondary" onClick={() => setQrOpen(true)}>
          <QrCode />
          QR 공유
        </Button>
        <Button type="button" variant="secondary" aria-label={fullscreen ? "전체화면 종료" : "전체화면"} onClick={() => void toggleFullscreen()}>
          {fullscreen ? <Minimize2 /> : <Maximize2 />}
        </Button>
        <Button type="button" variant="destructive" data-testid="end-class" onClick={() => setConfirmEnd(true)}>
          수업 종료
        </Button>
      </header>
      <div className="relative min-h-0 flex-1 px-3 sm:px-6">
        <StageFrame>
          <SlideView
            slide={slide}
            template={state.deck.template}
            fit="stage"
            index={index}
            total={state.deck.slides.length}
            instructor={state.deck.instructor}
          />
        </StageFrame>
        {overview ? (
          <div className="absolute inset-0 overflow-y-auto bg-[#0A1B3A]/95 p-4">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {state.deck.slides.map((item, itemIndex) => (
                <button
                  key={item.id}
                  type="button"
                  className={cn("overflow-hidden rounded-xl text-left ring-2", itemIndex === index ? "ring-[#0A47C2]" : "ring-transparent")}
                  onClick={() => {
                    goTo(itemIndex);
                    setOverview(false);
                  }}
                >
                  <div className="aspect-video bg-black">
                    <StageFrame>
                      <SlideView
                        slide={item}
                        template={state.deck?.template ?? "training"}
                        fit="stage"
                        index={itemIndex}
                        total={state.deck?.slides.length ?? 1}
                        instructor={state.deck?.instructor ?? ""}
                        interactive={false}
                      />
                    </StageFrame>
                  </div>
                  <span className="block truncate px-2 py-1 text-xs text-white/80">
                    {itemIndex + 1}. {slideTitle(item)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      <footer className="shrink-0 space-y-3 px-3 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button type="button" variant="secondary" disabled={index === 0} onClick={() => goTo(index - 1)}>
            이전
          </Button>
          <span className="min-w-16 text-center text-sm tabular-nums">
            {index + 1} / {total}
          </span>
          <Button type="button" variant="secondary" disabled={index >= total - 1} onClick={() => goTo(index + 1)}>
            다음
          </Button>
          <div className="mx-1 flex rounded-full bg-white/10 p-1" role="group" aria-label="학생 화면 모드">
            <button
              type="button"
              data-testid="mode-follow"
              aria-pressed={state.mode === "follow"}
              className={cn("rounded-full px-3 py-2 text-sm font-bold", state.mode === "follow" ? "bg-white text-[#0A1B3A]" : "text-white/75")}
              onClick={() => void setMode("follow")}
            >
              강사 화면 따라오기
            </button>
            <button
              type="button"
              data-testid="mode-free"
              aria-pressed={state.mode === "free"}
              className={cn("rounded-full px-3 py-2 text-sm font-bold", state.mode === "free" ? "bg-white text-[#0A1B3A]" : "text-white/75")}
              onClick={() => void setMode("free")}
            >
              자유보기
            </button>
          </div>
          <button
            type="button"
            data-testid="free-limit"
            aria-pressed={state.freeLimit !== false}
            className={cn(
              "rounded-full px-3 py-2 text-sm font-bold",
              state.freeLimit !== false ? "bg-[#0A47C2] text-white" : "bg-white/10 text-white/75",
            )}
            onClick={() => void setFreeLimit(state.freeLimit === false)}
          >
            진행한 곳까지만 자유보기
          </button>
          <Button type="button" variant="ghost" className="text-white hover:bg-white/10 hover:text-white" onClick={() => setOverview((value) => !value)}>
            슬라이드 목록
          </Button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {state.deck.slides.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              className={cn(
                "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
                itemIndex === index ? "bg-[#0A47C2] text-white" : "bg-white/10 text-white/80",
              )}
              onClick={() => goTo(itemIndex)}
            >
              {itemIndex + 1}. {slideTitle(item)}
            </button>
          ))}
        </div>
        <p className="text-center text-[11px] text-white/45">← → 이동 · Space 다음 · F 전체화면 · 1–9 바로 이동</p>
      </footer>

      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>학생 화면 공유</DialogTitle>
            <DialogDescription>카메라로 QR을 비추거나, 숫자 4자리를 참여 화면에 입력해요.</DialogDescription>
          </DialogHeader>
          <div className="grid justify-items-center gap-4">
            <div className="rounded-2xl bg-white p-3" data-testid="qr-code">
              {joinUrl ? <QRCodeSVG value={joinUrl} size={196} includeMargin title="수업 참여 QR 코드" /> : <div className="size-[196px]" />}
            </div>
            <p className="text-4xl font-extrabold tracking-[0.3em] tabular-nums text-foreground" data-testid="join-code-large">
              {code}
            </p>
            <p className="break-all text-center text-sm text-foreground" data-testid="join-url">
              {joinUrl || "주소를 준비하고 있어요"}
            </p>
            <Button
              type="button"
              onClick={() => {
                if (!joinUrl) return;
                void navigator.clipboard.writeText(joinUrl).then(
                  () => toast.success("링크를 복사했어요."),
                  () => toast.error("복사하지 못했어요. 주소를 직접 선택해 주세요."),
                );
              }}
            >
              링크 복사
            </Button>
            <p className="text-sm font-semibold" aria-live="polite">
              연결된 학생 {state.studentCount}명
            </p>
            {joinUrlIsLocal ? (
              <p className="text-center text-xs leading-relaxed text-muted-foreground" data-testid="join-url-hint">
                아직 localhost라서 휴대폰에서는 열리지 않아요. 학생 폰은 선생님 컴퓨터와 같은 Wi-Fi에 두고, PC의 IP 주소로 접속해 주세요.
              </p>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={confirmEnd} onOpenChange={setConfirmEnd}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>수업을 종료할까요?</AlertDialogTitle>
            <AlertDialogDescription>학생 화면은 더 이상 슬라이드를 볼 수 없고, 수업이 종료되었다는 안내가 나타납니다.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>계속 수업</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => void endClass()}>
              수업 종료
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function EndedScreen({ title }: { title: string }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-[#F5F8FC] px-6 text-center">
      <div className="max-w-md">
        <p className="text-sm font-semibold text-[#0A47C2]">{title}</p>
        <h1 className="mt-3 text-3xl font-extrabold">수업이 종료되었어요</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">학생 화면도 함께 닫혔어요.</p>
        <Button asChild className="mt-6">
          <Link href="/">강좌 목록</Link>
        </Button>
      </div>
    </div>
  );
}

function toggleFullscreen() {
  if (document.fullscreenElement) return document.exitFullscreen();
  return document.documentElement.requestFullscreen();
}
