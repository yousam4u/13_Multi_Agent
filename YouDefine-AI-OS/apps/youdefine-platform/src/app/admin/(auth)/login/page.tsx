import type { Metadata } from "next";

export const metadata: Metadata = { title: "관리자 로그인" };

/**
 * /admin/login — Supabase Auth 로그인 폼은 ROADMAP Phase 1.
 * ?redirect=<원래 URL> 복귀 규칙(ARCHITECTURE §6)도 그때 구현.
 */
export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-sm py-24">
      <h1 className="text-2xl font-bold">관리자 로그인</h1>
      <p className="mt-2 text-sm text-muted">Phase 1에서 Supabase Auth 로그인 폼이 들어갑니다.</p>
    </div>
  );
}
