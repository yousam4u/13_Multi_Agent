"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Wordmark } from "@/components/wordmark";
import { Button } from "@/components/ui/button";

export function JoinForm() {
  const router = useRouter();
  const [digits, setDigits] = useState(["", "", "", ""]);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  function update(index: number, value: string) {
    const char = value.replace(/\D/g, "").slice(-1);
    const next = digits.slice();
    next[index] = char;
    setDigits(next);
    if (char && refs.current[index + 1]) refs.current[index + 1]?.focus();
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const code = digits.join("");
    if (code.length !== 4) return;
    router.push(`/live/${code}`);
  }

  return (
    <main id="main" className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-6 py-10">
      <Wordmark />
      <h1 className="mt-10 text-3xl font-extrabold">수업 참여</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">선생님이 보여 준 숫자 4자리를 입력해요. 로그인은 필요 없어요.</p>
      <form className="mt-8" onSubmit={onSubmit}>
        <div className="flex justify-between gap-2">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(node) => {
                refs.current[index] = node;
              }}
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              aria-label={`참여 코드 ${index + 1}번째 숫자`}
              className="h-16 w-full rounded-2xl border border-border bg-white text-center text-3xl font-bold tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-[#0A47C2]"
              value={digit}
              onChange={(event) => update(index, event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !digits[index] && index > 0) refs.current[index - 1]?.focus();
              }}
              onPaste={(event) => {
                const text = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
                if (!text) return;
                event.preventDefault();
                const next = [0, 1, 2, 3].map((item) => text[item] ?? "");
                setDigits(next);
                refs.current[Math.min(text.length, 3)]?.focus();
              }}
            />
          ))}
        </div>
        <Button type="submit" className="mt-6 w-full bg-[#0A47C2] text-white hover:bg-[#0B3FAE]" disabled={digits.some((digit) => !digit)}>
          들어가기
        </Button>
      </form>
      <p className="mt-8 text-sm text-muted-foreground">
        QR이 있다면 카메라로 비추면 이 화면을 건너뛰어요.{" "}
        <Link href="/login" className="font-semibold text-[#0A47C2]">
          강사 선생님이신가요?
        </Link>
      </p>
    </main>
  );
}
