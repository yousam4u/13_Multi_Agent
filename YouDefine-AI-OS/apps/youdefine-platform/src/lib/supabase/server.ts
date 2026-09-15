import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { publicEnv } from "@/lib/env";
import type { Database } from "@/types/database.types";

/**
 * 서버 컴포넌트 / Route Handler / Server Action용 Supabase 클라이언트.
 * 세션은 쿠키로 유지된다 (Phase 1 인증에서 사용).
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    publicEnv.supabaseUrl,
    publicEnv.supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // 서버 컴포넌트에서 호출되면 set이 불가능하다. proxy.ts가 세션을 갱신하므로 무시.
          }
        },
      },
    },
  );
}
