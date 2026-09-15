# YouDefine Notion Template Production Standard v3.0

> **Production Edition · Single Source of Truth**
>
> 목적: 이 문서만 전달해도 사람 또는 AI 제작자가 동일한 논리 구조·정보 구조·UI/UX 원칙을 가진 Notion 템플릿을 재현할 수 있도록 하는 제작 표준.
>
> 기준: 기존 `노션 용도별 템플릿 제작 가이드`의 7대 원칙과 7종 템플릿 분류를 보존하고, Notion 공식 도움말의 현재 기능 체계를 반영해 확장한다.
>
> 브랜드: **YouDefine by You쌤융합교육원**
>
> Version: **3.0 · Production Edition**
>
> 작성 기준일: **2026-08-09**

---

# 0. 이 문서의 합격 기준

이 문서는 “Notion을 설명하는 글”이 아니다.

최종 합격 기준은 하나다.

> **제작자 A, 제작자 B, AI Agent가 이 문서만 보고 제작해도 핵심 데이터 구조와 사용자 흐름이 동일하게 나와야 한다.**

따라서 모든 기능은 가능한 한 다음 6개 블록으로 명세한다.

| 블록 | 질문 |
|---|---|
| WHY | 왜 필요한가? |
| BUILD | 어디서 무엇을 만드는가? |
| SPEC | 정확한 설정값은 무엇인가? |
| DESIGN | 사용자에게 어떻게 보여야 하는가? |
| TEST | 무엇을 검증해야 하는가? |
| PASS | 완료 판정 기준은 무엇인가? |

---

# 1. Source of Truth 규칙

## 1.1 원본에서 보존하는 핵심 철학

1. All-in-One
2. 연 → 월 → 주 → 일 시간축
3. 목표와 실행의 연결
4. 루틴 내장
5. 회고 내장
6. 온보딩 내장
7. 모듈화·단계화

## 1.2 공식 기능과 디자인 표준을 구분한다

### NOTION OFFICIAL
Notion이 실제 제공하는 기능 및 제약.

### YOUDEFINE STANDARD
이 문서에서 채택한 DB·UX·디자인·상품 설계 규칙.

### BLUEPRINT
특정 템플릿에 적용한 실제 구현값.

이 세 가지를 섞지 않는다.

---

# 2. Four-Layer Architecture

```text
LAYER 1 · PRODUCT
사용자 / 문제 / 가치 / Workflow

          ↓

LAYER 2 · DATA
Database / Property / Relation / Rollup / Formula

          ↓

LAYER 3 · EXPERIENCE
View / Filter / Sort / Group / Template / Button / Navigation

          ↓

LAYER 4 · DESIGN
Hierarchy / Density / Spacing / Color / Icon / Mobile / Empty State
```

디자인은 DATA와 EXPERIENCE가 결정된 뒤 적용한다.

---

# 3. Product Definition Canvas

템플릿 제작 전에 아래 8개 항목을 반드시 작성한다.

| 항목 | 작성 내용 |
|---|---|
| Template ID | 예: BP01 |
| Template Name | Daily Planner |
| Primary User | 핵심 사용자 |
| Core Problem | 해결할 문제 |
| Opening Moment | 언제 이 페이지를 여는가 |
| Primary Action | 가장 많이 하는 행동 |
| Success Signal | 사용자가 얻어야 할 결과 |
| Complexity | Lite / Standard / Pro |

예시:

```text
Template ID     BP01
Name            Daily Planner
Primary User    종이 다이어리에서 Notion으로 이동하는 사용자
Opening Moment  하루를 시작할 때
Primary Action  오늘 할 일 확인·추가·완료
Success Signal  5초 이내 오늘의 다음 행동 파악
Complexity      Lite
```

---

# 4. Core Domain Model

Personal/Productivity 계열의 기본 모델:

```text
GOAL
  │
  ├── KEY RESULT
  │
  └── PROJECT
         │
         └── TASK

DAY
 ├── TASK
 ├── HABIT LOG
 └── DAILY LOG

RESOURCE
   ↓
NOTE
   ↓
PROJECT

REVIEW
 ├── WEEKLY
 └── MONTHLY
```

## 핵심 원칙

- Goal은 방향이다.
- Key Result는 목표 달성 여부를 판단하는 측정 기준이다.
- Project는 종료 조건이 있는 결과 단위다.
- Task는 실제 행동 단위다.
- Habit은 반복 행동의 정의다.
- Habit Log는 특정 날짜의 수행 기록이다.
- Resource는 외부 입력이다.
- Note는 가공된 지식이다.
- Review는 데이터와 경험을 다시 의사결정으로 변환한다.

---

# 5. Database Registry

모든 Master DB에 고유 ID를 부여한다.

| DB ID | DB 이름 | 역할 | Core 여부 |
|---|---|---|---|
| DB-GOL | Goals | 목표 | Core |
| DB-KR | Key Results | 측정 결과 | Pro |
| DB-PRJ | Projects | 프로젝트 | Core |
| DB-TSK | Tasks | 실행 | Core |
| DB-DAY | Daily Log | 일일 기록 | Standard |
| DB-HBT | Habits | 습관 정의 | Standard |
| DB-HLG | Habit Log | 습관 수행 기록 | Standard |
| DB-NOT | Notes | 가공 지식 | Pro |
| DB-RES | Resources | 자료 인박스 | Pro |
| DB-REV | Reviews | 회고 | Standard |
| DB-CUS | Customers | 고객 | Business |
| DB-PRO | Products | 상품 | Business |
| DB-SAL | Sales | 거래 | Business |
| DB-CNT | Content | 콘텐츠 | Business |
| DB-PAR | Participants | 참가자 | Community |
| DB-CUR | Curriculum | 커리큘럼 | Community |
| DB-SUB | Submissions | 인증/제출 | Community |

---

# 6. Naming Convention

## 6.1 Master DB

영문 또는 한글 중 하나로 통일한다.

권장 Production 이름:

```text
Goals
Key Results
Projects
Tasks
Daily Log
Habits
Habit Log
Notes
Resources
Reviews
```

사용자용 Dashboard의 View 이름은 자연스러운 한글을 사용해도 된다.

```text
🔥 오늘 할 일
📅 이번 주
🎯 진행 중 목표
📥 인박스
```

## 6.2 Property

짧고 의미가 분명해야 한다.

나쁜 예:
`업무와 관련되어 있는 프로젝트`

좋은 예:
`Project`

## 6.3 내부 관리 Property

사용자에게 노출할 필요가 없는 계산 필드는 명확히 구분한다.

권장:

```text
_calc Progress
_calc Overdue
_sys Created
```

단, 최종 사용자 경험을 해친다면 접두어 대신 Layout에서 숨긴다.

---

# 7. Schema Dictionary — Goals

## DB-GOL · Goals

### WHY
사용자가 장기 방향을 정의하고 Project와 KR을 연결하기 위한 최상위 전략 DB.

### SPEC

| Property | Type | Required | Default/Options | Relation | User UI |
|---|---|---:|---|---|---|
| 목표 | Title | O | — | — | Show |
| 상태 | Status | O | 계획/진행/완료/보류 | — | Show |
| 영역 | Select | O | Work/Life/Growth | — | Show |
| 기간 | Date | O | Date range 권장 | — | Show |
| Projects | Relation | O | 제한 없음 | DB-PRJ | Show |
| Key Results | Relation | Pro | 제한 없음 | DB-KR | Show |
| 비전 | Text | 선택 | — | — | Detail |
| 진행률 | Formula/Rollup 전략 | 선택 | Blueprint별 결정 | — | Show |
| _sys Created | Created time | 자동 | — | — | Hide |

### RELATION
Goals 1 : N Projects  
Goals 1 : N Key Results

### DESIGN
Goal 카드에는 최대 4개 정보만 우선 노출:

```text
목표명
상태
기간
진행률
```

### PASS
- Goal 페이지에서 연결 Project를 확인할 수 있다.
- 진행 중 Goal만 별도 View로 필터링할 수 있다.
- Goal 카드가 관리용 속성으로 과밀하지 않다.

---

# 8. Schema Dictionary — Key Results

## DB-KR · Key Results

### WHY
“목표를 달성했다”를 감정이 아니라 측정 가능한 결과로 판단한다.

| Property | Type | Required | 설명 |
|---|---|---:|---|
| 핵심결과 | Title | O | 측정할 결과 |
| Goal | Relation | O | 상위 목표 |
| 시작값 | Number | 선택 | baseline |
| 목표값 | Number | O | target |
| 현재값 | Number | O | current |
| 단위 | Select/Text | 선택 | %, 회, 명, 원 등 |
| 진행률 | Formula | O | 현재값 대비 목표값 |
| 상태 | Status | O | 계획/진행/완료 |

### DATA RULE

목표값이 0인 구조를 허용하지 않는다.

진행률은 0~100% 범위를 넘길 경우 UX 정책을 정한다.

권장:
- 계산값은 실제값 유지
- 표시용 Progress는 최대 100%로 제한

---

# 9. Schema Dictionary — Projects

## DB-PRJ · Projects

| Property | Type | Required | Default/Options | Relation |
|---|---|---:|---|---|
| 프로젝트 | Title | O | — | — |
| 상태 | Status | O | 계획/진행/완료/보류 | — |
| 기간 | Date | O | 시작~마감 | — |
| Goal | Relation | 권장 | 1 page 권장 | DB-GOL |
| Tasks | Relation | O | unlimited | DB-TSK |
| 우선순위 | Select | 선택 | P1/P2/P3 | — |
| 진행률 | 계산 | 선택 | Blueprint 결정 | — |
| 설명 | Text | 선택 | — | — |
| _sys Created | Created time | 자동 | — | — |

### CARDINALITY

```text
Goal 1 ───── N Project
Project 1 ── N Task
```

Project가 여러 Goal에 기여하는 사용 사례가 핵심이라면 N:M으로 변경할 수 있다. 그러나 기본 Personal OS에서는 인지부하를 줄이기 위해 Project → Goal을 1개로 제한하는 것을 권장한다.

---

# 10. Schema Dictionary — Tasks

## DB-TSK · Tasks

| Property | Type | Required | Options/Rule | Relation |
|---|---|---:|---|---|
| 업무 | Title | O | — | — |
| 상태 | Status | O | 할 일/진행/완료 | — |
| 날짜 | Date | 권장 | 실행일 또는 마감 | — |
| 우선순위 | Select | O | P1/P2/P3 | — |
| 시간블록 | Select | 선택 | 오전/오후/저녁 | — |
| Project | Relation | 권장 | 1 page | DB-PRJ |
| 예상시간 | Number | 선택 | 분 단위 권장 | — |
| 실제시간 | Number | 선택 | 분 단위 권장 | — |
| 메모 | Text | 선택 | — | — |
| _sys Created | Created time | 자동 | — | — |

### UX RULE

Task 생성 시 필수 입력을 과도하게 요구하지 않는다.

Quick Capture의 최소 입력:

```text
업무명
날짜
```

나머지는 상세 페이지에서 보완 가능해야 한다.

---

# 11. Schema Dictionary — Habits / Habit Log

## DB-HBT · Habits

| Property | Type |
|---|---|
| 습관 | Title |
| 활성 | Checkbox/Status |
| 목표빈도 | Number |
| 요일 | Multi-select |
| 영역 | Select |
| Logs | Relation → DB-HLG |

## DB-HLG · Habit Log

| Property | Type |
|---|---|
| 기록 | Title |
| 날짜 | Date |
| Habit | Relation → DB-HBT |
| 완료 | Checkbox |
| 메모 | Text |

### WHY
“습관 정의”와 “매일의 실행 기록”을 분리해야 장기 통계와 구조 변경이 쉬워진다.

---

# 12. Knowledge Schema

## DB-RES · Resources

```text
자료명       Title
출처         Select
URL          URL
상태         Status
Topic        Multi-select
Notes        Relation → DB-NOT
추가일       Created time
```

상태:

```text
Inbox
정리 중
활용
Archive
```

## DB-NOT · Notes

```text
노트         Title
요약         Text
Topic        Multi-select
Resources    Relation → DB-RES
Projects     Relation → DB-PRJ
상태         Status
```

### 핵심 UX

Resource를 많이 저장하는 것이 목표가 아니다.

```text
CAPTURE → PROCESS → CONNECT → USE
```

가 목표다.

---

# 13. Relation Standard

Notion 공식 기능상 Relation은 다른 DB 페이지를 연결한다.

## YouDefine 규칙

관계는 “있으면 멋져 보이기 때문에” 만들지 않는다.

다음 질문 중 하나에 YES일 때 만든다.

1. 상위/하위 관계가 필요한가?
2. 한 엔터티에서 다른 엔터티의 상세 정보로 이동해야 하는가?
3. 집계가 필요한가?
4. 동일 정보를 중복 입력하지 않기 위해 필요한가?

### 표준 Relation Map

```text
DB-GOL Goals
 ├── DB-KR Key Results
 └── DB-PRJ Projects
       └── DB-TSK Tasks

DB-HBT Habits
 └── DB-HLG Habit Log

DB-RES Resources
 └── DB-NOT Notes
       └── DB-PRJ Projects
```

---

# 14. Relation Direction Rule

### 1-way
역방향에서 탐색할 이유가 없을 때.

### 2-way
양쪽 DB 모두에서 상대 항목을 탐색하거나 집계해야 할 때.

### Page limit
관계의 도메인 규칙이 1개라면 `1개 페이지` 제한을 고려한다.

예:

```text
Task → Project       1
Project → Goal       1
Project → Tasks      N
Goal → Projects      N
```

---

# 15. Rollup Standard

Rollup은 Relation을 통해 연결된 데이터의 속성을 집계한다.

대표 용도:

```text
Task 개수
총 예상시간
최근 날짜
최초 날짜
숫자 합계
평균
```

## HARD RULE

Rollup → Rollup 의존 체인을 만들지 않는다.

Notion 공식 제약 때문에 Rollup을 다시 Rollup할 수 없다.

따라서 목표 진행률 모델은 설계 단계에서 계산 경로를 먼저 확정해야 한다.

---

# 16. Progress Architecture

진행률은 “예쁘게 보이는 바”가 아니라 비즈니스 규칙이다.

## Strategy A · Task completion

```text
Project Progress
= 완료 Task / 전체 Task
```

적합:
- 프로젝트 관리
- 업무 관리

## Strategy B · Key Result

```text
Goal Progress
= KR 진행률의 집계
```

적합:
- 목표 관리
- OKR 계열

## Strategy C · Manual

사용자가 직접 진행률 입력.

적합:
- 단순 템플릿
- 계산 복잡도를 낮춰야 하는 Lite 제품

### STANDARD

Goal 진행률을 단순 Project 개수로 계산하는 것을 기본값으로 삼지 않는다.

**Goal = KR 기반**, **Project = Task 기반**을 Pro Blueprint의 기본 모델로 채택한다.

---

# 17. Formula Library Registry

| Formula ID | 이름 | 적용 DB | 목적 |
|---|---|---|---|
| F-KR-001 | KR Progress | Key Results | 목표 대비 현재값 |
| F-DATE-001 | D-Day | Tasks/Projects | 마감 상태 |
| F-DATE-002 | Overdue | Tasks | 지연 판단 |
| F-TIME-001 | Variance | Tasks | 예상/실제 차이 |
| F-DATE-003 | Quarter | Goals | 분기 분류 |
| F-UI-001 | Progress Label | Goals/Projects | 사용자 표시 |

> 실제 Formula는 공식 Formula Editor의 현재 구문과 속성명을 기준으로 입력 후 검증한다. 속성명이 달라지면 수식도 수정해야 한다.

---

# 18. Formula Spec Template

각 Formula는 다음 양식으로 기록한다.

```text
FORMULA ID:
NAME:
DATABASE:
INPUT PROPERTIES:
OUTPUT TYPE:
NULL BEHAVIOR:
EDGE CASE:
FORMULA:
TEST CASE 1:
TEST CASE 2:
PASS:
```

### 예: KR Progress 논리

```text
FORMULA ID       F-KR-001
INPUT            시작값 / 현재값 / 목표값
OUTPUT           Number 또는 Percent
RULE             목표값과 시작값이 같으면 예외 처리
LOWER BOUND      UX 정책에 따라 0
DISPLAY CAP      필요 시 100%
```

수식 자체는 Production workspace에서 속성명을 확정한 후 공식 Formula Editor에서 검증한 값을 Source of Truth로 저장한다.

---

# 19. View Registry

| View ID | 이름 | Source | Layout | 위치 |
|---|---|---|---|---|
| V-TSK-001 | 오늘 할 일 | Tasks | List | HOME |
| V-TSK-002 | 이번 주 | Tasks | Calendar | HOME |
| V-TSK-003 | 업무 보드 | Tasks | Board | Tasks |
| V-PRJ-001 | 진행 프로젝트 | Projects | Gallery | HOME |
| V-GOL-001 | 진행 목표 | Goals | Gallery | HOME |
| V-RES-001 | Inbox | Resources | List | Knowledge |
| V-REV-001 | 최근 회고 | Reviews | List | Review |

---

# 20. View Specification Standard

## V-TSK-001 · 오늘 할 일

```text
SOURCE       DB-TSK
LAYOUT       List
PURPOSE      오늘 행동 결정

FILTER
날짜 = Today
AND
상태 ≠ 완료

SORT
1. 우선순위
2. 날짜

VISIBLE
업무
우선순위
Project
시간블록

HIDDEN
_sys Created
내부 계산 Property

LOCATION
HOME > TODAY

EMPTY STATE
"오늘 등록된 할 일이 없습니다."

MOBILE
HOME 첫 핵심 View 유지
```

### PASS

- 어제 Task가 표시되지 않는다.
- 완료 Task가 표시되지 않는다.
- 새 Task를 추가하면 오늘 View에 즉시 나타난다.

---

# 21. V-TSK-002 · 이번 주

```text
SOURCE       DB-TSK
LAYOUT       Calendar
DATE         날짜
PURPOSE      주간 일정 인식

FILTER
현재 주간 범위

VISIBLE
업무
상태
Project
```

Calendar에서 카드 정보가 과밀하면 상태 또는 Project 중 하나만 우선 표시한다.

---

# 22. V-TSK-003 · 업무 보드

```text
SOURCE       DB-TSK
LAYOUT       Board
GROUP        상태

GROUP ORDER
할 일
진행
완료

SORT
우선순위
```

완료 그룹은 Dashboard에서는 숨기고 Master Tasks 페이지에서는 유지할 수 있다.

---

# 23. Dashboard UX Architecture

Dashboard의 목적은 “모든 정보를 보여주는 것”이 아니다.

**다음 행동을 빠르게 결정시키는 것**이다.

## Information Priority

```text
1 ORIENTATION
오늘 날짜 / 현재 Focus

2 ACTION
오늘 할 일 / Quick Add

3 AWARENESS
이번 주 일정 / 루틴

4 DIRECTION
Goals / Projects

5 REFLECTION
Review

6 REFERENCE
Notes / Resources
```

---

# 24. HOME Wireframe · Desktop

```text
┌──────────────────────────────────────────────┐
│ YOUDEFINE · MY OS                            │
│ 오늘에 집중하고 중요한 목표에 연결합니다.   │
├──────────────────────────────────────────────┤
│ TODAY · DATE          │ THIS WEEK FOCUS      │
├───────────────────────┼──────────────────────┤
│ TODAY TASKS           │ QUICK ACTION         │
│                       │ + Task               │
│ V-TSK-001             │ + Note               │
│                       │ + Daily Log          │
│                       ├──────────────────────┤
│                       │ HABITS               │
├───────────────────────┴──────────────────────┤
│ THIS WEEK · V-TSK-002                        │
├───────────────────────┬──────────────────────┤
│ ACTIVE GOALS          │ ACTIVE PROJECTS      │
├───────────────────────┴──────────────────────┤
│ REVIEW                                       │
├──────────────────────────────────────────────┤
│ LIBRARY · Notes · Resources · Archive        │
└──────────────────────────────────────────────┘
```

---

# 25. HOME Wireframe · Mobile

```text
YOUDEFINE · MY OS

TODAY
────────────
Today Tasks

+ TASK
+ NOTE

HABITS
────────────

THIS WEEK
────────────

PROJECTS
────────────

GOALS
────────────

REVIEW

LIBRARY
```

### Mobile Rule

Desktop 2열의 시각적 균형보다 모바일의 행동 순서를 우선한다.

---

# 26. UI Density Standard

## LOW DENSITY
초보자 / Daily / Mobile 중심.

- 한 View당 표시 속성 2~4개
- Callout 최소
- 큰 섹션 간격
- Quick Action 강조

## MEDIUM
Project / Goal.

- 표시 속성 3~5개
- 2열 제한적 사용
- 관리 정보는 Detail Page로 이동

## HIGH
CRM / Sales / 운영.

- Table 중심
- 정보 밀도 증가 가능
- 단, Dashboard와 Admin 화면을 분리

---

# 27. Spacing System

Notion은 CSS 디자인 툴이 아니므로 픽셀 단위 토큰을 강제하지 않는다.

대신 블록 단위 Rhythm을 사용한다.

```text
S · 동일 섹션 내부
M · View와 설명 사이
L · 주요 섹션 사이
XL · Dashboard 영역 전환
```

실행 규칙:

- Heading 바로 아래 불필요한 Divider 금지.
- Divider는 “영역 전환”에만 사용.
- 빈 줄을 장식 목적으로 과도하게 쌓지 않는다.
- 같은 레벨 섹션의 간격을 일관되게 유지한다.

---

# 28. Typography Hierarchy

Notion 기본 Typography 안에서 계층을 만든다.

```text
PAGE TITLE
  ↓
H1 · 핵심 영역
  ↓
H2 · 기능 섹션
  ↓
H3 · 세부 설명
  ↓
BODY
  ↓
CAPTION / 안내
```

금지:
- 모든 제목을 H1
- Bold + Color + Emoji 동시 과다 사용
- 섹션 제목마다 서로 다른 문법

---

# 29. Color System

색은 상태와 중요도를 전달해야 한다.

```text
NEUTRAL   일반 정보
PRIMARY   핵심 행동/브랜드
SUCCESS   완료
WARNING   주의/마감 임박
DANGER    오류/지연
INFO      참고
```

### Rule
강한 Accent는 한 화면 1~2개.

같은 의미는 항상 같은 색.

---

# 30. Icon System

아이콘은 탐색을 돕는다.

권장 Semantic Set:

```text
🎯 Goal
📁 Project
✓ Task
🔁 Habit
📝 Note
📚 Resource
🔍 Review
⚙ Settings
```

아이콘이 없어도 의미가 전달되는 이름을 먼저 작성한다.

---

# 31. CTA Hierarchy

## Primary
가장 자주 하는 행동.

```text
+ Task
```

## Secondary

```text
+ Note
Daily Log
```

## Tertiary

```text
Archive
Settings
```

Primary CTA를 여러 개 만들지 않는다.

---

# 32. Empty State Standard

빈 View는 오류처럼 보이면 안 된다.

나쁜 Empty State:
`No data`

좋은 Empty State:

```text
오늘 등록된 할 일이 없습니다.
필요하면 + Task로 첫 업무를 추가하세요.
```

Knowledge Inbox:

```text
아직 저장한 자료가 없습니다.
읽거나 다시 활용할 자료를 이곳에 모아보세요.
```

---

# 33. Progressive Disclosure

초보 사용자에게 모든 Property를 한 번에 보여주지 않는다.

```text
DASHBOARD
핵심 정보

↓ 클릭

DATABASE PAGE
실행 정보

↓ 상세

DETAIL / ADMIN
관리 정보
```

이는 UI를 단순하게 유지하는 핵심 원칙이다.

---

# 34. Database Page Layout Standard

중요 속성:

```text
상태
날짜
상위 Relation
```

관리 속성:

```text
Created
Last edited
내부 Formula
```

사용자에게 자주 필요한 속성은 위로, 시스템 속성은 아래/숨김 영역으로 보낸다.

Layout은 DB 전체 페이지 경험에 영향을 주므로 특정 View만 생각하고 설계하지 않는다.

---

# 35. Template Registry

| Template ID | DB | 이름 | 용도 |
|---|---|---|---|
| T-TSK-001 | Tasks | 기본 업무 | Task 생성 |
| T-DAY-001 | Daily Log | Daily Journal | 일일 기록 |
| T-REV-001 | Reviews | Weekly Review | 주간 회고 |
| T-REV-002 | Reviews | Monthly Review | 월간 회고 |
| T-NOT-001 | Notes | Knowledge Note | 지식 정리 |

---

# 36. T-DAY-001 · Daily Journal

```text
# 오늘의 Focus

## 오늘 가장 중요한 일

## 잘한 것

## 어려웠던 것

## 배운 것

## 내일의 첫 행동
```

반복 기록이 필요하면 Database Template의 반복 설정을 검토한다.

---

# 37. Weekly Review Template

```text
# Weekly Review

## 이번 주 Wins

## 완료한 중요한 일

## 막힌 것

## 배운 것

## 다음 주에 멈출 것

## 다음 주 핵심 목표

## 다음 주 첫 행동
```

Review는 감상문이 아니라 다음 행동을 바꾸는 장치다.

---

# 38. Button Registry

| Button ID | Label | Action |
|---|---|---|
| B-001 | + Task | Tasks에 페이지 추가 |
| B-002 | + Note | Notes에 페이지 추가 |
| B-003 | Daily Log | Daily Log 생성 |
| B-004 | Complete | 상태 변경 |
| B-005 | Weekly Review | 회고 생성 |

버튼은 결과가 이름에서 예측되어야 한다.

---

# 39. Automation Decision Tree

반복 기능을 넣기 전에 결정한다.

```text
Q1. 사용자가 클릭해야 하는가?
YES → Button 검토

Q2. 일정 주기로 새 페이지가 필요한가?
YES → Recurring Database Template 검토

Q3. DB 속성 변경이 Trigger인가?
YES → Database Automation 검토

Q4. 단순 계산인가?
YES → Formula 검토
```

자동화로 해결할 수 있다고 해서 자동화부터 쓰지 않는다.

---

# 40. Onboarding Architecture

```text
START HERE

01 · 이 템플릿이 해결하는 문제
02 · 3분 시작하기
03 · Dashboard 지도
04 · 첫 Goal 만들기
05 · Project 연결
06 · Task 추가
07 · Routine
08 · Review
09 · FAQ
10 · Reset / Sample 삭제
```

---

# 41. Three-Minute Activation

초기 사용자는 3개 행동만 수행한다.

```text
1. 샘플 Goal 확인
2. 내 Goal 1개 생성
3. 오늘 Task 1개 생성
```

첫 세션에서 모든 기능을 가르치지 않는다.

---

# 42. Sample Data Standard

샘플은 기능을 설명해야 한다.

```text
GOAL
AI 활용 역량 높이기

KR
AI 실습 프로젝트 3개 완성

PROJECT
생성형 AI 실습 프로젝트

TASKS
ChatGPT 활용 강의 듣기
프롬프트 정리하기
실습 결과 기록하기
```

샘플은 사용자가 Relation 흐름을 눈으로 이해하도록 서로 연결한다.

---

# 43. Blueprint Format

7개 템플릿은 모두 동일한 형식을 따른다.

```text
A PRODUCT
B DATABASE
C RELATION
D VIEW
E DASHBOARD
F TEMPLATE/BUTTON
G DESIGN
H MOBILE
I SAMPLE
J QA
```

---

# 44. BP01 · Daily Planner

## A PRODUCT

```text
Target        종이 다이어리 → Notion 전환 사용자
Moment        아침 / 업무 시작 전
Primary       오늘 할 일 확인
Success       5초 안에 다음 행동 결정
Complexity    Lite
```

## B DATABASE

필수:
- DB-TSK Tasks

권장:
- DB-DAY Daily Log

## C RELATION

Lite에서는 Relation을 강제하지 않는다.

Pro 확장 시:
`Tasks → Projects`

## D VIEW

- V-TSK-001 오늘
- V-TSK-002 이번 주
- 완료
- 예정

## E DASHBOARD

```text
TODAY
QUICK ADD
THIS WEEK
DAILY LOG
```

## F AUTOMATION

- + Task 버튼
- Daily Log 반복 Template 선택 가능

## G DESIGN

Low Density.

## H MOBILE

Today → +Task → Week 순.

## I SAMPLE

오늘 Task 3건.

## J PASS

사용자가 Dashboard 진입 후 5초 이내 오늘 할 일을 찾을 수 있다.

---

# 45. BP02 · Goal System

## A PRODUCT
연간/분기 목표를 실행으로 연결.

## B DATABASE

- Goals
- Key Results
- Projects
- Tasks

## C RELATION

```text
Goal
├─ Key Results
└─ Projects
    └─ Tasks
```

## D VIEW

```text
Active Goals
By Area
Quarter
Completed
```

## E PROGRESS

Goal = KR 기반  
Project = Task 기반

## F DESIGN

Goal Gallery에는:
`목표 / 상태 / 기간 / 진행률`

## PASS

Goal을 열었을 때 “어떻게 측정하고 무엇을 실행하는지” 모두 확인 가능.

---

# 46. BP03 · Project Manager

## DATABASE

```text
Projects
Tasks
Meeting Notes(optional)
```

## VIEW

```text
Project Board
This Week
Timeline
By Project
Completed
```

## UX

Dashboard는 업무 실행 중심.  
Admin View는 전체 Table 중심.

## PASS

회의에서 나온 Task가 Project와 연결되고 이번 주 View에 나타난다.

---

# 47. BP04 · Habit Tracker

## DATABASE

```text
Habits
Habit Log
```

## FLOW

```text
Habit 정의
   ↓
오늘 실행
   ↓
Habit Log
   ↓
주간 확인
   ↓
Review
```

## UX

오늘 기록 생성이 1~2번의 상호작용 안에 끝나도록 설계.

## PASS

습관 이름 변경 후 과거 기록이 끊어지지 않는다.

---

# 48. BP05 · Second Brain

## DATABASE

```text
Resources
Notes
Projects
```

## FLOW

```text
CAPTURE
↓
PROCESS
↓
CONNECT
↓
USE
```

## VIEW

```text
Inbox
Processing
By Topic
Recent
Used in Project
```

## PASS

저장한 자료가 Project/Note로 연결되지 않은 채 무한히 쌓이지 않도록 Inbox 처리 흐름이 있다.

---

# 49. BP06 · Business OS

## DATABASE

```text
Customers
Products
Sales
Content
Projects(optional)
Tasks(optional)
```

## RELATION

```text
Customer ─ Sales ─ Product

Content ─ Product
```

## UX LAYERS

```text
OWNER DASHBOARD
매출 / 고객 / 오늘 업무

OPERATIONS
CRM / Sales / Content

ADMIN
Master DB
```

## PASS

하나의 거래에서 고객과 상품을 모두 추적할 수 있다.

---

# 50. BP07 · Challenge OS

## DATABASE

```text
Participants
Curriculum
Submissions
```

## RELATION

```text
Participant
    ↓
Submission
    ↓
Curriculum/Mission
```

## VIEW

```text
Participants
This Week Mission
Submission Gallery
Missing Submission
```

## PASS

운영자가 “누가 어떤 미션을 인증했는가?”를 즉시 확인할 수 있다.

---

# 51. Free / Paid Architecture

```text
FREE
BP01 Daily Planner Lite

BASIC
Daily + Goal + Project

PRO
Goal + Project + Daily
+ Habit + Knowledge + Review

BUSINESS
PRO
+ CRM + Sales + Content

COMMUNITY
Challenge OS
```

기능을 일부러 복잡하게 만들어 상위 상품을 만들지 않는다.

상위 상품은 **더 넓은 Workflow**를 제공해야 한다.

---

# 52. QA Matrix

## DATA QA

- [ ] 중복 Master DB 없음
- [ ] Property Type 정확
- [ ] Relation 방향 정확
- [ ] Page limit 적절
- [ ] Rollup dependency 정상
- [ ] Rollup → Rollup 없음
- [ ] Formula edge case 확인
- [ ] 샘플 Relation 정상

## UX QA

- [ ] 첫 행동 5초 이내 인식
- [ ] Primary CTA 1개
- [ ] Quick Capture 간단
- [ ] Empty State 존재
- [ ] Detail로 점진적 공개
- [ ] Master DB가 HOME을 지배하지 않음

## DESIGN QA

- [ ] 제목 계층 일관
- [ ] 색 의미 일관
- [ ] Icon 의미 일관
- [ ] 섹션 간 Rhythm 일관
- [ ] 과도한 Callout 없음
- [ ] View Property 과밀 없음

## MOBILE QA

- [ ] Today가 먼저 보임
- [ ] CTA 접근 가능
- [ ] 핵심 Table이 가로 스크롤에 의존하지 않음
- [ ] 2열 구조가 모바일 흐름을 깨지 않음
- [ ] 장식 Cover가 핵심 행동을 밀어내지 않음

---

# 53. Clone QA

반드시 복제본에서 테스트한다.

```text
01 Duplicate
02 HOME 열기
03 Sample 확인
04 Goal 생성
05 Project 생성
06 Relation 연결
07 Task 생성
08 Today View 확인
09 완료 처리
10 Progress 확인
11 Template 생성
12 Button 실행
13 Mobile 확인
14 Sample 삭제
15 빈 상태 확인
```

### PASS
샘플 데이터를 지워도 시스템이 깨지지 않는다.

---

# 54. Failure Catalogue

## F01 · DB Explosion
증상: 오늘/이번주/완료마다 DB가 따로 있음.  
수정: Master DB 1개 + View.

## F02 · Property Explosion
증상: Task 입력 시 10개 이상 필드가 보임.  
수정: Quick Capture와 Detail 분리.

## F03 · Relation Web
증상: 모든 DB가 모든 DB와 연결됨.  
수정: 도메인 질문이 없는 Relation 삭제.

## F04 · Dashboard Warehouse
증상: HOME에 모든 Master Table 표시.  
수정: 목적별 Linked View만 노출.

## F05 · Emoji Noise
증상: 모든 줄에 Emoji.  
수정: Navigation/Section 의미에만 사용.

## F06 · Automation Theatre
증상: 단순한 작업을 불필요하게 자동화.  
수정: Formula → Template → Button → Automation 순으로 단순 해법 우선.

## F07 · Empty Template
증상: 복제 직후 아무것도 없어 사용법을 모름.  
수정: 연결된 Sample Data + START HERE.

---

# 55. Build SOP

```text
PHASE 01 DEFINE
Product Canvas 작성

PHASE 02 MODEL
Entity / Relation 설계

PHASE 03 SCHEMA
DB / Property Dictionary 작성

PHASE 04 BUILD
Master DB 생성

PHASE 05 CONNECT
Relation 설정

PHASE 06 CALCULATE
Rollup / Formula

PHASE 07 SEED
Sample Data

PHASE 08 VIEW
Filter / Sort / Group

PHASE 09 EXPERIENCE
Template / Button / Automation

PHASE 10 DASHBOARD
Information Architecture 조립

PHASE 11 DESIGN
Hierarchy / Density / Color / Icon

PHASE 12 ONBOARD
START HERE

PHASE 13 QA
Data / UX / Design / Mobile

PHASE 14 CLONE
복제 환경 검수

PHASE 15 RELEASE
배포
```

---

# 56. Build Sheet Template

새 템플릿을 만들 때 아래를 복제해 작성한다.

```text
[PRODUCT]
ID:
NAME:
TARGET:
PROBLEM:
OPENING MOMENT:
PRIMARY ACTION:
SUCCESS:

[DATABASE]
DB:
PROPERTY:
TYPE:
REQUIRED:
DEFAULT:

[RELATION]
SOURCE:
TARGET:
DIRECTION:
CARDINALITY:
PAGE LIMIT:

[CALCULATION]
ROLLUP:
FORMULA:
DEPENDENCY:
EDGE CASE:

[VIEW]
ID:
SOURCE:
LAYOUT:
FILTER:
SORT:
GROUP:
VISIBLE:
HIDDEN:

[UX]
PRIMARY CTA:
EMPTY STATE:
ONBOARDING:

[DESIGN]
DENSITY:
HIERARCHY:
ICON:
COLOR ROLE:

[MOBILE]
STACK ORDER:
HIDE:
KEEP:

[QA]
DATA:
UX:
MOBILE:
CLONE:

[PASS]
```

---

# 57. AI Agent Handoff Protocol

AI에게 템플릿 제작을 맡길 경우 다음 순서를 강제한다.

```text
1. Product Canvas를 먼저 출력한다.
2. Entity/Relation Map을 출력한다.
3. DB Registry를 출력한다.
4. Property Dictionary를 출력한다.
5. Relation을 검증한다.
6. Rollup/Formula 의존성을 검증한다.
7. View Registry를 작성한다.
8. Dashboard Wireframe을 작성한다.
9. Mobile Stack을 작성한다.
10. QA 결과를 작성한다.
11. PASS 전에는 "완성"이라고 선언하지 않는다.
```

AI는 불확실한 Notion 기능이나 메뉴명을 추측하지 않는다.  
현재 UI 또는 공식 도움말로 검증되지 않은 기능은 `VERIFY`로 표시한다.

---

# 58. Production Release Gate

다음 5개 Gate를 모두 통과해야 배포 가능하다.

```text
GATE 1 · DATA
Schema / Relation / Calculation

GATE 2 · FUNCTION
View / Template / Button

GATE 3 · UX
Task completion / Navigation / Empty State

GATE 4 · DESIGN
Hierarchy / Density / Mobile

GATE 5 · CLONE
새 환경 복제 테스트
```

하나라도 FAIL이면 Release하지 않는다.

---

# 59. 핵심 제작 원칙

> **DB는 최소로.**
>
> **관계는 이유가 있을 때만.**
>
> **계산은 의존성을 먼저 설계하고.**
>
> **View는 사용자의 질문별로.**
>
> **Dashboard는 데이터 창고가 아니라 의사결정 화면으로.**
>
> **디자인은 장식보다 위계와 행동을 위해.**
>
> **모바일은 축소판이 아니라 별도의 사용 흐름으로.**
>
> **샘플과 온보딩까지가 템플릿이다.**
>
> **복제 테스트를 통과해야 완성이다.**

---

# 60. 공식 검증 체크포인트

Production 제작 시 최신 Notion 공식 도움말에서 다음을 재확인한다.

1. Database Property 타입
2. Relation의 일방향/양방향 및 page limit
3. Rollup 지원 계산과 제약
4. Formula 구문
5. View / Filter / Sort / Group
6. Database Template 및 반복
7. Page Button / Database Button
8. Database Layout
9. Database Automation
10. 플랜별 기능 제한 및 권한

UI와 기능은 변경될 수 있으므로 이 문서는 **설계 표준**, 공식 도움말은 **기능 사실의 Source of Truth**로 사용한다.

---

# 61. Definition of Done

템플릿은 다음 상태일 때만 완성이다.

```text
□ 사용자가 누구인지 명확하다.
□ 핵심 행동이 하나로 정의되어 있다.
□ Master DB가 중복되지 않는다.
□ 모든 Relation에 이유가 있다.
□ 진행률 계산 규칙이 명확하다.
□ View마다 질문/목적이 있다.
□ HOME에서 오늘 행동이 먼저 보인다.
□ Empty State가 있다.
□ Sample Data가 서로 연결되어 있다.
□ START HERE가 있다.
□ Mobile 흐름이 정의되어 있다.
□ Clone QA를 통과했다.
□ 공식 기능과 설계 권장안을 구분했다.
```

---

# 62. 최종 구조

```text
YouDefine Notion Template Production Standard
│
├── PRODUCT STANDARD
│   ├── Product Canvas
│   └── Complexity
│
├── DATA STANDARD
│   ├── DB Registry
│   ├── Schema Dictionary
│   ├── Relation Standard
│   ├── Rollup Standard
│   └── Formula Registry
│
├── EXPERIENCE STANDARD
│   ├── View Registry
│   ├── Dashboard
│   ├── Template
│   ├── Button
│   ├── Automation
│   └── Onboarding
│
├── DESIGN STANDARD
│   ├── Hierarchy
│   ├── Density
│   ├── Spacing
│   ├── Typography
│   ├── Color
│   ├── Icon
│   ├── CTA
│   ├── Empty State
│   └── Mobile
│
├── BLUEPRINTS
│   ├── BP01 Daily Planner
│   ├── BP02 Goal System
│   ├── BP03 Project Manager
│   ├── BP04 Habit Tracker
│   ├── BP05 Second Brain
│   ├── BP06 Business OS
│   └── BP07 Challenge OS
│
└── QUALITY
    ├── Failure Catalogue
    ├── QA Matrix
    ├── Clone Test
    └── Release Gate
```

---

# END

**YouDefine**  
**Notion Template Production Standard**  
**Version 3.0 · Production Edition**  
**by You쌤융합교육원**
