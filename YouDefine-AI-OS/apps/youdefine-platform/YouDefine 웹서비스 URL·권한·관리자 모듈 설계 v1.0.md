> ⚠️ **참고 아카이브** — 2026-09-04부로 정본은 DOCS_INDEX.md에 나열된 5개 문서(ROADMAP·PRD·ARCHITECTURE·DATABASE·APPS_REGISTRY)입니다. 이 문서와 내용이 다르면 정본 문서와 DECISIONS.md를 따릅니다. 이 문서는 수정하지 않습니다.

# YouDefine 웹서비스 URL·권한·관리자 모듈 설계 v1.0

## 1. 서비스 전체 구조

YouDefine은 하나의 웹사이트 안에서 다음 3개 계층으로 운영한다.

```text
YouDefine
│
├─ PUBLIC
│  └─ 브랜드·교육·서비스·콘텐츠 공개
│
├─ MEMBER
│  └─ 향후 사용자용 서비스
│
└─ ADMIN
   └─ YouDefine Control Center
```

현재 1차 개발에서는:

```text
PUBLIC + ADMIN
```

두 영역을 우선 구축한다.

---

# 2. 기본 도메인 구조

예시:

```text
https://youdefine.kr
```

또는 현재 사용하는 실제 도메인으로 대체한다.

---

# 3. PUBLIC URL

## HOME

```text
/
```

---

## ABOUT

```text
/about
/about/youdefine
/about/youssaem
/about/story
/about/vision
/about/career
```

### 역할

`/about/youdefine`

YouDefine 브랜드 소개

`/about/youssaem`

You쌤 유희진 프로필

`/about/story`

브랜드 스토리

`/about/vision`

Vision & Mission

`/about/career`

활동·경력·강의 실적

---

# 4. EDUCATION

```text
/education
/education/generative-ai
/education/ai-convergence
/education/canva
/education/notion
/education/vibe-coding
/education/drone
/education/training
/education/institution
```

---

# 5. SOLUTIONS

```text
/solutions
/solutions/automation
/solutions/instructor
/solutions/agent
/solutions/notion-system
/solutions/content-automation
/solutions/workflow
/solutions/custom-ai
```

---

# 6. PROJECTS

```text
/projects
/projects/youdefine-ai-os
/projects/afterschool-engine
/projects/study-app
/projects/ai-education-lab
/projects/publishing
/projects/experiments
```

중요:

```text
/projects/afterschool-engine
```

은 공개 소개 페이지다.

실제 방과후 엔진은:

```text
/admin/afterschool
```

또는 독립 앱일 경우:

```text
/app/afterschool
```

로 분리한다.

---

# 7. INSIGHTS

```text
/insights
/insights/blog
/insights/trends
/insights/tutorials
/insights/guides
/insights/prompts
/insights/templates
/insights/youtube
```

콘텐츠 상세:

```text
/insights/blog/[slug]
/insights/tutorials/[slug]
/insights/guides/[slug]
```

예:

```text
/insights/guides/chatgpt-for-teachers
```

---

# 8. CONTACT

```text
/contact
/contact/lecture
/contact/project
/contact/collaboration
```

---

# 9. 관리자 로그인

```text
/admin/login
```

로그인 성공:

```text
/admin
```

으로 이동한다.

---

# 10. 관리자 홈

```text
/admin
```

화면 이름:

# YouDefine Control Center

---

# 11. 관리자 URL 전체 구조

```text
/admin
│
├─ dashboard
│
├─ lectures
│
├─ afterschool
│
├─ qualifications
│
├─ content
│
├─ social
│
├─ agents
│
├─ knowledge
│
├─ inquiries
│
├─ finance
└─ settings
```

---

# 12. Dashboard

```text
/admin
/admin/dashboard
```

둘 다 동일 화면으로 연결 가능하다.

표시 내용:

```text
오늘 일정
예정 강의
방과후 수업
새로운 문의
SNS 예약
Agent 상태
Wiki 문서
최근 작업
```

---

# 13. 강의 관리

```text
/admin/lectures
```

하위 URL:

```text
/admin/lectures
/admin/lectures/new
/admin/lectures/calendar
/admin/lectures/institutions
/admin/lectures/students
/admin/lectures/attendance
/admin/lectures/materials
/admin/lectures/evaluations
/admin/lectures/surveys
/admin/lectures/reviews
/admin/lectures/records
/admin/lectures/reports
```

---

## 강의 상세

```text
/admin/lectures/[lecture_id]
```

예:

```text
/admin/lectures/2026-ai-teacher-001
```

---

# 14. 강의 상세 화면 탭

한 강의 안에서 다음 탭을 사용한다.

```text
기본정보
일정
기관
수강생
출석
자료
과제
평가
설문
후기
정산
증빙
공개설정
```

---

# 15. 기관 관리

강의 관리의 핵심 DB다.

```text
/admin/lectures/institutions
```

기관 종류:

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

기관 정보:

```text
기관명
기관유형
지역
주소
홈페이지
담당자
연락처
이메일
메모
강의이력
```

---

# 16. 방과후 엔진

관리자 전용:

```text
/admin/afterschool
```

하위:

```text
/admin/afterschool/dashboard
/admin/afterschool/schools
/admin/afterschool/classes
/admin/afterschool/students
/admin/afterschool/attendance
/admin/afterschool/lessons
/admin/afterschool/plans
/admin/afterschool/parents
/admin/afterschool/consultations
/admin/afterschool/evaluations
/admin/afterschool/reports
```

---

# 17. 강의 시스템과 방과후 엔진의 관계

두 시스템을 완전히 따로 만들지 않는다.

공통 데이터는 공유한다.

```text
              Education Core
                    │
       ┌────────────┴────────────┐
       │                         │
Lecture Manager          AfterSchool Engine
       │                         │
기관·강의                  학교·반·학생
일정                       출석
수강생                     수업
자료                       학부모
설문                       평가
```

공통으로 사용할 수 있는 데이터:

```text
기관
강사
일정
자료
수업 콘텐츠
실적
첨부파일
```

---

# 18. 자격사항 관리

```text
/admin/qualifications
```

하위:

```text
/admin/qualifications/new
/admin/qualifications/[id]
```

필드:

```text
자격명
발급기관
자격등급
취득일
유효기간
자격번호
분야
설명
증빙파일
대표 자격 여부
공개 여부
표시 순서
```

---

# 19. 콘텐츠 관리

```text
/admin/content
```

하위:

```text
/admin/content/posts
/admin/content/pages
/admin/content/guides
/admin/content/tutorials
/admin/content/prompts
/admin/content/templates
/admin/content/media
/admin/content/categories
/admin/content/tags
```

---

# 20. SNS Automation

```text
/admin/social
```

하위:

```text
/admin/social/dashboard
/admin/social/create
/admin/social/calendar
/admin/social/queue
/admin/social/accounts
/admin/social/templates
/admin/social/history
```

---

## SNS 자동화 흐름

```text
Master Content
       ↓
AI Transform
       ↓
Channel Formatter
       ↓
Preview
       ↓
Approval
       ↓
Schedule
       ↓
Publish
       ↓
Log
```

중요:

초기에는 반드시

```text
AI 생성 → 관리자 승인 → 발행
```

방식을 기본으로 한다.

완전 자동 발행은 이후 옵션으로 둔다.

---

# 21. Agent Manager

```text
/admin/agents
```

하위:

```text
/admin/agents
/admin/agents/[agent_id]
/admin/agents/workflows
/admin/agents/runs
/admin/agents/logs
/admin/agents/tools
/admin/agents/models
```

Agent 등록 필드:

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
```

---

# 22. Knowledge / AKM-You

관리자 메뉴 이름:

# Knowledge

내부 시스템:

# AKM-You

URL:

```text
/admin/knowledge
```

하위:

```text
/admin/knowledge/wiki
/admin/knowledge/search
/admin/knowledge/documents
/admin/knowledge/entities
/admin/knowledge/prompts
/admin/knowledge/projects
```

---

# 23. LLM Wiki

```text
/admin/knowledge/wiki
```

Wiki 상세:

```text
/admin/knowledge/wiki/[slug]
```

예:

```text
/admin/knowledge/wiki/youdefine
/admin/knowledge/wiki/afterschool-engine
```

---

# 24. Wiki 정본 관리

Wiki에는 상태 개념을 둔다.

```text
Draft
Review
Official
Archived
```

Agent가 기본적으로 참고하는 정보는:

```text
Official
```

상태의 문서를 우선 사용한다.

---

# 25. AKM-You와 Agent 연결

구조:

```text
AKM-You
   │
   ├─ Wiki
   ├─ Documents
   ├─ Entities
   └─ Project Knowledge
          ↓
      Agent Manager
          ↓
      AI Workflow
```

Agent마다 참조 Knowledge Scope를 지정한다.

예:

```text
교육 Agent
→ Education Wiki
→ Drone Knowledge
→ Lecture Knowledge

콘텐츠 Agent
→ Brand Wiki
→ GEO Guide
→ Content Guide
```

---

# 26. 문의 관리

```text
/admin/inquiries
```

하위:

```text
/admin/inquiries/lecture
/admin/inquiries/project
/admin/inquiries/collaboration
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

# 27. 정산 관리

```text
/admin/finance
```

1차 개발에서는 최소 기능으로 시작한다.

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
세금계산
매출
비용
```

으로 확장 가능하다.

---

# 28. 관리자 Settings

```text
/admin/settings
```

하위:

```text
/admin/settings/profile
/admin/settings/users
/admin/settings/security
/admin/settings/integrations
/admin/settings/api
/admin/settings/notifications
```

---

# 29. 권한 구조

1차:

```text
PUBLIC
ADMIN
```

향후:

```text
PUBLIC
MEMBER
EDITOR
MANAGER
ADMIN
SUPER_ADMIN
```

---

# 30. 현재 You쌤 계정

현재 운영 구조에서는:

```text
role = admin
```

또는 최고 관리자라면:

```text
role = super_admin
```

으로 지정한다.

---

# 31. 관리자 접근 규칙

모든 `/admin/*` 경로는 인증 필수다.

```text
/admin/*
```

접근 시:

```text
Session 존재?
      │
 ┌────┴────┐
NO         YES
│           │
Login     Role Check
            │
          Admin?
        ┌────┴─────┐
       NO          YES
       │            │
    403          Allow
```

---

# 32. 로그인 후 원래 페이지 복귀

예:

사용자가 직접:

```text
/admin/agents
```

접근

로그인 안 됨

→

```text
/admin/login?redirect=/admin/agents
```

로그인 성공

→

```text
/admin/agents
```

로 복귀한다.

이 기능은 반드시 구현한다.

---

# 33. 관리자 메뉴 표시

로그아웃:

```text
PUBLIC MENU
```

만 표시.

로그인:

```text
PUBLIC MENU
+
Control Center
```

표시.

예:

```text
Home
About
Education
Solutions
Projects
Insights
Contact

[Control Center]
```

---

# 34. 관리자 Sidebar 최종안

```text
YouDefine Control Center

OVERVIEW
▣ Dashboard

EDUCATION
▤ 강의 관리
◆ AfterSchool Engine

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
□ 문의
□ 정산

SYSTEM
⚙ Settings
```

---

# 35. 관리자 Dashboard 빠른 실행

```text
+ 강의 등록
+ 수업 등록
+ 자격사항 등록
+ 콘텐츠 작성
+ SNS 작성
+ Wiki 작성
+ Agent 실행
```

---

# 36. 관리자 Dashboard 카드

```text
이번 달 강의
예정 강의
이번 주 방과후 수업
신규 문의
SNS 예약
Agent 실행
Wiki 문서
콘텐츠
```

---

# 37. 관리자 통합 검색

Control Center 상단에:

```text
🔎 Search YouDefine
```

를 배치한다.

검색 대상:

```text
강의
기관
학생
콘텐츠
Wiki
Agent
프로젝트
자격사항
```

장기적으로 Command Palette 형태로 발전시킬 수 있다.

예:

```text
Ctrl + K
```

---

# 38. 가장 중요한 데이터 연결

YouDefine은 각 기능을 독립된 섬처럼 만들지 않는다.

핵심 관계는:

```text
              You쌤
                │
     ┌──────────┼─────────────┐
     │          │             │
Qualifications Lectures     Projects
                │             │
          Institutions       Wiki
                │             │
             Content ←──── Knowledge
                │
           SNS Automation
                │
              Public
```

---

# 39. 강의 데이터의 재활용

예를 들어 관리자에서 강의를 한 번 등록하면:

```text
강의 관리
   ↓
강의 실적 DB
   ├─ About / Career
   ├─ Education 사례
   ├─ Portfolio
   ├─ GEO 페이지
   ├─ 강사소개서
   └─ 연간 실적보고서
```

에 재활용한다.

이것을 **Single Source of Truth** 구조로 만든다.

---

# 40. 공개 여부 제어

관리자가 등록하는 주요 데이터에는 공통적으로:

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

```text
강의 실적
visibility = public
```

이면 공개 홈페이지에 노출.

```text
visibility = private
```

이면 관리자에서만 사용한다.

---

# 41. 1차 개발 범위

처음부터 모든 기능을 구현하지 않는다.

## Phase 1 — Foundation

```text
Public Site
Admin Login
Admin Dashboard
자격사항 관리
강의 관리
기관 관리
```

---

## Phase 2 — Education Operations

```text
강의 일정
수강생
출석
자료
실적
AfterSchool Engine 연결
```

---

## Phase 3 — Content

```text
콘텐츠 CMS
SNS Automation
Insights
Prompt Library
```

---

## Phase 4 — AI

```text
Agent Manager
AKM-You
LLM Wiki
AI Workflow
```

---

## Phase 5 — YouDefine AI OS

최종적으로:

```text
YouDefine Control Center
        │
        ├─ Education
        ├─ Business
        ├─ Content
        ├─ Automation
        ├─ Agents
        └─ Knowledge
```

를 통합 운영한다.

---

# 42. 최종 서비스 개념

YouDefine 홈페이지는 단순한 홈페이지 CMS가 아니다.

최종 구조는:

# YouDefine Digital HQ

이다.

```text
PUBLIC WEBSITE
       ↕
YouDefine Control Center
       ↕
────────────────────────────
Education
AfterSchool
Lectures
Content
SNS
Agent
AKM-You
LLM Wiki
Business
────────────────────────────
       ↕
YouDefine AI OS
```

즉,

**보여주는 홈페이지 + 운영 시스템 + AI 시스템**

을 하나의 구조로 통합한다.