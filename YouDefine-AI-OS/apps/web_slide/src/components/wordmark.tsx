import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** YouDefine 심볼 + "You쌤융합교육원 by YouDefine". 어두운 배경에서는 tone="light"(화이트 반전 심볼). */
export function Wordmark({ tone = "ink", href = "/" }: { tone?: "ink" | "light"; href?: string }) {
  const light = tone === "light";
  return (
    <Link href={href} className="flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <Image
        src={light ? "/brand/youdefine-symbol-white.png" : "/brand/youdefine-symbol.png"}
        alt="YouDefine"
        width={36}
        height={36}
        priority
        className="size-9 shrink-0 object-contain"
      />
      <span className="flex flex-col leading-tight">
        <span className={cn("text-base font-extrabold tracking-tight", light ? "text-white" : "text-[#0A1B3A]")}>
          You<span className={light ? "text-[#7FB2FF]" : "text-[#1463FF]"}>쌤</span>융합교육원
        </span>
        <span className={cn("text-[11px] font-semibold tracking-wide", light ? "text-white/75" : "text-[#0A1B3A]/70")}>
          by YouDefine
        </span>
      </span>
    </Link>
  );
}
