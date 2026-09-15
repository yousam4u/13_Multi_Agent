import Link from "next/link";
import { publicNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

/** 공개 GNB. 반응형 드롭다운·모바일 메뉴는 Phase 2에서 확장. */
export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav aria-label="주 메뉴" className="hidden gap-6 text-sm md:flex">
          {publicNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/admin"
          className="rounded-md border border-border px-3 py-1.5 text-xs text-muted hover:text-foreground"
        >
          Control Center
        </Link>
      </div>
    </header>
  );
}
