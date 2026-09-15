# YouDefine Platform

YouDefine의 공개 홈페이지 + 관리자 Control Center + AI OS 게이트웨이.
**AI is what YOU define.**

## 문서 (기획 정본)
코드보다 먼저 [`DOCS_INDEX.md`](./DOCS_INDEX.md)를 읽으세요. 우선순위:
`DECISIONS` > `ROADMAP` > `PRD` > `ARCHITECTURE` > `DATABASE` > `APPS_REGISTRY`

## 기술 스택
Next.js 16 (App Router) · TypeScript strict · Tailwind CSS 4 · Supabase (Postgres/Auth/Storage/RLS) · Vercel

## 시작하기
```bash
npm install
cp .env.example .env.local   # Supabase 키 채우기 (AfterSchool-Pro 프로젝트, D-14)
npm run dev                  # http://localhost:3000
```

| 스크립트 | 역할 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` | production 빌드 (Phase 0 완료 기준) |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run check` | lint + typecheck + build 한 번에 |

## 폴더 구조
```text
src/
├─ app/
│  ├─ (public)/          공개 사이트 — GNB 7개 섹션
│  └─ admin/
│     ├─ (auth)/login/   로그인 (사이드바 없음)
│     └─ (shell)/        Control Center 셸 — Sidebar + 상단 검색
├─ components/ public · admin · ui
├─ config/     site.ts(브랜드) · navigation.ts(GNB·Sidebar·EDUCATION 슬러그 — URL의 단일 출처)
├─ lib/        env.ts(환경변수) · supabase/(client·server)
├─ services/   도메인별 데이터 접근 (Phase 3~)
└─ types/      database.types.ts (Supabase 생성 타입)
```

URL을 추가·변경할 때: `ARCHITECTURE.md §5-1` → `src/config/navigation.ts` → 페이지 순서로.

## Phase 진행 상태
- [x] Phase 0 — Bootstrap (2026-09-04)
- [ ] Phase 1 — Foundation: Supabase Auth, `proxy.ts` 보호 라우트, redirect 복귀, profiles
- [ ] Phase 2 — Public Brand Website
- [ ] Phase 3 — Core Admin (qualifications · institutions · lectures · activities · inquiries)
- 이후는 `ROADMAP.md`

## 주의
- 이 프로젝트 경로는 Google Drive(G:) 안입니다. `node_modules`(수백 MB, 수만 파일)가 Drive와 동기화되면 느려집니다. → DECISIONS `O-04` 참고.
- `.env*`는 커밋하지 않습니다. 민감정보는 코드에 넣지 않습니다.
