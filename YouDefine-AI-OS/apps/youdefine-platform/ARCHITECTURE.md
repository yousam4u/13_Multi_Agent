# YouDefine Platform Architecture

> 정본 문서. URL·라우트의 최종 기준. 충돌 해결 이력은 DECISIONS.md 참조.

## 1. 아키텍처 원칙
핵심 원칙은 '물리적으로 분리하고 논리적으로 통합한다'이다.

## 2. 프로젝트 위치

### YouDefine Platform
`G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\youdefine-platform`

역할:
- Public Website
- Admin Control Center
- 통합 진입점

### AfterSchool Engine
`E:\Workspace\Projects\afterschool-engine`

역할:
- 방과후 운영 전용 독립 앱

### YouRecall
`E:\Workspace\Projects\YouRecall`

역할:
- 복습/학습 관리 독립 앱

## 3. 논리 구조

```text
Public Website
      |
YouDefine Control Center
      |
      +-- Lecture Manager
      +-- Qualifications
      +-- Content CMS
      +-- SNS Automation
      +-- Agent Manager
      +-- AKM-You / LLM Wiki
      +-- Activities (활동·경력)
      +-- AfterSchool Engine -> External App (런처)
      +-- YouRecall          -> External App (런처)
```

## 4. 기술 스택 (확정)
- Next.js 16 (App Router) + TypeScript strict — 보호 라우트는 `src/proxy.ts` (구 middleware, D-16)
- Tailwind CSS
- Supabase: PostgreSQL / Auth / Storage / RLS
  - 프로젝트: 기존 `AfterSchool-Pro` (ref `arhykgctsixmgtvntlrj`, ap-northeast-1) 재사용 — DECISIONS D-14
- GitHub (코드 정본)
- Vercel (배포) — 도메인은 미정, `NEXT_PUBLIC_SITE_URL`로 관리 (D-13)
- 구현: AI 코딩 에이전트(Claude Code / Codex 등) + 사람 검토 (D-12)

역할 분리: 기획·정책 → 이 폴더의 정본 문서 / 구현·테스트 → 코딩 에이전트 / 정본·이력 → GitHub / DB·Auth → Supabase / 배포 → Vercel

## 5. 애플리케이션 구조

```text
src/
├─ app/
│  ├─ (public)/
│  │  ├─ about/
│  │  ├─ education/
│  │  ├─ solutions/
│  │  ├─ projects/
│  │  ├─ insights/
│  │  └─ contact/
│  ├─ admin/
│  │  ├─ login/            (인증 불필요, 유일한 예외)
│  │  ├─ page.tsx          (= dashboard)
│  │  ├─ dashboard/
│  │  ├─ lectures/
│  │  ├─ afterschool/      (외부 앱 런처, D-03)
│  │  ├─ yourecall/        (외부 앱 런처, D-04)
│  │  ├─ qualifications/
│  │  ├─ career/           (activities, D-05)
│  │  ├─ content/
│  │  ├─ social/
│  │  ├─ agents/
│  │  ├─ knowledge/
│  │  ├─ inquiries/
│  │  ├─ finance/
│  │  └─ settings/
│  └─ api/                 (route handlers: contact 폼 접수 등)
├─ components/
│  ├─ public/  ├─ admin/  └─ ui/
├─ lib/        (supabase client(server/browser), auth helpers, env)
├─ services/   (도메인별 데이터 접근: lectures, qualifications …)
└─ types/      (database.types.ts = Supabase 생성 타입)
```

## 5-1. URL 맵 (정본)

### Public
```text
/
/about            /about/youdefine  /about/youssaem  /about/story  /about/vision  /about/career
/education        /education/{generative-ai|ai-convergence|canva|notion|vibe-coding|drone|training|institution}
/solutions        /solutions/{automation|instructor|agent|notion-system|content-automation|workflow|custom-ai}
/projects         /projects/{youdefine-ai-os|afterschool-engine|yourecall|ai-education-lab|publishing|experiments}
/insights         /insights/{blog|trends|tutorials|guides|prompts|templates|youtube}   상세: /insights/{type}/[slug]
/contact          메일·카카오톡·텔레그램 3개 채널 바로가기 버튼만 (양식 없음, D-19) — 하위 라우트 없음
```
- `/education/*` 슬러그 8종 = `lectures.category` 값 (D-08)
- `/projects/afterschool-engine`, `/projects/yourecall`은 소개 페이지. 실제 앱은 외부

### Admin (모두 인증 필수, `/admin/login` 제외)
```text
/admin  (= /admin/dashboard)
/admin/lectures            /new  /calendar  /institutions  /students(→lecture_attendees, D-10)  /attendance
                           /materials  /evaluations  /surveys  /reviews  /records  /reports  /[lecture_id]
/admin/afterschool         런처 1페이지 (하위 라우트 없음)
/admin/yourecall           런처 1페이지
/admin/qualifications      /new  /[id]
/admin/career              /new  /[id]
/admin/content             /posts /pages /guides /tutorials /prompts /templates /media /categories /tags
/admin/social              /dashboard /create /calendar /queue /accounts /templates /history
/admin/agents              /[agent_id] /workflows /runs /logs /tools /models
/admin/knowledge           /wiki /wiki/[slug] /search /documents /entities /prompts /projects
/admin/finance
/admin/settings            /profile /users /security /integrations /api /notifications
```

강의 상세 탭: 기본정보 / 일정 / 기관 / 수강생 / 출석 / 자료 / 과제 / 평가 / 설문 / 후기 / 정산 / 증빙 / 공개설정

## 6. 인증 흐름

```text
/admin/*
   |
Session Check
   |
+-- No  -> /admin/login?redirect=<original>
|
+-- Yes -> Role Check
             |
             +-- admin -> Allow
             +-- else  -> 403
```

PUBLIC 메뉴의 "Control Center" 항목은 로그인 여부와 무관하게 항상 노출한다(D-18). 로그아웃 상태에서 클릭하면 위 흐름을 그대로 타고 `/admin/login?redirect=/admin`으로 이동한다 — 메뉴 노출과 인증은 별도 분기 없이 이 흐름 하나로 처리한다.

## 7. 외부 앱 연결 (D-03·D-04)
코드에 로컬 경로를 하드코딩하지 않는다. Control Center는 앱당 런처 페이지 1개만 가진다(외부 URL 새 탭 + 상태 카드).

도메인 확정(D-17, 2026-09-16): `youdefine.kr` 구매 완료. 서브도메인 — AfterSchool Engine = `school.youdefine.kr`, YouRecall = `yourecall.youdefine.kr`.

로컬 개발 환경변수:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=          # 서버 전용
AFTERSCHOOL_APP_URL=http://localhost:3001
YOURECALL_APP_URL=http://localhost:3002
```

운영 환경변수(도메인 확정 반영, D-17):
```env
NEXT_PUBLIC_SITE_URL=https://youdefine.kr
AFTERSCHOOL_APP_URL=https://school.youdefine.kr
YOURECALL_APP_URL=https://yourecall.youdefine.kr
```

**주의**: 서브도메인은 이름만 확정된 상태다 — 두 앱이 실제로 그 주소에 배포·DNS 연결되기 전까지는 로컬 URL을 계속 쓴다(O-02, ROADMAP Phase 4에서 전환). 공통 Auth/SSO/API는 ROADMAP Phase 8.
같은 Supabase 프로젝트(`auth.users`)를 쓰므로 SSO 전환 비용이 낮다.

문의하기 채널 링크(D-19, DB 불필요 — 정적 값):
```env
NEXT_PUBLIC_CONTACT_EMAIL=
NEXT_PUBLIC_CONTACT_KAKAO_URL=
NEXT_PUBLIC_CONTACT_TELEGRAM_URL=
```

## 8. 데이터 통합 원칙
모든 DB를 하나로 강제 통합하지 않는다.

공통 후보:
- profiles
- institutions
- lectures
- projects
- content

도메인 특화 데이터:
- 방과후 학생/학부모/수업 데이터 → AfterSchool Engine
- 복습 기록/메모/학습 데이터 → YouRecall

## 9. SSOT 원칙
- 코드 정본: GitHub
- 플랫폼 기획/구조 문서: 이 폴더(`apps/youdefine-platform/*.md`, DOCS_INDEX.md 순서) — D-11
- LLM 운영 지식 정본: LLM Wiki
- 강의 실적: `lectures` (About/Career, Education 사례, Portfolio, 강사소개서, 연간 실적보고서가 모두 여기서 파생)
- 자격사항: `qualifications`
- 강의 외 경력: `activities`

## 10. 공개/비공개
주요 엔티티에 visibility 필드 적용:
- public
- private
- unlisted
