> ⚠️ **참고 아카이브** — 2026-09-04부로 정본은 DOCS_INDEX.md에 나열된 5개 문서(ROADMAP·PRD·ARCHITECTURE·DATABASE·APPS_REGISTRY)입니다. 이 문서와 내용이 다르면 정본 문서와 DECISIONS.md를 따릅니다. 이 문서는 수정하지 않습니다.

# YouDefine Platform 최종 기획안 v1.0

## 1. 프로젝트 개요

### 프로젝트명

**YouDefine Platform**

### 프로젝트 목적

YouDefine의 브랜드 홈페이지, 교육 서비스, 콘텐츠, 프로젝트, 관리자 운영 시스템, AI Agent, 지식 시스템을 하나의 디지털 허브로 통합한다.

단순한 홈페이지가 아니라 다음 3가지 역할을 동시에 수행하는 플랫폼으로 설계한다.

1. **Public Website**
   - 브랜드 소개
   - 교육·서비스 소개
   - 프로젝트 공개
   - 콘텐츠 제공
   - 강의·협업 문의

2. **YouDefine Control Center**
   - 강의 관리
   - 자격사항 관리
   - 콘텐츠 관리
   - SNS 자동화
   - Agent 관리
   - 지식 관리
   - 문의 및 운영 관리

3. **YouDefine AI OS Gateway**
   - AfterSchool Engine
   - YouRecall
   - AKM-You
   - LLM Wiki
   - AI Agents
   - 기타 향후 서비스

---

# 2. 핵심 철학

YouDefine Platform은 모든 기능을 하나의 거대한 프로그램으로 합치는 방식이 아니라,

> **물리적으로 분리하고, 논리적으로 통합한다.**

를 기본 원칙으로 한다.

각 서비스는 독립적으로 개발·배포할 수 있으며, YouDefine Platform에서 하나의 시스템처럼 접근할 수 있도록 한다.

---

# 3. 전체 시스템 구조

```text
                   YouDefine
                       │
          ┌────────────┴────────────┐
          │                         │
     Public Website          Control Center
          │                         │
          │              ┌──────────┼───────────┐
          │              │          │           │
      Education       Lectures   Content      AI System
          │              │          │           │
          │              │          │      ┌────┴────┐
          │              │          │      │         │
          │              │          │    Agents    AKM-You
          │              │          │                │
          │              │          │             LLM Wiki
          │              │          │
          └──────────────┼──────────┼───────────────┐
                         │          │               │
                AfterSchool     YouRecall      Future Apps
                  Engine
```

---

# 4. 공식 프로젝트 경로

## YouDefine Platform

```text
G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\youdefine-platform
```

역할:

- 공개 홈페이지
- 관리자 로그인
- YouDefine Control Center
- 서비스 통합 진입점

---

## AfterSchool Engine

```text
E:\Workspace\Projects\afterschool-engine
```

역할:

- 방과후 수업 운영
- 학교 관리
- 학생 관리
- 출석
- 수업
- 학부모 안내
- 평가
- 보고서

독립 앱으로 유지한다.

---

## YouRecall

```text
E:\Workspace\Projects\YouRecall
```

역할:

- 수업 메모
- 복습 관리
- 관련 링크
- 즐겨찾기
- AI 요약
- 학습 기록
- 향후 PC / Android / iOS 확장

독립 앱으로 유지한다.

---

# 5. 프로젝트 관리 원칙

현재 세 프로젝트를 하나의 폴더로 이동하지 않는다.

```text
YouDefine Platform
        │
        ├── AfterSchool Engine → 독립 앱
        │
        └── YouRecall          → 독립 앱
```

YouDefine Platform에서 URL, Auth, API 등의 방식으로 연결한다.

---

# 6. Public Website 메뉴

상단 GNB:

```text
HOME
ABOUT
EDUCATION
SOLUTIONS
PROJECTS
INSIGHTS
CONTACT
```

---

# 7. HOME

홈페이지는 YouDefine의 전체 구조를 빠르게 이해시키는 역할을 한다.

추천 구성:

```text
Hero
↓
YouDefine 소개
↓
핵심 교육
↓
AI Solutions
↓
대표 Projects
↓
교육 및 강의 사례
↓
최신 Insights
↓
Contact CTA
```

대표 CTA:

```text
교육 알아보기
AI 솔루션 보기
프로젝트 보기
```

---

# 8. ABOUT

```text
ABOUT
├─ YouDefine 소개
├─ You쌤 소개
├─ 브랜드 스토리
├─ Vision & Mission
└─ 활동 및 경력
```

## You쌤 소개

주요 정보:

- 프로필
- 전문 분야
- 교육 및 강의 경력
- 프로젝트
- 자격사항
- 연구·활동
- 콘텐츠
- SNS
- YouTube
- Blog

자격사항과 강의 실적은 관리자 DB와 연결한다.

---

# 9. EDUCATION

```text
EDUCATION
├─ 생성형 AI 교육
├─ AI 활용 융합교육
├─ Canva 교육
├─ Notion 교육
├─ 바이브코딩
├─ 드론·코딩 교육
├─ 교사·강사 연수
└─ 기관 출강
```

각 교육 페이지 공통 구성:

```text
교육 소개
교육 대상
교육 목표
커리큘럼
사용 도구
교육 사례
FAQ
강의 문의
```

---

# 10. SOLUTIONS

```text
SOLUTIONS
├─ AI 업무 자동화
├─ 1인 강사 자동화
├─ AI Agent
├─ Notion 시스템
├─ 콘텐츠 자동화
├─ AI Workflow
└─ 맞춤형 AI 시스템
```

EDUCATION과 SOLUTIONS의 차이:

```text
EDUCATION
= 배우는 서비스

SOLUTIONS
= 구축하거나 해결하는 서비스
```

---

# 11. PROJECTS

```text
PROJECTS
├─ YouDefine AI OS
├─ AfterSchool Engine
├─ YouRecall
├─ AI Education Lab
├─ Publishing
└─ Experiments
```

## 공개 페이지와 실제 앱 구분

예:

```text
/projects/afterschool-engine
```

는 공개 소개 페이지.

실제 앱은 별도 서비스로 연결한다.

동일하게:

```text
/projects/yourecall
```

은 공개 소개 페이지.

실제 YouRecall 앱은 별도 서비스로 운영한다.

---

# 12. INSIGHTS

```text
INSIGHTS
├─ Blog
├─ AI Trend
├─ Tutorials
├─ Guides
├─ Prompt Library
├─ Templates
└─ YouTube
```

INSIGHTS는 단순 블로그가 아니라 YouDefine의 전문성을 축적하는 Knowledge Content Hub 역할을 한다.

---

# 13. GEO형 콘텐츠 기본 구조

콘텐츠 상세 페이지는 가능하면 다음 항목을 포함한다.

```text
Title
Answer Nugget
Summary
Main Content
FAQ
Related Entities
Related Content
Sources
Author
Published Date
Updated Date
```

---

# 14. CONTACT

```text
CONTACT
├─ 강의 문의
├─ 프로젝트 문의
├─ 협업 문의
└─ 일반 문의
```

---

# 15. 관리자 로그인

관리자 경로:

```text
/admin/login
```

로그인 성공:

```text
/admin
```

---

# 16. 접근 정책

모든 관리자 페이지:

```text
/admin/*
```

는 로그인 필수.

URL 직접 접근 역시 인증 검사를 한다.

```text
/admin/agents
       ↓
Authentication Check
       ↓
Not Logged In
       ↓
/admin/login
       ↓
로그인
       ↓
/admin/agents
```

로그인 후 원래 요청 페이지로 복귀한다.

---

# 17. 보안 원칙

메뉴를 숨기는 것만으로 접근을 제한하지 않는다.

반드시:

```text
Frontend Control
+
Authentication
+
Authorization
+
Database RLS
```

구조를 적용한다.

추천 인증:

**Supabase Auth**

추천 DB 보안:

**Supabase RLS**

---

# 18. YouDefine Control Center

관리자 로그인 후 진입하는 통합 운영 화면.

```text
YouDefine Control Center
```

---

# 19. 관리자 Sidebar

```text
OVERVIEW
▣ Dashboard

EDUCATION
▤ 강의 관리
◆ AfterSchool Engine
◆ YouRecall

CONTENT
▤ 콘텐츠 관리
◉ SNS Automation

AI SYSTEM
◇ Agent Manager
◇ Knowledge
   ├─ AKM-You
   └─ LLM Wiki

PROFILE
□ 자격사항
□ 활동·경력

BUSINESS
□ 문의 관리
□ 정산 관리

SYSTEM
⚙ Settings
```

---

# 20. 관리자 Dashboard

주요 카드:

```text
이번 달 강의
예정 강의
방과후 수업
신규 문의
SNS 예약
Agent 상태
Wiki 문서
최근 콘텐츠
```

빠른 실행:

```text
+ 강의 등록
+ 자격사항 등록
+ 콘텐츠 작성
+ SNS 작성
+ Wiki 작성
+ Agent 실행
+ 방과후 엔진
+ YouRecall
```

---

# 21. 강의 관리 시스템

관리자 전용.

```text
/admin/lectures
```

하위 메뉴:

```text
강의 대시보드
강의 등록
강의 일정
교육기관
수강생
출석
강의자료
강의계획서
과제
평가
설문
후기
강의 실적
증빙자료
정산
보고서
```

---

# 22. 강의 관리 흐름

```text
강의 문의
↓
기관 등록
↓
강의 생성
↓
일정
↓
수강생
↓
강의 자료
↓
출석
↓
설문
↓
후기
↓
강의 실적
↓
보고서
```

---

# 23. 기관 관리

공통 기관 DB를 사용한다.

종류:

```text
학교
교육청
대학교
공공기관
기업
교육기관
학원
연구기관
기타
```

주요 데이터:

```text
기관명
유형
지역
주소
홈페이지
담당자
이메일
연락처
강의이력
메모
```

---

# 24. 강의 실적 SSOT

강의 실적은 한 번만 등록한다.

```text
Lecture DB
   │
   ├─ About / Career
   ├─ Education 사례
   ├─ Portfolio
   ├─ GEO 콘텐츠
   ├─ 강사소개서
   └─ 연간 실적보고서
```

즉,

**Single Source of Truth**

방식으로 관리한다.

---

# 25. 자격사항 관리

```text
/admin/qualifications
```

필드:

```text
자격명
발급기관
등급
취득일
유효기간
자격번호
분야
설명
증빙파일
대표 여부
공개 여부
표시 순서
```

공개 설정:

```text
Public
Private
Unlisted
```

---

# 26. SNS Automation

```text
/admin/social
```

기능:

```text
Master Content
↓
AI Transform
↓
Channel Format
↓
Preview
↓
Admin Approval
↓
Schedule
↓
Publish
↓
Log
```

초기 정책:

> **AI 생성 → 관리자 승인 → 발행**

완전 자동 발행은 향후 옵션으로 둔다.

---

# 27. SNS 연결 후보

```text
Tistory
YouTube
Instagram
Threads
Facebook
LinkedIn
Naver Blog
```

실제 API 지원 여부에 따라 순차적으로 연결한다.

---

# 28. Agent Manager

```text
/admin/agents
```

관리 항목:

```text
Agent Name
Role
Description
System Prompt
Model
Tools
Knowledge
Memory
Workflow
Status
Execution Logs
```

---

# 29. AKM-You

관리자 지식 시스템.

메뉴:

```text
Knowledge
└─ AKM-You
```

구조:

```text
AKM-You
├─ LLM Wiki
├─ Knowledge Search
├─ Documents
├─ Entities
├─ Prompt Knowledge
├─ Project Knowledge
└─ Agent Knowledge
```

---

# 30. LLM Wiki

YouDefine의 공식 지식 정본 저장소.

페이지 구조:

```text
Title
Definition
Summary
Content
Related Entities
Related Projects
References
Version
Updated Date
Status
```

상태:

```text
Draft
Review
Official
Archived
```

Agent는 원칙적으로 **Official 상태의 정본을 우선 참조**한다.

---

# 31. Agent와 Knowledge 연결

```text
AKM-You
   │
   ├─ LLM Wiki
   ├─ Documents
   ├─ Entities
   └─ Project Knowledge
            ↓
        Agent Manager
            ↓
         Workflow
```

Agent별 Knowledge Scope를 지정한다.

---

# 32. AfterSchool Engine 연결

기존 프로젝트:

```text
E:\Workspace\Projects\afterschool-engine
```

을 유지한다.

YouDefine Platform에서는:

```text
Control Center
    ↓
AfterSchool Engine
    ↓
별도 앱
```

형태로 접근한다.

초기에는 URL 연결.

향후:

```text
SSO
API
공통 Auth
공통 데이터
```

를 단계적으로 검토한다.

---

# 33. YouRecall 연결

기존 프로젝트:

```text
E:\Workspace\Projects\YouRecall
```

역시 독립 앱으로 유지한다.

YouDefine Platform:

```text
Control Center
    ↓
YouRecall
    ↓
별도 앱
```

구조로 연결한다.

향후 학생용/회원용 서비스가 되면 ADMIN 영역에서 MEMBER 영역으로 일부 기능을 확장할 수 있다.

---

# 34. 공통 데이터 원칙

앱별 DB를 무조건 합치지 않는다.

공유가 필요한 핵심 데이터만 연결한다.

예:

```text
User
Profile
Institution
Project
Content
Lecture
```

반면 방과후 학생 기록처럼 도메인 특화 데이터는 해당 서비스에서 관리한다.

---

# 35. 통합 검색

Control Center 상단에:

```text
Search YouDefine
```

통합 검색을 제공한다.

검색 대상:

```text
강의
기관
콘텐츠
프로젝트
자격사항
Wiki
Agent
```

향후:

```text
Ctrl + K
```

Command Palette로 확장한다.

---

# 36. 문의 관리

```text
/admin/inquiries
```

분류:

```text
강의
프로젝트
협업
일반
```

상태:

```text
신규
확인
상담중
진행
완료
보류
```

---

# 37. 정산 관리

초기 최소 기능:

```text
강의료
교통비
재료비
기타비용
지급예정
지급완료
```

향후:

```text
견적
계약
매출
비용
정산
세금 관련 자료
```

로 확장한다.

---

# 38. 공개 데이터 정책

관리자가 생성하는 주요 데이터에는 공통적으로:

```text
visibility
```

필드를 둔다.

값:

```text
private
public
unlisted
```

예:

강의 실적이 `public`이면 홈페이지에 자동 노출.

`private`이면 관리자 내부에서만 사용한다.

---

# 39. 권한 구조

### Phase 1

```text
PUBLIC
ADMIN
```

### 향후 확장

```text
PUBLIC
MEMBER
EDITOR
MANAGER
ADMIN
SUPER_ADMIN
```

---

# 40. 추천 기술 스택

## Frontend / Full-stack

**Next.js**

## Language

**TypeScript**

## UI

**Tailwind CSS**

## Database

**Supabase PostgreSQL**

## Authentication

**Supabase Auth**

## Authorization

**Supabase RLS**

## File Storage

**Supabase Storage**

## Source Control

**GitHub**

## Development

**Codex**

## Deployment

**Vercel**

---

# 41. 프로젝트 운영 역할 분리

```text
ChatGPT
→ 기획
→ IA
→ PRD
→ 정책
→ UX 설계

Codex
→ 구현
→ 수정
→ 테스트
→ 리팩터링

GitHub
→ 코드 정본
→ 변경 이력
→ 버전 관리

Supabase
→ DB
→ Auth
→ Storage
→ RLS

Vercel
→ 배포
```

---

# 42. 중앙 앱 레지스트리

YouDefine AI OS에 다음 문서를 둔다.

```text
YouDefine-AI-OS/docs/APPS_REGISTRY.md
```

예:

```text
YouDefine Platform
Path:
G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\youdefine-platform

Role:
Public Website + Control Center
```

```text
AfterSchool Engine
Path:
E:\Workspace\Projects\afterschool-engine

Role:
AfterSchool Operations
```

```text
YouRecall
Path:
E:\Workspace\Projects\YouRecall

Role:
Study Review Application
```

---

# 43. 개발 단계

## Phase 1 — Foundation

```text
프로젝트 생성
Next.js
기본 UI
Public Layout
Admin Login
Supabase 연결
Auth
RLS
Dashboard
```

---

## Phase 2 — Brand Website

```text
Home
About
Education
Solutions
Projects
Insights
Contact
```

---

## Phase 3 — Core Admin

```text
자격사항
기관 관리
강의 관리
강의 실적
문의 관리
```

---

## Phase 4 — Education Integration

```text
AfterSchool Engine 연결
YouRecall 연결
강의 일정
수강생
출석
자료
평가
보고서
```

---

## Phase 5 — Content System

```text
CMS
Insights
Prompt Library
Templates
SNS Automation
```

---

## Phase 6 — AI Layer

```text
Agent Manager
AKM-You
LLM Wiki
Knowledge Search
Workflow
```

---

## Phase 7 — YouDefine AI OS Integration

```text
Agent
Knowledge
Automation
Content
Education
Business
```

을 하나의 Control Center에서 관제한다.

---

# 44. 최종 목표

YouDefine Platform의 최종 형태는:

# YouDefine Digital HQ

이다.

```text
                YouDefine Digital HQ

                      │
           ┌──────────┴──────────┐
           │                     │
       PUBLIC WEB          CONTROL CENTER
                                 │
          ┌──────────┬───────────┼───────────┐
          │          │           │           │
      Education    Content     Business     AI
          │          │           │           │
      Lectures      SNS        Inquiry     Agents
          │          │           │           │
    AfterSchool     CMS        Finance     AKM-You
          │                                  │
       YouRecall                            Wiki
```

---

# 45. 한 문장 정의

**YouDefine Platform은 교육, 콘텐츠, AI 자동화, 지식, 프로젝트를 하나의 운영 체계로 연결하는 YouDefine의 통합 디지털 허브다.**

---

# 46. 핵심 원칙 요약

1. 공개 홈페이지와 운영 시스템을 분리한다.
2. 모든 관리자 기능은 인증 후 접근한다.
3. AfterSchool Engine과 YouRecall은 독립 앱으로 유지한다.
4. 물리적 폴더 위치가 달라도 문제없다.
5. 서비스는 URL·API·Auth로 논리적으로 통합한다.
6. 강의·자격·프로젝트·콘텐츠는 SSOT를 지향한다.
7. LLM Wiki는 공식 Knowledge 정본 역할을 한다.
8. Agent는 AKM-You의 공식 지식을 참조한다.
9. AI 자동화 결과는 초기에는 관리자 승인 후 실행한다.
10. 최종적으로 YouDefine Control Center를 YouDefine AI OS의 웹 관제센터로 발전시킨다.