"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Wordmark } from "@/components/wordmark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api-client";

export function LoginForm({ demoId, demoPassword }: { demoId?: string; demoPassword?: string }) {
  const [id, setId] = useState(demoId ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      await api("/api/auth/login", { method: "POST", body: JSON.stringify({ id, password }) });
      const next = new URLSearchParams(window.location.search).get("next");
      const destination = next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
      router.push(destination);
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "로그인하지 못했어요.");
      setPending(false);
    }
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden overflow-hidden bg-[#123f4a] text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 20% 20%, #7dd3fc, transparent 40%), radial-gradient(circle at 80% 70%, #fb7185, transparent 35%)" }} />
        <div className="relative">
          <p className="text-sm font-semibold text-white/70">카드뉴스 강의실</p>
          <h1 className="mt-4 max-w-md text-5xl font-extrabold leading-tight text-balance">한 장의 슬라이드, 같은 순간의 교실</h1>
        </div>
        <p className="relative max-w-sm text-sm leading-relaxed text-white/75">
          드론, 코딩, 메타버스, 교사연수. 템플릿을 고르고 수업을 열면 학생 화면이 QR로 따라옵니다.
        </p>
      </section>
      <main id="main" className="flex flex-col justify-center px-6 py-10 sm:px-12">
        <Wordmark />
        <h2 className="mt-10 text-3xl font-extrabold">강사 로그인</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">You쌤 유희진, 오늘 수업 준비되셨나요? 강좌 목록과 편집, 수업 진행은 로그인 뒤 열려요.</p>
        <form className="mt-8 grid max-w-sm gap-4" onSubmit={(event) => void onSubmit(event)}>
          <label className="grid gap-1.5 text-sm font-medium">
            강사 아이디
            <Input autoComplete="username" value={id} onChange={(event) => setId(event.target.value)} required />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            비밀번호
            <Input autoComplete="current-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </label>
          {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}
          <Button type="submit" disabled={pending} className="bg-[#1f4d45] text-white hover:bg-[#163832]">
            {pending ? "들어가는 중" : "강의실 들어가기"}
          </Button>
        </form>
        {demoId && demoPassword ? (
          <div className="mt-6 max-w-sm rounded-2xl bg-white p-4 text-sm ring-1 ring-border">
            <p className="font-bold">데모 계정</p>
            <p className="mt-2 text-muted-foreground">아이디 <span className="font-semibold text-foreground">{demoId}</span></p>
            <p className="text-muted-foreground">비밀번호 <span className="font-semibold text-foreground">{demoPassword}</span></p>
            <button type="button" className="mt-3 text-sm font-semibold text-[#1f4d45]" onClick={() => { setId(demoId); setPassword(demoPassword); }}>
              데모 계정 채우기
            </button>
          </div>
        ) : null}
      </main>
    </div>
  );
}
