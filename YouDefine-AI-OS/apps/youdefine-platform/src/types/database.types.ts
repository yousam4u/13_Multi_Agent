/**
 * Supabase 생성 타입 자리.
 * Phase 1에서 마이그레이션 적용 후 아래 명령으로 덮어쓴다:
 *   npx supabase gen types typescript --project-id arhykgctsixmgtvntlrj --schema public > src/types/database.types.ts
 * 정본 스키마: DATABASE.md
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

/** 공통 상태값 (DATABASE.md §4) */
export type Visibility = "private" | "public" | "unlisted";
export type LectureStatus = "draft" | "scheduled" | "in_progress" | "completed" | "cancelled";
export type PaymentStatus = "pending" | "invoiced" | "paid" | "cancelled";
export type InquiryStatus = "new" | "reviewed" | "consulting" | "active" | "completed" | "on_hold";
export type InquiryType = "lecture" | "project" | "collaboration" | "general";
export type WikiStatus = "draft" | "review" | "official" | "archived";
export type ProfileRole = "admin" | "super_admin";
