/**
 * 환경변수 단일 접근점. 정본: ARCHITECTURE.md §7.
 * - NEXT_PUBLIC_* : 브라우저 노출 가능
 * - 나머지        : 서버 전용 (클라이언트 컴포넌트에서 import 금지)
 *
 * 빌드 시점에는 값이 없어도 실패하지 않도록 지연 검증한다.
 * (Vercel Preview 등에서 env 누락을 런타임 에러로 빨리 드러내기 위함)
 */

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`[env] ${name} 환경변수가 설정되지 않았습니다. .env.example 참고`);
  return v;
}

function optional(name: string, fallback: string): string {
  return process.env[name] || fallback;
}

export const publicEnv = {
  get siteUrl() {
    return optional("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
  },
  get supabaseUrl() {
    return required("NEXT_PUBLIC_SUPABASE_URL");
  },
  get supabaseAnonKey() {
    return required("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  },
};

/** 서버 전용 */
export const serverEnv = {
  get supabaseServiceRoleKey() {
    return required("SUPABASE_SERVICE_ROLE_KEY");
  },
  /** 외부 앱 런처 URL (D-03·D-04). 코드에 로컬 경로 하드코딩 금지 */
  get afterschoolAppUrl() {
    return optional("AFTERSCHOOL_APP_URL", "http://localhost:3001");
  },
  get yourecallAppUrl() {
    return optional("YOURECALL_APP_URL", "http://localhost:3002");
  },
};
