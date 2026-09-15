# YouDefine Platform Roadmap

> **Phase 번호의 유일한 정본** (DECISIONS D-01). 다른 문서의 Phase 표기는 이 문서를 따른다.
> Phase 0~3 = MVP (PRD §8 완료 기준).

## Phase 0 — Project Bootstrap ✅ 완료 (2026-09-04)
목표: 개발 가능한 기본 프로젝트 확립

결과: Next.js 16 App Router + TS strict + Tailwind 4 + Supabase 클라이언트 자리, `(public)` 7개 섹션 + `admin/(shell)` 사이드바 + `admin/(auth)/login` 골격, `npm run check` 통과. 상세는 README.md

- 프로젝트 루트 확인 (`apps/youdefine-platform`)
- Next.js (App Router) + TypeScript strict
- Tailwind
- 기본 lint/typecheck
- env 구조
- Git 연결
- README
- docs 연결

완료 기준:
- 로컬 개발 서버 실행
- production build 성공

## Phase 1 — Foundation
목표: 인증과 관리자 골격 구축

- Supabase 연결 (기존 `AfterSchool-Pro` 프로젝트 재사용, DECISIONS D-14)
- Supabase Auth
- /admin/login
- 보호 라우트
- redirect 복귀
- Admin Dashboard
- Sidebar
- RLS 기초
- profiles

완료 기준:
- 비로그인 사용자가 /admin/* 접근 불가
- 관리자 로그인 후 Dashboard 진입 가능

## Phase 2 — Public Brand Website
- Home
- About
- Education
- Solutions
- Projects
- Insights
- Contact — 메일·카카오톡·텔레그램 3개 채널 바로가기 버튼(D-19, DB 불필요·정적 페이지)
- 반응형 Navigation
- 기본 SEO metadata

완료 기준:
- 모든 핵심 GNB 페이지 접근 가능
- 모바일/데스크톱 기본 UI 정상

## Phase 3 — Core Admin
- qualifications CRUD
- institutions CRUD
- lectures CRUD
- lecture detail tabs
- activities CRUD (활동·경력, D-05)
- visibility
- public profile/career 연동

완료 기준:
- 관리자에서 등록한 공개 자격/강의 실적이 Public 페이지에 반영

## Phase 4 — Education Operations
- 일정
- 수강생
- 출석
- 자료
- 계획서
- 평가
- 설문
- 후기
- 증빙
- 보고서

외부 앱 연결 (URL 런처, D-03·D-04):
- /admin/afterschool → AfterSchool Engine (외부 URL + 상태 카드)
- /admin/yourecall → YouRecall (외부 URL + 상태 카드)

완료 기준:
- Control Center에서 두 외부 앱 진입 가능 (env의 URL로 새 탭)
- 강의 1건의 운영 라이프사이클 관리 가능

## Phase 5 — Content & GEO
- CMS
- Blog
- Guides
- Tutorials
- Prompt Library
- Templates
- Author/Date/Updated
- FAQ
- Sources
- Related Entities

완료 기준:
- 관리자에서 콘텐츠 작성 후 공개 가능

## Phase 6 — SNS Automation
- Master Content
- 채널별 변환
- Preview
- Approval
- Schedule
- Publish Log

초기 정책:
AI 생성 → 관리자 승인 → 발행

## Phase 7 — AI Layer
- Agent Manager
- Agent runs/logs
- AKM-You
- LLM Wiki
- Wiki status/version
- Knowledge Search
- Knowledge Scope

완료 기준:
- Agent별 참조 지식 범위 설정 가능
- Official Wiki 우선 사용 구조 구현

## Phase 8 — Integration & Digital HQ
- 공통 Auth 전략 검토
- SSO
- API 통합
- Command Palette
- 통합 검색
- 외부 앱 상태 카드
- 운영 알림

최종 목표:
YouDefine Digital HQ
