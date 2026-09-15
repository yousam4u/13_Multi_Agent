import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * HOME. 기획안 §7 구성(Hero → 소개 → 핵심 교육 → AI Solutions → Projects → 사례 → Insights → CTA)은
 * ROADMAP Phase 2에서 채운다. Phase 0은 Hero + CTA 3개만.
 */
export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-24">
      <p className="text-sm font-medium text-brand">{siteConfig.fullName}</p>
      <h1 className="text-4xl font-bold leading-tight md:text-6xl">
        {siteConfig.slogan}
      </h1>
      <p className="max-w-2xl text-lg text-muted">{siteConfig.description}</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/education" className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white">
          교육 알아보기
        </Link>
        <Link href="/solutions" className="rounded-md border border-border px-5 py-2.5 text-sm font-medium">
          AI 솔루션 보기
        </Link>
        <Link href="/projects" className="rounded-md border border-border px-5 py-2.5 text-sm font-medium">
          프로젝트 보기
        </Link>
      </div>
    </section>
  );
}
