# YouDefine Platform PRD

> 정본 문서. Phase 번호는 ROADMAP.md 기준, 충돌 해결 이력은 DECISIONS.md 참조.

## 1. 제품 정의
YouDefine Platform은 교육, 콘텐츠, AI 자동화, 지식, 프로젝트를 하나의 운영 체계로 연결하는 YouDefine의 통합 디지털 허브다.

## 2. 목표
- 공개 브랜드 홈페이지 구축
- 관리자 전용 YouDefine Control Center 구축
- 강의 관리 시스템 구축
- 자격사항, 활동·경력, 문의, 정산 관리
- SNS 자동화 기능 연계
- Agent Manager와 AKM-You/LLM Wiki 연결
- AfterSchool Engine 및 YouRecall을 독립 앱으로 유지하면서 통합 진입점 제공

## 3. 사용자 유형
### PUBLIC
- 홈페이지 방문자
- 교육/강의 문의자
- 프로젝트/협업 문의자
- 콘텐츠 독자

### ADMIN
- YouDefine 운영 관리자
- 모든 /admin/* 기능 접근
- 강의/자격/콘텐츠/AI/지식/외부 앱 연결 관리

향후 MEMBER, EDITOR, MANAGER, SUPER_ADMIN으로 확장 가능.

## 4. 공개 메뉴
- HOME
- ABOUT
  - YouDefine 소개
  - You쌤 소개
  - 브랜드 스토리
  - Vision & Mission
  - 활동 및 경력
- EDUCATION
  - 생성형 AI 교육
  - AI 활용 융합교육
  - Canva 교육
  - Notion 교육
  - 바이브코딩
  - 드론·코딩 교육
  - 교사·강사 연수
  - 기관 출강
- SOLUTIONS
  - AI 업무 자동화
  - 1인 강사 자동화
  - AI Agent
  - Notion 시스템
  - 콘텐츠 자동화
  - AI Workflow
  - 맞춤형 AI 시스템
- PROJECTS
  - YouDefine AI OS
  - AfterSchool Engine
  - YouRecall
  - AI Education Lab
  - Publishing
  - Experiments
- INSIGHTS
  - Blog
  - AI Trend
  - Tutorials
  - Guides
  - Prompt Library
  - Templates
  - YouTube
- CONTACT (D-06)
  - 일반 문의 (`/contact`)
  - 강의 문의 (`/contact/lecture`)
  - 프로젝트 문의 (`/contact/project`)
  - 협업 문의 (`/contact/collaboration`)

## 5. 관리자 메뉴 (Sidebar 최종안)

```text
OVERVIEW
  Dashboard              /admin (= /admin/dashboard)
EDUCATION
  강의 관리               /admin/lectures
  AfterSchool Engine     /admin/afterschool   ← 외부 앱 런처 (D-03)
  YouRecall              /admin/yourecall     ← 외부 앱 런처 (D-04)
CONTENT
  콘텐츠 관리             /admin/content
  SNS Automation         /admin/social
AI SYSTEM
  Agent Manager          /admin/agents
  Knowledge (AKM-You)    /admin/knowledge
    LLM Wiki             /admin/knowledge/wiki
PROFILE
  자격사항               /admin/qualifications
  활동·경력              /admin/career        (D-05)
BUSINESS
  문의 관리               /admin/inquiries
  정산 관리               /admin/finance
SYSTEM
  Settings               /admin/settings
```

### Dashboard 구성 (D-07)
- 카드 8개: 이번 달 강의 / 예정 강의 / 이번 주 방과후 수업 / 신규 문의 / SNS 예약 / Agent 실행 / Wiki 문서 / 최근 콘텐츠
- 빠른 실행 8개: +강의 등록 / +자격사항 등록 / +콘텐츠 작성 / +SNS 작성 / +Wiki 작성 / +Agent 실행 / AfterSchool Engine 열기 / YouRecall 열기
- 상단 통합 검색 "Search YouDefine" (대상: 강의·기관·콘텐츠·프로젝트·자격사항·Wiki·Agent). Ctrl+K Command Palette는 Phase 8

## 6. 핵심 기능

### 6.1 인증/권한
- Supabase Auth 사용
- 모든 /admin/* 경로 인증 필수
- 로그인 전 보호 페이지 접근 시 /admin/login으로 이동
- 로그인 성공 후 원래 URL로 복귀
- 관리자 메뉴 숨김만으로 보호하지 않고 서버 권한 검사와 RLS 적용

### 6.2 강의 관리
- 강의 등록/수정/삭제
- `category`는 EDUCATION 메뉴 슬러그 8종으로 고정 → 각 교육 페이지 "교육 사례"에 자동 연결 (D-08)
- 기관 관리
- 일정 관리
- 수강생 관리
- 출석
- 자료
- 계획서
- 과제/평가
- 설문/후기
- 강의 실적
- 증빙자료
- 정산
- 보고서

### 6.3 자격사항 관리
- 자격명, 발급기관, 등급, 취득일, 유효기간, 자격번호
- 분야, 설명, 증빙파일
- 대표 여부, 공개 여부, 표시 순서

### 6.3-1 활동·경력 관리 (D-05)
- 강의 외 경력: 협회 직책, 수상, 기자·저술, 연구, 자문 등
- 제목, 유형, 기관, 기간(시작/종료), 설명, 링크, 대표 여부, 공개 여부, 표시 순서
- 강의 실적은 여기 넣지 않는다 (lectures가 SSOT)

### 6.4 콘텐츠 관리
- Blog, Guide, Tutorial, Prompt, Template 관리
- GEO형 콘텐츠 필드 지원
- 작성자, 작성일, 수정일, 출처, FAQ, 관련 엔티티

### 6.5 SNS Automation
- Master Content 생성
- 채널별 변환
- 미리보기
- 관리자 승인
- 예약 발행
- 발행 로그
- 초기 정책: AI 생성 → 관리자 승인 → 발행

### 6.6 Agent Manager
- Agent Name
- Role
- Description
- System Prompt
- Model
- Tools
- Knowledge
- Memory
- Workflow
- Status
- Execution Logs

### 6.7 AKM-You / LLM Wiki
- Official knowledge 관리
- Wiki 문서 상태: Draft / Review / Official / Archived
- Agent는 기본적으로 Official 지식 우선 참조
- Knowledge Search, Documents, Entities, Project Knowledge 지원

### 6.8 외부 앱 연결 (D-03·D-04)
- AfterSchool Engine, YouRecall은 독립 앱 유지
- Control Center에는 앱당 런처 페이지 1개(외부 URL 새 탭 + 상태 카드)만 둔다
- URL은 환경변수(`AFTERSCHOOL_APP_URL`, `YOURECALL_APP_URL`)로 관리
- 공통 Auth/SSO/API 연계는 ROADMAP Phase 8

## 7. 비기능 요구사항
- 모바일/데스크톱 반응형
- 관리자 화면은 데스크톱 우선
- TypeScript strict 권장
- 접근성 고려
- 로그/오류 추적 구조
- 환경변수 기반 외부 앱 URL 관리
- 민감정보 코드 저장 금지
- public/private/unlisted visibility 지원

## 8. 완료 기준 (D-02)

### MVP 완료 기준 = ROADMAP Phase 0~3
- 공개 기본 레이아웃 + 핵심 GNB 페이지 접근 가능 (Phase 2)
- Supabase 연결, 관리자 로그인, 보호 라우트, redirect 복귀, Dashboard (Phase 1)
- 자격사항 / 기관 / 강의 / 활동·경력 CRUD, 문의 접수 (Phase 3)
- RLS 적용, public 데이터가 공개 페이지에 반영 (Phase 3)

각 Phase의 세부 완료 기준은 ROADMAP.md를 따른다.
