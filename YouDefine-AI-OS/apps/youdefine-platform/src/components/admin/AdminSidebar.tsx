import Link from "next/link";
import { adminSidebar } from "@/config/navigation";

export function AdminSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-border p-4 md:block">
      <Link href="/admin" className="block px-2 text-base font-bold">
        YouDefine
      </Link>
      <nav aria-label="관리자 메뉴" className="mt-6 space-y-6">
        {adminSidebar.map((section) => (
          <div key={section.title}>
            <p className="px-2 text-[11px] font-semibold tracking-wider text-muted">
              {section.title}
            </p>
            <ul className="mt-2 space-y-0.5">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-md px-2 py-1.5 text-sm hover:bg-border/60"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="ml-4 border-l border-border pl-2">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-md px-2 py-1 text-xs text-muted hover:text-foreground">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
