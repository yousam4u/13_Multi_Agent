@AGENTS.md

# youdefine-platform 작업 규칙
- 작업 전 `DOCS_INDEX.md` → `DECISIONS.md` → `ROADMAP.md` 순으로 읽는다. Phase 번호는 ROADMAP만 정본.
- URL은 `ARCHITECTURE.md §5-1`이 정본. 바꾸면 `src/config/navigation.ts`도 같이 바꾼다.
- DB 스키마는 `DATABASE.md`가 정본. 마이그레이션은 `supabase/migrations/`에 SQL로 남긴다.
- AfterSchool Engine·YouRecall은 외부 앱. `/admin/afterschool`, `/admin/yourecall`은 런처 1페이지만 (D-03·D-04).
- 새 결정은 `DECISIONS.md`에 D-번호로 추가하고 정본 문서를 같은 커밋에서 갱신한다.
- 완료 확인은 `npm run check` (lint + typecheck + build).
