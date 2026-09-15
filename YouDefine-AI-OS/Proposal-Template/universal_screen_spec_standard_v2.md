# 범용 앱 기획 표준 v2.0 — Screen Specification

# 범용 앱 기획 표준 — 적용 등급 체계

> 이 문서는 특정 방법론이나 조직 규모에 종속되지 않는다. 프로젝트 특성에 따라 필요한 섹션만 활성화한다.

## 적용 등급

| 등급 | 표기 | 의미 | 적용 원칙 |
|---|---|---|---|
| Required | **[R]** | 모든 프로젝트 필수 | 반드시 작성 |
| Recommended | **[REC]** | 대부분 프로젝트 권장 | 제외 시 이유 기록 권장 |
| Conditional | **[C]** | 조건 충족 시 필수 | 해당 기능/위험이 있으면 활성화 |
| Enterprise / Regulated | **[E]** | 대기업·공공·규제 산업 | 조직 정책/법규에 따라 활성화 |

## 프로젝트 프로파일

아래 항목으로 활성화 범위를 먼저 결정한다.

| 항목 | 선택 |
|---|---|
| 규모 | Prototype / Small / Medium / Large / Enterprise |
| 제품 | B2C / B2B / B2G / Internal |
| 플랫폼 | iOS / Android / Web / PWA / Desktop / 기타 |
| 사용자 | 일반 / 아동·청소년 / 교직원 / 기업 / 공공 / 기타 |
| 데이터 민감도 | Low / Moderate / High / Restricted |
| 인증 | 없음 / 일반 / MFA / SSO / Enterprise IAM |
| 결제 | 없음 / 일회성 / 구독 / Marketplace |
| AI | 없음 / 보조 / 생성형 AI / Agent / 고위험 의사결정 지원 |
| 위치·카메라·마이크 | 없음 / 있음 |
| 외부 연동 | 없음 / 일반 API / 핵심 업무 연동 |
| 규제 | 일반 / 개인정보 / 금융 / 의료 / 교육 / 공공 / 기타 |
| 가용성 중요도 | 일반 / 중요 / Mission-critical |
| 다국가 서비스 | 아니오 / 예 |

## 권장 활성화 프로파일

| 프로젝트 | 기본 활성화 |
|---|---|
| Prototype / PoC | [R] 중심 |
| Small MVP | [R] + 핵심 [REC] |
| 일반 상용 앱 | [R] + [REC] + 해당 [C] |
| B2B / SaaS | 위 항목 + 운영·권한·감사·SLA |
| AI 앱 | 위 항목 + AI Governance |
| 공공/대기업/규제 산업 | [R]+[REC]+[C]+필요 [E] |

> **Tailoring Rule:** 작성하지 않는 [R] 항목은 원칙적으로 허용하지 않는다. [REC]/[C]/[E] 항목을 제외할 경우 `N/A`와 사유를 남기면 문서 감사성과 인수인계 품질이 높아진다.

---

# 범용 Screen Spec 활성화 규칙

## 화면별 적용 등급

| 항목 | 등급 | 조건 |
|---|---|---|
| 목적/진입/종료/Navigation | [R] | 항상 |
| UI 요소/State/Validation | [R] | 항상 |
| Loading/Empty/Error | [R] | 데이터/비동기 화면 |
| API/Data Mapping | [C] | 서버/외부 데이터 사용 |
| Responsive/Adaptive | [C] | 다중 화면 크기 지원 |
| Accessibility | [R] | 항상 |
| Analytics | [REC] | 제품 지표 측정 시 |
| Offline | [C] | 네트워크 의존 앱 |
| Permission | [C] | OS 권한 사용 |
| Deep Link | [C] | 외부 진입 지원 |
| Security/Privacy | [C] | 인증·민감정보·개인정보 |
| AI State | [C] | AI 기능 |
| Audit/Approval | [E] | 공공·대기업·규제 산업 |

## 화면 Definition of Ready

- [ ] Screen ID가 고유하다.
- [ ] 연결 Requirement가 있다.
- [ ] 목적과 Primary Task가 명확하다.
- [ ] 진입/종료/Back 동작이 정의됐다.
- [ ] 핵심 UI 요소와 상태가 정의됐다.
- [ ] Validation/Business Rule이 연결됐다.
- [ ] 비동기 처리의 Loading/Empty/Error가 정의됐다.
- [ ] 접근성 요구가 정의됐다.
- [ ] 필요한 API/Data/Event가 연결됐다.
- [ ] QA가 기대 결과를 판정할 수 있다.

## 화면 Definition of Done

- [ ] 디자인과 Spec 불일치가 없다.
- [ ] 모든 State가 구현됐다.
- [ ] Keyboard/Screen Reader/Focus를 검증했다.
- [ ] 지원 Viewport/Device에서 검증했다.
- [ ] Error/Offline/Permission 예외를 검증했다.
- [ ] Analytics가 정의대로 발생한다.
- [ ] 보안/개인정보 노출을 검토했다.
- [ ] 연결 Test Case가 통과했다.

## 화면 변경 영향 분석

화면 변경 시 아래 연결 항목을 함께 검토한다.

| 변경 대상 | 영향 확인 |
|---|---|
| Requirement | 범위/Acceptance Criteria |
| Flow | 진입·종료·분기 |
| Component | Design System |
| API | Request/Response/Error |
| Data | 저장/삭제/동기화 |
| Analytics | Event/Property |
| Accessibility | Focus/Semantics/Contrast |
| QA | Test Case/Regression |
| Store/Legal | 정책/동의/권한 |

---
## Screen Specification Core Template

> Screen Specification / UI Specification  
> 목적: 제품 화면의 **구조, 콘텐츠, 상태, 인터랙션, 데이터, 예외 처리, 반응형 동작, 접근성, 분석 이벤트**를 개발·QA 가능한 수준으로 정의한다.

---

## 0. 문서 관리 정보

| 항목 | 내용 |
|---|---|
| 프로젝트명 |  |
| 문서 ID | SCREEN-SPEC-001 |
| 버전 | v2.0 |
| 작성자 |  |
| 작성일 | YYYY-MM-DD |
| 최종 수정일 | YYYY-MM-DD |
| 상태 | Draft / Review / Approved |
| 관련 PRD | PRD-001 |
| Design | Figma URL |
| Prototype | URL |
| API Spec | URL |
| QA 문서 | URL |

### 0.1 변경 이력

| 버전 | 날짜 | 작성자 | 변경 내용 | 승인자 |
|---|---|---|---|---|
| v0.1 |  |  | 최초 작성 |  |

---

# 1. Screen Inventory

| Screen ID | 화면명 | 플랫폼 | Depth | Parent | 인증 | 핵심 목적 | 관련 Requirement |
|---|---|---|---:|---|:---:|---|---|
| SCR-001 | Splash | App | 0 | - | N | 초기화 | REQ-001 |
| SCR-010 | Login | App/Web | 1 | SCR-001 | N | 로그인 | REQ-010 |
| SCR-020 | Home | App/Web | 1 | - | Y | 핵심 진입 | REQ-020 |

---

# 2. 화면 ID 규칙

권장 형식:

```text
SCR-[DOMAIN]-[NUMBER]
```

예:

```text
SCR-AUTH-001   로그인
SCR-HOME-001   홈
SCR-SEARCH-001 검색
SCR-SEARCH-002 검색 결과
SCR-MY-001     마이페이지
```

UI 요소:

```text
[Screen ID]-UI-[Number]

SCR-AUTH-001-UI-01
SCR-AUTH-001-UI-02
```

---

# 3. 화면 상세 정의

아래 블록을 **화면마다 복제**하여 사용한다.

---

## SCR-XXX-000 — [화면명]

### 3.1 기본 정보

| 항목 | 정의 |
|---|---|
| Screen ID | SCR-XXX-000 |
| 화면명 |  |
| 목적 |  |
| 사용자 | USER-01 |
| 플랫폼 | iOS / Android / Mobile Web / Desktop Web |
| Depth |  |
| Parent Screen |  |
| 진입 Screen |  |
| 다음 Screen |  |
| 인증 필요 | Y / N |
| 권한 필요 |  |
| 관련 Requirement | REQ-000 |
| 관련 Feature | FEAT-000 |
| 관련 Flow | FLOW-000 |
| 관련 API | API-000 |
| 관련 Event | EVT-000 |
| Figma |  |

---

## 3.2 화면 목적

> 이 화면에서 사용자가 달성해야 하는 핵심 목적을 한 문장으로 작성한다.

**Primary Task**

- 

**Secondary Task**

- 

**완료 기준**

- 

---

## 3.3 진입 조건

### Entry Point

- 
- 

### Pre-condition

- 로그인 상태:
- 사용자 Role:
- 필수 데이터:
- 권한:
- 네트워크:
- 이전 단계 완료 여부:

### Deep Link

- Scheme/URL:
- 인증 필요 시 처리:
- 잘못된 Link 처리:

---

## 3.4 종료 및 Navigation

| 사용자 행동 | 결과 | Destination |
|---|---|---|
| Back |  | SCR-000 |
| Close |  | SCR-000 |
| Primary CTA |  | SCR-000 |
| Secondary CTA |  | SCR-000 |

### Back 정책

- Native Back:
- Browser Back:
- Gesture Back:
- 입력값 존재 시:
- 저장되지 않은 변경사항 존재 시:

---

# 4. Wireframe / Layout

```text
┌──────────────────────────────────┐
│ App Bar                          │
│ ←              Screen Title      │
├──────────────────────────────────┤
│                                  │
│ Content                          │
│                                  │
│                                  │
├──────────────────────────────────┤
│ Primary CTA                      │
└──────────────────────────────────┘
```

### Layout 설명

- Header:
- Navigation:
- Content:
- Sticky 영역:
- Footer:
- Safe Area:
- Scroll 영역:
- Keyboard 표시 시:
- 최소/최대 콘텐츠 높이:

---

# 5. UI 요소 정의

| UI ID | 요소명 | Component | 표시 조건 | 기본값 | 동작 | 상태 | 비고 |
|---|---|---|---|---|---|---|---|
| UI-01 | Back | Icon Button | 항상 | - | 이전 화면 | Default |  |
| UI-02 | Title | Text | 항상 | - | 없음 | Default |  |
| UI-03 | Input | Text Field | 항상 | Empty | 입력 | 여러 상태 |  |
| UI-04 | CTA | Button | 조건부 | Disabled | 실행 | 여러 상태 |  |

---

# 6. UI Component 상세

## UI-01 — [요소명]

### 기본 속성

- Component:
- Variant:
- Label:
- Placeholder:
- Icon:
- Default value:
- Required:
- Read only:
- Max length:
- Min length:
- Keyboard type:
- Input format:

### 표시 조건

```text
IF ...
THEN ...
ELSE ...
```

### Interaction

```text
Tap / Click
→
시스템 처리
→
결과
```

### 연결 항목

- Requirement:
- API:
- Event:
- Error:
- Destination Screen:

---

# 7. Component State

모든 인터랙티브 요소는 가능한 상태를 정의한다.

## 7.1 Button

- Default
- Hover
- Focus
- Pressed
- Disabled
- Loading

## 7.2 Input

- Empty
- Focus
- Filled
- Error
- Success
- Disabled
- Read-only

## 7.3 Content

- Loading
- Loaded
- Empty
- Partial
- Error
- Offline
- Skeleton

## 7.4 Selection

- Selected
- Unselected
- Indeterminate
- Disabled

---

# 8. 화면 상태(State) 정의

> 정상 상태만 설계하지 않는다.

| State ID | 상태 | Trigger | 화면 표시 | 사용자 Action | 시스템 처리 |
|---|---|---|---|---|---|
| ST-01 | Initial | 최초 진입 |  |  |  |
| ST-02 | Loading | API 요청 | Skeleton | Cancel | 요청 |
| ST-03 | Success | 성공 | Content |  |  |
| ST-04 | Empty | 결과 0건 | Empty UI | Retry/Create |  |
| ST-05 | Error | API 실패 | Error UI | Retry | 재요청 |
| ST-06 | Offline | Network 없음 | Offline UI | Retry | 연결 확인 |
| ST-07 | Permission | 권한 없음 | 안내 UI | Settings | OS 설정 |
| ST-08 | Expired | Session 만료 | Login 안내 | Login | 인증 |

---

# 9. Validation 규칙

| VAL ID | 대상 | 조건 | Validation 시점 | 오류 메시지 | CTA 상태 |
|---|---|---|---|---|---|
| VAL-001 | Email | 형식 오류 | Blur/Submit | 올바른 이메일을 입력해 주세요. | Disabled |

### Validation 원칙

- 입력 전 오류를 표시하지 않는다.
- 가능한 경우 오류 원인과 해결 방법을 함께 제공한다.
- 색상만으로 Error를 표현하지 않는다.
- 서버 Validation과 Client Validation 충돌 시 서버 기준을 따른다.

---

# 10. Business Rules

| BR ID | 조건 | 시스템 동작 | 화면 영향 |
|---|---|---|---|
| BR-001 |  |  |  |

예:

```text
IF 사용자 Role = Admin
THEN 관리 버튼 노출
ELSE 미노출
```

---

# 11. API 연동

## 11.1 API 목록

| API ID | Method | Endpoint | Trigger | Loading | Success | Error |
|---|---|---|---|---|---|---|
| API-001 | GET | /items | 화면 진입 | Skeleton | List | Error |

## 11.2 Request

```json
{
}
```

## 11.3 Response Mapping

| Response Field | UI 요소 | 변환 규칙 | Null 처리 |
|---|---|---|---|
| title | UI-02 | 그대로 표시 | "-" |
| imageUrl | UI-05 | 이미지 | Placeholder |

## 11.4 Error Mapping

| HTTP / Code | 상황 | 사용자 메시지 | UI 처리 | Retry |
|---|---|---|---|:---:|
| 400 | 입력 오류 |  |  | N |
| 401 | 인증 만료 | 다시 로그인해 주세요. | Login 이동 | N |
| 403 | 권한 없음 | 접근 권한이 없습니다. | Error | N |
| 404 | 없음 | 요청한 정보를 찾을 수 없습니다. | Empty/Error | N |
| 429 | 요청 과다 | 잠시 후 다시 시도해 주세요. | Error | Y |
| 500 | 서버 오류 | 문제가 발생했습니다. | Error | Y |

---

# 12. 데이터 및 Local State

| Data | Source | 저장 위치 | 갱신 시점 | 만료 | 개인정보 |
|---|---|---|---|---|:---:|
|  | API | Memory/Local/DB |  |  |  |

### 상태 유지 정책

- 화면 재진입:
- 앱 Background → Foreground:
- Rotation / Resize:
- Browser Refresh:
- Tab 전환:
- Logout:
- Cache 만료:

---

# 13. Interaction Specification

## 13.1 Tap / Click

- 단일 클릭:
- 중복 클릭:
- Debounce:
- Disabled:
- Loading 중 클릭:

## 13.2 Scroll

- 방향:
- Infinite Scroll:
- Pagination:
- Pull to Refresh:
- Sticky:
- Scroll 위치 복원:

## 13.3 Gesture

- Swipe:
- Long Press:
- Drag:
- Pinch:
- Back Gesture:

## 13.4 Keyboard

- Tab Order:
- Enter:
- Escape:
- Arrow Key:
- Shortcut:

---

# 14. Modal / Dialog / Bottom Sheet

| ID | 유형 | Trigger | 내용 | 닫기 방식 | Backdrop | 결과 |
|---|---|---|---|---|---|---|
| MOD-001 | Dialog |  |  | X/CTA |  |  |

필수 정의:

- Open 조건
- Close 조건
- Back 동작
- Outside Click
- Escape
- Focus Trap
- Primary CTA
- Secondary CTA
- Destructive Action
- Loading

---

# 15. Toast / Snackbar / Alert

| ID | Type | Trigger | Message | Duration | Action |
|---|---|---|---|---|---|
| MSG-001 | Toast | 저장 성공 | 저장되었습니다. |  |  |

### Message 원칙

- 결과를 명확히 표현한다.
- 사용자가 해야 할 행동이 있으면 명시한다.
- 기술적 오류 코드만 노출하지 않는다.

---

# 16. Empty State

### 상황

- 최초 데이터 없음
- 검색 결과 없음
- 필터 결과 없음
- 사용자 생성 콘텐츠 없음

### 정의

- 제목:
- 설명:
- Illustration/Icon:
- Primary CTA:
- Secondary CTA:
- Help Link:

---

# 17. Loading State

- Spinner / Skeleton / Progress:
- 최소 노출 시간:
- Timeout:
- 취소 가능 여부:
- 중복 요청 방지:
- Background 작업 여부:
- Progress 수치 제공 여부:

---

# 18. Error State

## 오류 유형

- Validation Error
- Network Error
- Server Error
- Permission Error
- Authentication Error
- Business Rule Error
- Unknown Error

## Error UI

- Title:
- Message:
- Retry:
- Back:
- Support:
- Error ID 노출 여부:

---

# 19. Offline UX

- Offline 감지:
- 기존 Cache 표시 여부:
- 쓰기 작업 Queue:
- 재연결 시 Sync:
- 충돌 해결:
- Offline Banner:
- Retry:

---

# 20. Permission UX

| Permission | 요청 Trigger | Pre-prompt | 거부 시 | 재요청 | 설정 이동 |
|---|---|---|---|---|---|
| Camera |  |  |  |  |  |
| Location |  |  |  |  |  |
| Notification |  |  |  |  |  |

원칙:

- 기능을 사용하려는 시점에 요청한다.
- 권한이 필요한 이유를 설명한다.
- 거부해도 가능한 대체 흐름을 제공한다.

---

# 21. Responsive / Adaptive Specification

## 21.1 Breakpoint

| Mode | Width | Layout | Navigation |
|---|---|---|---|
| Compact |  | 1 Column | Bottom Nav |
| Medium |  | 1–2 Column | Nav Rail |
| Expanded |  | Multi Column | Sidebar |

> 실제 breakpoint 값은 프로젝트 Design System과 플랫폼 가이드에 따라 결정한다.

## 21.2 화면 변화 규칙

| 요소 | Compact | Medium | Expanded |
|---|---|---|---|
| Navigation |  |  |  |
| Content |  |  |  |
| Modal |  |  |  |
| CTA |  |  |  |

## 21.3 Orientation

- Portrait:
- Landscape:

## 21.4 Foldable / Resizable

- Window Resize:
- Fold/Hinge:
- Multi-window:
- 상태 보존:

---

# 22. Accessibility Specification

## 22.1 Semantics

| UI ID | Role | Accessible Name | Description | State |
|---|---|---|---|---|
| UI-01 | Button | 뒤로 | 이전 화면으로 이동 |  |

## 22.2 Keyboard / Focus

- Focus order:
- Initial focus:
- Focus indicator:
- Modal focus trap:
- Focus return:
- Skip navigation:

## 22.3 Screen Reader

- Heading 구조:
- Label:
- Hint:
- Dynamic content announce:
- Error announce:
- Loading announce:

## 22.4 Visual

- Contrast:
- Text Scaling:
- Zoom:
- Color independence:
- Reduced Motion:
- Dark Mode:
- High Contrast:

## 22.5 Touch

- Touch Target:
- 요소 간 간격:
- Gesture 대체 동작:

---

# 23. Content / UX Writing

| UI ID | 유형 | 문구 | 조건 | 비고 |
|---|---|---|---|---|
| UI-01 | Button | 계속 |  |  |
| UI-02 | Error | 다시 시도해 주세요. | 실패 |  |

### 문구 정책

- 버튼은 행동을 나타내는 동사를 우선한다.
- 오류 메시지는 문제 + 해결 행동을 제시한다.
- 동일 개념에는 동일 용어를 사용한다.
- 플랫폼별 용어를 일관되게 유지한다.

---

# 24. Analytics Event

| Event ID | Event Name | Trigger | Properties | KPI |
|---|---|---|---|---|
| EVT-001 | screen_view | 화면 노출 | screen_id | KPI-001 |
| EVT-002 | primary_cta_click | CTA 클릭 | screen_id, user_type | KPI-001 |

### Event 원칙

- 화면 조회
- 핵심 CTA
- 성공
- 실패
- 취소
- 전환
- 이탈 원인

을 중심으로 설계한다.

---

# 25. Logging / Monitoring

- Client Error Log:
- API Error:
- Crash:
- Performance:
- User ID 익명화:
- 개인정보 제외:
- Correlation ID:
- Alert 조건:

---

# 26. Security / Privacy

화면 단위 검토:

- 화면에 민감정보가 노출되는가?
- Screenshot 제한이 필요한가?
- Clipboard 제한이 필요한가?
- 민감정보 Masking이 필요한가?
- 인증 만료 시 어떻게 처리하는가?
- 권한 없는 사용자가 URL/Deep Link로 접근할 수 있는가?
- 로그에 개인정보가 남는가?
- 외부 AI/API로 전송되는 데이터가 있는가?

---

# 27. AI 화면 추가 규격 — 해당 시

## AI Generation State

```text
Idle
→ Input
→ Generating
→ Success
→ Edit / Regenerate / Accept
```

예외:

```text
Generating
├── Timeout
├── Safety Block
├── Invalid Output
├── Network Error
└── User Cancel
```

### 정의 항목

- Prompt/Input:
- 생성 Trigger:
- Generating UI:
- 예상 대기 UX:
- Cancel:
- Retry:
- Regenerate:
- Edit:
- Accept:
- Copy:
- Save:
- Feedback:
- Safety Message:
- 개인정보 경고:
- AI 생성 표시:
- 출처/근거 표시:

---

# 28. Animation / Motion

| ID | Trigger | 대상 | Motion | Duration | Reduced Motion |
|---|---|---|---|---|---|
| MOT-001 |  |  |  |  |  |

원칙:

- 장식보다 상태 변화 이해를 돕는 목적으로 사용한다.
- Reduced Motion 설정을 고려한다.
- 중요한 작업 완료를 Animation에만 의존해 표현하지 않는다.

---

# 29. QA Test Matrix

| TC ID | Requirement | Screen | 조건 | 행동 | 기대 결과 | 우선순위 |
|---|---|---|---|---|---|---|
| TC-001 | REQ-001 | SCR-001 | 정상 | CTA 클릭 | 다음 화면 이동 | P0 |

필수 Test 범주:

- Happy Path
- Boundary
- Validation
- Empty
- Loading
- Error
- Offline
- Permission
- Authentication
- Role/Authorization
- Accessibility
- Responsive
- Analytics
- Deep Link
- Back Navigation
- Duplicate Action

---

# 30. 화면 완료 체크리스트

## 기획

- [ ] Screen ID 지정
- [ ] 목적 정의
- [ ] 진입/종료 조건
- [ ] 관련 Requirement 연결
- [ ] User Flow 연결
- [ ] Business Rule 정의
- [ ] Validation 정의

## UI/UX

- [ ] Wireframe
- [ ] Design System 적용
- [ ] Component State
- [ ] Loading
- [ ] Empty
- [ ] Error
- [ ] Offline
- [ ] Permission
- [ ] Responsive/Adaptive
- [ ] Dark Mode 필요 여부
- [ ] Accessibility

## 개발

- [ ] API 정의
- [ ] Response Mapping
- [ ] Error Mapping
- [ ] Local State
- [ ] Cache
- [ ] Deep Link
- [ ] Analytics
- [ ] Security

## QA

- [ ] Acceptance Criteria
- [ ] Test Case
- [ ] Device/Browser
- [ ] Accessibility QA
- [ ] Analytics QA

---

# 31. 화면 단위 Traceability

```text
Product Goal
   ↓
Requirement
   ↓
Feature
   ↓
User Flow
   ↓
Screen
   ↓
UI Component
   ↓
Business Rule
   ↓
API / Data
   ↓
Analytics Event
   ↓
Acceptance Criteria
   ↓
Test Case
```

### 예

```text
PG-001
 ↓
REQ-012
 ↓
FEAT-004
 ↓
FLOW-003
 ↓
SCR-SEARCH-002
 ↓
UI-05
 ↓
BR-008
 ↓
API-SEARCH-001
 ↓
EVT-SEARCH-003
 ↓
AC-012-04
 ↓
TC-045
```

---

# Appendix A. 화면 정의서 권장 작성 순서

```text
01. Screen Inventory
02. Screen ID
03. 화면 목적
04. Entry / Exit
05. Wireframe
06. UI Component
07. Component State
08. Business Rule
09. Validation
10. Loading / Empty / Error
11. API / Data Mapping
12. Interaction
13. Responsive / Adaptive
14. Accessibility
15. Analytics
16. Security / Privacy
17. Acceptance Criteria
18. QA Test Case
```

---

# Appendix B. 최소 화면 상태 체크

모든 주요 화면에서 아래 질문에 답할 수 있어야 한다.

1. 처음 들어오면 무엇이 보이는가?
2. 데이터 로딩 중에는 무엇이 보이는가?
3. 데이터가 있으면 무엇이 보이는가?
4. 데이터가 없으면 무엇이 보이는가?
5. 오류가 발생하면 무엇이 보이는가?
6. 인터넷이 끊기면 어떻게 되는가?
7. 권한이 없으면 어떻게 되는가?
8. 로그인 세션이 만료되면 어떻게 되는가?
9. 사용자가 연속 클릭하면 어떻게 되는가?
10. 뒤로 가면 데이터가 유지되는가?
11. 작은 화면과 큰 화면에서 어떻게 변하는가?
12. 키보드와 스크린리더로 사용할 수 있는가?
13. 어떤 Analytics Event가 발생하는가?
14. 어떤 API가 호출되는가?
15. 어떤 Test Case로 검증하는가?
