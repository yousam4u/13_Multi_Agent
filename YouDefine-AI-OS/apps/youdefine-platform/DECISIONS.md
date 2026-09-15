# YouDefine Platform — 정합성 결정 로그 (DECISIONS)

> 문서 7개를 교차 검토해 발견한 충돌과, 그에 대한 결정을 기록한다.
> 결정이 바뀌면 이 문서에 새 항목을 추가하고, 정본 문서(DOCS_INDEX 참조)를 같이 갱신한다.
> 최초 작성: 2026-09-04

| ID | 주제 | 충돌 내용 | 결정 | 반영 문서 |
|----|------|-----------|------|-----------|
| D-01 | Phase 번호 체계 | ROADMAP(0~8) / 최종 기획안 §43(1~7) / URL 설계 §41(1~5)이 서로 다름 | **ROADMAP.md의 Phase 0~8이 유일한 정본.** 다른 문서의 Phase 표기는 참고용으로만 취급 | ROADMAP, PRD, 기획안·URL 헤더 |
| D-02 | Phase 1 완료 기준 | PRD §8은 Phase 1에 자격·기관·강의 CRUD까지 포함, ROADMAP은 CRUD를 Phase 3으로 분리 | PRD §8을 **"MVP 완료 기준 (Phase 0~3)"**으로 재정의. Phase 1은 인증·보호 라우트·Dashboard까지 | PRD |
| D-03 | AfterSchool Engine 연결 방식 | ARCHITECTURE·APPS_REGISTRY·기획안 = 외부 앱(URL 연결). URL 설계 §16은 `/admin/afterschool/*` 11개 하위 라우트를 내부 모듈처럼 정의 | **외부 앱 유지.** `/admin/afterschool`은 런처 페이지 1개(외부 링크 + 상태 카드)만 둔다. 하위 11개 라우트는 폐기. 데이터 공유는 Phase 8 SSO/API에서 검토 | ARCHITECTURE, APPS_REGISTRY |
| D-04 | YouRecall 누락 | URL 설계 §34 사이드바에 YouRecall 없음. 공개 URL이 `/projects/study-app`으로 다른 문서(`yourecall`)와 불일치 | 사이드바 EDUCATION에 YouRecall 포함. 관리자 `/admin/yourecall`(런처), 공개 `/projects/yourecall` | ARCHITECTURE, PRD |
| D-05 | 활동·경력 관리 | 사이드바 PROFILE에 "활동·경력"이 있으나 URL·테이블 정의 없음 | `/admin/career` 신설, 테이블 **`activities`** 추가(협회 직책·수상·기자 활동 등 강의 외 경력). 강의 실적은 계속 `lectures`에서 SSOT | ARCHITECTURE, DATABASE, ROADMAP(Phase 3) |
| D-06 | Contact 구조 | PRD는 4종(강의/프로젝트/협업/일반), URL 설계는 하위 3개만 | `/contact` = 일반 문의 폼, `/contact/lecture`·`/project`·`/collaboration` 3개 하위. `inquiries.inquiry_type` = lecture / project / collaboration / general | DATABASE, PRD |
| D-07 | Dashboard 카드·빠른 실행 | 기획안 §20, URL 설계 §12·§35·§36이 조금씩 다름 | 카드 8개: 이번 달 강의 / 예정 강의 / 이번 주 방과후 수업 / 신규 문의 / SNS 예약 / Agent 실행 / Wiki 문서 / 최근 콘텐츠. 빠른 실행 8개: +강의 등록 / +자격사항 등록 / +콘텐츠 작성 / +SNS 작성 / +Wiki 작성 / +Agent 실행 / AfterSchool Engine 열기 / YouRecall 열기 | PRD |
| D-08 | 강의 카테고리 SSOT | `lectures.category`가 자유 텍스트, 공개 EDUCATION 메뉴 8종과 연결 근거 없음 | `lectures.category`를 EDUCATION 슬러그 8종으로 고정(generative-ai, ai-convergence, canva, notion, vibe-coding, drone, training, institution). 각 교육 페이지의 "교육 사례" 섹션이 이 값으로 자동 연결 | DATABASE, PRD |
| D-09 | 기관 유형 | 기획안·URL 설계에 9종 나열, DATABASE에는 enum 없음 | `institutions.institution_type` 권장값 9종을 DATABASE에 명시 | DATABASE |
| D-10 | 수강생 URL vs 테이블명 | URL `/admin/lectures/students` ↔ 테이블 `lecture_attendees` | URL은 그대로, 매핑을 문서에 명시 (students 라우트 → lecture_attendees) | ARCHITECTURE |
| D-11 | APPS_REGISTRY 위치 | 기획안 §42·ARCHITECTURE §9는 `YouDefine-AI-OS/docs/`가 정본 위치라 하나, 실제 파일은 `apps/youdefine-platform/`에 있음 | **당분간 현재 위치를 정본으로 인정**(플랫폼 프로젝트 문서로 취급). OS 루트 `docs/`로 옮길 때는 이 항목을 갱신 | ARCHITECTURE, APPS_REGISTRY |
| D-12 | 개발 도구 표기 | 기획안 §40·§41이 구현 도구를 "Codex"로 고정 | "AI 코딩 에이전트(Claude Code / Codex 등)"로 일반화. 역할 분리 원칙(기획 ↔ 구현 ↔ 정본 ↔ 배포)은 유지 | ARCHITECTURE |
| D-13 | 도메인·배포 | URL 설계 §2 `youdefine.kr` 예시, 현재 실제 사이트는 `youdefine.netlify.app`, 기획은 Vercel | Next.js 기준 **Vercel** 유지. 도메인은 미정(Open) — 결정 시 `.env`의 `NEXT_PUBLIC_SITE_URL`만 바꾸면 되도록 설계 | ARCHITECTURE |
| D-14 | Supabase 프로젝트 | 신규 vs 기존 | **기존 `AfterSchool-Pro`(arhykgctsixmgtvntlrj, ACTIVE) 재사용.** 이유: ① 계정에 활성 프로젝트가 이미 2개(무료 플랜 한도)라 신규 생성 시 하나를 일시정지해야 함 ② 같은 `auth.users`를 쓰면 Phase 8 "공통 Auth/SSO"가 자동 해결 ③ 대시보드 1개로 관리. 테이블명 충돌 없음(기존: schools, students, attendance, class_sessions… / 신규: profiles, institutions, lectures…). 도메인 분리는 RLS + 테이블 prefix 없이 이름으로 구분. 나중에 분리가 필요하면 `pg_dump`로 플랫폼 테이블만 이관 | DATABASE, ARCHITECTURE |
| D-15 | 문서 정본 체계 | 5개 분할 문서와 2개 v1.0 종합 문서가 같은 내용을 중복 서술 | 5개 분할 문서 = **정본(SSOT)**. v1.0 문서 2개는 **참고 아카이브**(수정 안 함, 상단에 안내 헤더만 추가). 이후 변경은 5개 문서에만 반영 | DOCS_INDEX, v1.0 헤더 |
| D-16 | Next.js 16 규칙 | create-next-app이 Next 16을 설치 (middleware → `proxy.ts`로 개명, `params`는 Promise). 학습 데이터와 다르므로 구현 전 `node_modules/next/dist/docs/` 참조 (AGENTS.md 규칙) | Phase 1 보호 라우트는 `src/proxy.ts`로 구현 | ARCHITECTURE |

## 열린 결정 (Open)

| ID | 주제 | 필요한 결정 | 기한 |
|----|------|-------------|------|
| O-01 | 서비스 도메인 | `youdefine.kr` 구매 여부 또는 다른 도메인 | Phase 2 배포 전 |
| O-02 | AfterSchool Engine·YouRecall 배포 URL | 현재 로컬(3001/3002)만 있음. Control Center 런처에 넣을 실제 URL | Phase 4 |
| O-03 | Supabase 플랜 | 플랫폼 트래픽이 늘면 Pro 전환 또는 프로젝트 분리(D-14 재검토) | Phase 5 이후 |
| O-04 | 코드 작업 경로 | 현재 경로가 Google Drive(G:) 안이라 `npm install` 시 node_modules(약 370 패키지, 수만 파일)가 Drive와 동기화됨 → 느려지고 충돌 위험. 권장: 코드는 `E:\Workspace\Projects\youdefine-platform`(다른 두 앱과 같은 위치)에서 git clone으로 작업하고, G: 폴더는 기획 문서 정본으로만 유지. 채택 시 APPS_REGISTRY §1 Local Path와 D-11 갱신 | Phase 1 시작 전 |
