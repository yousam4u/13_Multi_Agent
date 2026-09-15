import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata: Metadata = {
  title: { default: "Control Center", template: "%s | YouDefine Control Center" },
  robots: { index: false, follow: false },
};

/**
 * 관리자 셸. 인증·권한 검사(세션 → role → 403)와 /admin/login redirect 복귀는
 * ROADMAP Phase 1에서 proxy.ts + 이 레이아웃에 추가한다. Phase 0에서는 골격만.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border px-6 py-3">
          <span className="text-sm font-semibold">YouDefine Control Center</span>
          <input
            type="search"
            placeholder="Search YouDefine"
            aria-label="통합 검색"
            className="w-64 rounded-md border border-border bg-transparent px-3 py-1.5 text-sm"
            disabled
          />
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
