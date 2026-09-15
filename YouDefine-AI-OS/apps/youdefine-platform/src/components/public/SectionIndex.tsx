import Link from "next/link";
import type { NavItem } from "@/config/navigation";

/** Phase 2 전까지 각 섹션 페이지가 쓰는 하위 메뉴 목록 (placeholder) */
export function SectionIndex({ title, items, intro }: { title: string; items: NavItem[]; intro?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">{title}</h1>
      {intro && <p className="mt-2 text-muted">{intro}</p>}
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-lg border border-border p-4 hover:border-brand"
            >
              <span className="font-medium">{item.label}</span>
              <span className="mt-1 block text-xs text-muted">{item.href}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
