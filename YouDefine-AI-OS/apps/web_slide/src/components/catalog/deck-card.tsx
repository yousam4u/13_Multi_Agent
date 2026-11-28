"use client";

import { Ellipsis, Pencil, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Graphic } from "@/components/slides/graphics";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { api, startClass } from "@/lib/api-client";
import { formatDate } from "@/lib/deck-ops";
import { themeOf } from "@/lib/themes";
import type { Deck } from "@/lib/types";

export function DeckCard({
  deck,
  liveCode,
  onChanged,
}: {
  deck: Deck;
  liveCode: string | null;
  onChanged: () => void;
}) {
  const router = useRouter();
  const theme = themeOf(deck.template);
  const [pending, setPending] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function begin() {
    setPending(true);
    try {
      const result = await startClass(deck.id);
      if (result.resumed) toast.message("진행 중인 수업으로 돌아가요. 참여 코드는 그대로예요.");
      router.push(`/present/${result.code}?share=1`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "수업을 시작하지 못했어요.");
      setPending(false);
    }
  }

  async function duplicate() {
    try {
      await api(`/api/decks/${deck.id}/duplicate`, { method: "POST" });
      toast.success("강좌를 복제했어요.");
      onChanged();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "복제하지 못했어요.");
    }
  }

  async function remove() {
    try {
      await api(`/api/decks/${deck.id}`, { method: "DELETE" });
      toast.success("강좌를 삭제했어요.");
      onChanged();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "삭제하지 못했어요.");
    }
  }

  return (
    <article data-testid="deck-card" className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-[0_18px_40px_-28px_rgba(48,32,20,0.7)]">
      <div className="absolute inset-0" style={{ background: theme.poster }} />
      <Graphic id={theme.id === "drone" ? "quadcopter" : theme.id === "coding" ? "blocks" : theme.id === "metaverse" ? "avatar" : "blueprint"} className="absolute -right-2 top-6 size-40 opacity-80" />
      <div className="relative flex h-full flex-col p-5 pb-20" style={{ color: theme.posterInk }}>
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: theme.badgeBg, color: theme.badgeFg }}>
            {theme.category}
          </span>
          {liveCode ? (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-[#9f1239]">수업 중</span>
          ) : null}
        </div>
        <div className="mt-auto">
          <h2 className="text-balance text-[1.65rem] font-extrabold leading-[1.25]">{deck.title}</h2>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed" style={{ color: theme.posterMuted }}>
            {deck.summary}
          </p>
          <p className="mt-4 text-xs font-semibold" style={{ color: theme.posterMuted }}>
            {deck.slides.length}장 · {formatDate(deck.updatedAt)}
          </p>
        </div>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex items-center gap-1.5">
        <Button
          type="button"
          data-testid="start-class"
          className="h-9 flex-1 bg-[#e25b45] text-white hover:bg-[#c2412d]"
          disabled={pending}
          onClick={() => void begin()}
        >
          <Play className="size-3.5 fill-current" />
          수업 시작
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="h-9 bg-white/95 text-stone-900 hover:bg-white"
          onClick={() => router.push(`/editor/${deck.id}`)}
        >
          <Pencil className="size-3.5" />
          편집
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="secondary" size="icon" className="size-9 bg-white/95 text-stone-900 hover:bg-white" aria-label="복제 또는 삭제">
              <Ellipsis />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => void duplicate()}>복제</DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={() => setConfirmDelete(true)}>
              삭제
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>이 강좌를 삭제할까요?</AlertDialogTitle>
            <AlertDialogDescription>
              {deck.title} 강좌가 목록에서 사라져요. 진행 중인 수업이 있으면 함께 종료됩니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>취소</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => void remove()}>
              삭제
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  );
}
