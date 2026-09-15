# 범용 앱 기획 표준 v2.0 — PRD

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
## PRD Core Template

> Product Requirements Document  
> 목적: 제품의 **무엇을(What), 왜(Why), 누구를 위해(Who), 어떤 기준으로 성공이라 판단할지(Success)**를 정의하고, 디자인·개발·QA·운영이 동일한 기준으로 협업할 수 있도록 한다.

---

## 0. 문서 관리 정보

| 항목 | 내용 |
|---|---|
| 프로젝트명 |  |
| 제품/서비스명 |  |
| 문서 ID | PRD-001 |
| 문서 버전 | v2.0 |
| 작성자 |  |
| 작성일 | YYYY-MM-DD |
| 최종 수정일 | YYYY-MM-DD |
| 상태 | Draft / Review / Approved / Deprecated |
| 대상 플랫폼 | iOS / Android / Web / Responsive Web / 기타 |
| 목표 출시 버전 | MVP / Beta / v1.0 / 기타 |
| 관련 문서 | Screen Spec / IA / User Flow / API Spec / Design System / QA Plan |

### 0.1 변경 이력

| 버전 | 날짜 | 작성자 | 변경 내용 | 승인자 |
|---|---|---|---|---|
| v0.1 |  |  | 최초 작성 |  |

---

# 1. Executive Summary

## 1.1 제품 한 줄 정의

> **[핵심 사용자]가 [핵심 문제]를 [핵심 해결 방식]으로 해결할 수 있도록 돕는 [제품 유형]**

예시:

> 교사가 교과·학년·난이도에 맞는 평가 문항을 AI로 빠르게 생성·검토·배포할 수 있도록 돕는 수업지원 웹앱

## 1.2 제품 개요

- 제품명:
- 제품 유형:
- 핵심 사용자:
- 핵심 문제:
- 핵심 해결책:
- 핵심 가치 제안(Value Proposition):
- 수익/운영 모델:
- 목표 출시 시점:
- MVP 범위:

---

# 2. 프로젝트 배경과 문제 정의

## 2.1 추진 배경

- 현재 상황:
- 해결해야 하는 사업적/사용자적 문제:
- 기존 방식의 한계:
- 지금 만들어야 하는 이유:
- 기회 요인:

## 2.2 Problem Statement

> **[사용자]는 [상황]에서 [문제]를 겪고 있다. 그 결과 [부정적 영향]이 발생한다. 현재 대안은 [한계]가 있기 때문에 [새로운 해결 방향]이 필요하다.**

## 2.3 문제 근거(Evidence)

| 근거 ID | 유형 | 근거/데이터 | 출처 | 시사점 |
|---|---|---|---|---|
| EVD-001 | 사용자 인터뷰 |  |  |  |
| EVD-002 | 설문 |  |  |  |
| EVD-003 | 사용 데이터 |  |  |  |
| EVD-004 | 경쟁 분석 |  |  |  |

## 2.4 핵심 가설

| 가설 ID | 가설 | 검증 방법 | 성공 기준 |
|---|---|---|---|
| HYP-001 |  |  |  |

---

# 3. 제품 목표와 성공 기준

## 3.1 Business Goal

- BG-001:
- BG-002:

## 3.2 User Goal

- UG-001:
- UG-002:

## 3.3 Product Goal

- PG-001:
- PG-002:

## 3.4 KPI / Success Metrics

| KPI ID | 지표 | 정의 | 현재값 | 목표값 | 측정 주기 | 데이터 소스 |
|---|---|---|---:|---:|---|---|
| KPI-001 |  |  |  |  |  |  |

### 권장 지표 범주

- Acquisition: 신규 사용자, 가입 전환율
- Activation: 핵심 행동 최초 완료율
- Engagement: DAU/WAU/MAU, 이용 빈도
- Retention: D1/D7/D30 유지율
- Conversion: 구매/신청/완료 전환율
- Quality: 오류율, 성공률, 응답시간
- Satisfaction: CSAT, NPS, 사용자 피드백

## 3.5 Non-Goal

이번 버전에서 **의도적으로 하지 않는 것**을 명시한다.

- NG-001:
- NG-002:

---

# 4. 사용자 정의

## 4.1 사용자 세그먼트

| 사용자 ID | 사용자 유형 | 설명 | 중요도 |
|---|---|---|---|
| USER-01 | Primary User |  | High |
| USER-02 | Secondary User |  | Medium |
| USER-03 | Admin/Operator |  | High |

## 4.2 Persona

### Persona P-01

- 이름/가상 프로필:
- 역할:
- 주요 목표:
- Pain Point:
- 사용 환경:
- 디지털 숙련도:
- 주요 기기:
- 행동 특성:
- 서비스 이용 동기:
- 이용을 방해하는 요인:

## 4.3 Jobs To Be Done

> **When [상황], I want to [동기/행동], so I can [기대 결과].**

| JTBD ID | 상황 | 사용자가 원하는 것 | 기대 결과 |
|---|---|---|---|
| JTBD-001 |  |  |  |

---

# 5. 사용자 여정과 핵심 시나리오

## 5.1 사용자 여정(User Journey)

| 단계 | 사용자 목표 | 행동 | 접점 | 감정/문제 | 제품 기회 |
|---|---|---|---|---|---|
| 인지 |  |  |  |  |  |
| 진입 |  |  |  |  |  |
| 핵심 행동 |  |  |  |  |  |
| 완료 |  |  |  |  |  |
| 재방문 |  |  |  |  |  |

## 5.2 핵심 사용자 시나리오

### Scenario SCN-001

- 사용자:
- 시작 조건:
- 목표:
- 정상 흐름:
  1.
  2.
  3.
- 완료 조건:
- 예외 상황:
- 관련 요구사항:
- 관련 User Flow:
- 관련 Screen ID:

---

# 6. 범위(Scope)와 우선순위

## 6.1 MVP 범위

### In Scope

- 
- 

### Out of Scope

- 
- 

## 6.2 기능 우선순위 — MoSCoW

| Feature ID | 기능 | Must | Should | Could | Won't | 근거 |
|---|---|:---:|:---:|:---:|:---:|---|
| FEAT-001 |  | ✓ |  |  |  |  |

## 6.3 Release Plan

| 기능 | MVP | v1.1 | v2.0 | 비고 |
|---|:---:|:---:|:---:|---|
|  | ✓ |  |  |  |

---

# 7. 정보구조(IA)

## 7.1 전체 메뉴 구조

```text
APP
├── Onboarding
├── Authentication
│   ├── Login
│   └── Sign Up
├── Home
├── Core Feature
│   ├── List
│   └── Detail
├── My
│   ├── Profile
│   └── Settings
└── Support
```

## 7.2 Navigation 정책

- Primary Navigation:
- Secondary Navigation:
- Back 동작:
- Deep Link 정책:
- 인증 필요 화면:
- 역할별 접근 제한:
- 외부 링크 처리:

---

# 8. User Flow

## 8.1 핵심 Flow 목록

| Flow ID | Flow명 | 시작 | 종료 | 관련 사용자 | 관련 Screen |
|---|---|---|---|---|---|
| FLOW-001 |  |  |  |  |  |

## 8.2 Flow 작성 원칙

각 Flow는 다음 상태를 검토한다.

- Happy Path
- Validation Failure
- Empty
- Loading
- Error
- Offline
- Permission Denied
- Authentication Expired
- Duplicate Action
- Cancel / Back
- Retry
- Success

---

# 9. 기능 요구사항

## 9.1 기능 목록

| Requirement ID | Feature ID | 요구사항 | 사용자 | 우선순위 | Screen ID | 상태 |
|---|---|---|---|---|---|---|
| REQ-001 | FEAT-001 |  | USER-01 | Must | SCR-001 | Draft |

## 9.2 상세 기능 요구사항

### REQ-001 — [요구사항명]

**목적**

- 

**User Story**

> As a **[사용자]**, I want to **[행동]**, so that **[가치]**.

**사전 조건**

- 

**Trigger**

- 

**정상 흐름**

1.
2.
3.

**Business Rules**

| Rule ID | 조건 | 시스템 처리 |
|---|---|---|
| BR-001 |  |  |

**Validation**

| Field/Action | 조건 | 메시지/처리 |
|---|---|---|
|  |  |  |

**예외 처리**

- Empty:
- Loading:
- Error:
- Offline:
- Permission Denied:
- Session Expired:
- Duplicate Request:
- Retry:

**Acceptance Criteria**

- [ ] AC-001:
- [ ] AC-002:
- [ ] AC-003:

**연결 항목**

- Flow ID:
- Screen ID:
- API ID:
- Event ID:
- QA/Test Case ID:

---

# 10. 비기능 요구사항(NFR)

## 10.1 성능

| NFR ID | 항목 | 요구 기준 | 측정 방식 |
|---|---|---|---|
| NFR-PERF-001 | 초기 로딩 |  |  |
| NFR-PERF-002 | API 응답 |  |  |

고려 항목:

- 앱 시작 시간
- 화면 전환 속도
- API 응답 시간
- 이미지/미디어 최적화
- 대용량 데이터 처리
- 동시 사용자
- 캐싱

## 10.2 안정성

- Crash-free 기준:
- 네트워크 재시도 정책:
- 데이터 유실 방지:
- 장애 대응:
- 백업/복구:

## 10.3 호환성

- iOS 최소 버전:
- Android 최소 버전:
- 지원 브라우저:
- Desktop 최소 해상도:
- Tablet:
- Foldable:
- Portrait/Landscape:

## 10.4 접근성

목표 준수 수준:

- Web: WCAG 2.2 A / AA / AAA
- Mobile: 플랫폼 접근성 가이드 + 필요한 WCAG 2.2 적용

검토 항목:

- 명도 대비
- Text Scaling
- Touch Target
- Keyboard Navigation
- Focus Order
- Screen Reader
- Accessible Name/Label
- Alternative Text
- 오류 식별
- 색상 외 추가 상태 표현
- Motion Reduction
- Orientation 대응

---

# 11. 개인정보 및 데이터 요구사항

## 11.1 데이터 인벤토리

| DATA ID | 데이터 | 개인정보 여부 | 수집 목적 | 필수 여부 | 저장 위치 | 보관 기간 | 삭제 방식 |
|---|---|:---:|---|:---:|---|---|---|
| DATA-001 |  |  |  |  |  |  |  |

## 11.2 데이터 흐름

```text
User
  ↓
Client App
  ↓
API
  ↓
Database / External Service
```

## 11.3 개인정보 정책

- 수집 최소화:
- 사용자 동의:
- 제3자 제공:
- AI 서비스 제공자 전송 여부:
- 데이터 보관:
- 데이터 삭제:
- 계정 삭제:
- 데이터 Export:
- 로그 내 개인정보:
- 미성년자 관련 정책:

## 11.4 앱스토어 개인정보 표시

### Apple

- App Privacy에 공개해야 하는 데이터:
- 사용자 추적 여부:
- Third-party SDK 데이터:
- 제3자/AI 서비스 공유 여부:

### Google Play

- Data Safety 공개 데이터:
- 데이터 수집:
- 데이터 공유:
- 암호화:
- 삭제 요청:

---

# 12. 보안 요구사항

## 12.1 인증/인가

- 인증 방식:
- 로그인 유지:
- Token 정책:
- 비밀번호 정책:
- MFA:
- Role/Permission:
- Session 만료:
- 탈퇴 후 접근 차단:

## 12.2 보안 체크

- [ ] 전송구간 암호화
- [ ] 민감정보 안전 저장
- [ ] 인증/인가 검증
- [ ] 입력값 검증
- [ ] Rate Limit
- [ ] Secret/API Key 보호
- [ ] 로그 민감정보 제거
- [ ] 취약한 WebView/Deep Link 검토
- [ ] 서버 권한 검증
- [ ] Dependency 보안
- [ ] OWASP ASVS 검토(Web)
- [ ] OWASP MASVS 검토(Mobile)

---

# 13. 외부 연동 및 API

## 13.1 외부 서비스

| EXT ID | 서비스 | 목적 | 데이터 송수신 | 장애 영향 | 대체/Failover |
|---|---|---|---|---|---|
| EXT-001 |  |  |  |  |  |

## 13.2 API 목록

| API ID | Method | Endpoint | 목적 | 관련 Requirement | 관련 Screen |
|---|---|---|---|---|---|
| API-001 | GET | / |  | REQ-001 | SCR-001 |

---

# 14. AI 기능 요구사항 — 해당 시

## 14.1 AI 기능 정의

- AI 기능:
- 모델/서비스:
- 입력 데이터:
- 출력 데이터:
- 사용자 가치:
- 인간 검토 필요 여부:

## 14.2 AI UX 정책

- 생성 중 상태 표시
- 결과가 AI 생성물임을 표시할지 여부
- 재생성
- 수정
- 취소
- 실패
- Timeout
- 부적절 결과
- 불확실성 고지
- 사용자 피드백

## 14.3 AI 안전 및 데이터

- 개인정보 입력 제한:
- 외부 AI 제공자 데이터 전송:
- Prompt Injection 대응:
- 출력 검증:
- 유해 콘텐츠 정책:
- 저작권/출처 정책:
- 로그/학습 사용 여부:
- 인간 검토(Human-in-the-loop):

---

# 15. Analytics 및 이벤트 설계

## 15.1 Event Naming Convention

권장 예:

```text
screen_home_view
signup_start
signup_complete
search_submit
content_view
bookmark_click
purchase_complete
```

## 15.2 Event Dictionary

| Event ID | Event Name | 발생 조건 | Property | KPI | Screen ID |
|---|---|---|---|---|---|
| EVT-001 |  |  |  | KPI-001 | SCR-001 |

---

# 16. 운영 및 관리자 요구사항

## 16.1 Admin 기능

- 사용자 관리
- 콘텐츠 관리
- 신고 관리
- 통계
- 권한 관리
- 공지
- Push
- 로그
- Audit Log

## 16.2 운영 정책

- 고객문의:
- 신고:
- 콘텐츠 검수:
- 계정 정지:
- 환불:
- 장애 공지:
- 데이터 정정:
- 운영 SLA:

---

# 17. 수익화 / 결제 — 해당 시

- 결제 모델:
- 무료/유료 정책:
- Subscription:
- In-App Purchase:
- Web Payment:
- Trial:
- Coupon:
- Refund:
- 결제 실패:
- Restore Purchase:
- 국가/통화:
- 세금/영수증:

---

# 18. 알림 정책

| NOTI ID | 알림 유형 | Trigger | 대상 | Channel | Opt-in | 이동 화면 |
|---|---|---|---|---|---|---|
| NOTI-001 |  |  |  | Push/Email/SMS |  | SCR-000 |

고려 항목:

- Push Permission
- Marketing Consent
- Transactional Notification
- Quiet Hours
- Badge
- Deep Link
- 중복 방지

---

# 19. Design / UX 원칙

## 19.1 UX Principles

1. 핵심 작업은 최소 단계로 완료한다.
2. 시스템 상태를 항상 사용자에게 보여준다.
3. 사용자의 실수를 예방하고 복구 방법을 제공한다.
4. 플랫폼 관습을 존중한다.
5. 동일 기능은 동일한 UI 패턴을 사용한다.
6. 접근성을 기본값으로 설계한다.
7. 모바일·태블릿·웹 환경 변화에 적응한다.

## 19.2 Design System

- Color
- Typography
- Spacing
- Grid
- Radius
- Elevation
- Icon
- Illustration
- Motion
- Component
- Component State
- Responsive Token

---

# 20. QA / Acceptance 계획

## 20.1 QA 범주

- Functional QA
- UI QA
- Cross-device QA
- Browser QA
- Accessibility QA
- Network QA
- Security QA
- Privacy QA
- Analytics QA
- Store Submission QA

## 20.2 Definition of Done

기능은 다음을 모두 만족해야 Done으로 간주한다.

- [ ] Requirement 충족
- [ ] Acceptance Criteria 통과
- [ ] UI Spec 반영
- [ ] Loading/Empty/Error 처리
- [ ] 접근성 검토
- [ ] Analytics Event 검증
- [ ] API Error 처리
- [ ] QA 통과
- [ ] 문서 최신화

---

# 21. 출시 계획

## 21.1 Release Checklist

- [ ] 기능 Freeze
- [ ] 디자인 Freeze
- [ ] QA 완료
- [ ] 개인정보처리방침
- [ ] 이용약관
- [ ] Store Metadata
- [ ] App Privacy / Data Safety
- [ ] Analytics
- [ ] Crash Monitoring
- [ ] Customer Support
- [ ] Rollback Plan
- [ ] Release Notes

## 21.2 Rollout

- Alpha:
- Beta:
- Staged Rollout:
- Production:
- Rollback 기준:

---

# 22. 위험요소 / 의존성 / 의사결정

## 22.1 Risks

| Risk ID | 위험 | 가능성 | 영향 | 대응 |
|---|---|---|---|---|
| RISK-001 |  |  |  |  |

## 22.2 Dependencies

| DEP ID | 의존 대상 | 영향 | 담당자 | 마감 |
|---|---|---|---|---|
| DEP-001 |  |  |  |  |

## 22.3 Decision Log

| DEC ID | 날짜 | 의사결정 | 이유 | 결정자 |
|---|---|---|---|---|
| DEC-001 |  |  |  |  |

---

# 23. 요구사항 추적표(Traceability Matrix)

> 이 표는 PRD와 화면 정의서, 개발, QA를 연결하는 핵심 표다.

| Goal | Requirement | Feature | Flow | Screen | API | Event | Test |
|---|---|---|---|---|---|---|---|
| PG-001 | REQ-001 | FEAT-001 | FLOW-001 | SCR-001 | API-001 | EVT-001 | TC-001 |

---

# 24. Open Questions

| Q ID | 질문 | 담당자 | Due | 상태 | 결정 |
|---|---|---|---|---|---|
| Q-001 |  |  |  | Open |  |

---

# 25. 참고 기준

기획 시 프로젝트 성격에 맞춰 다음 공식 기준을 검토한다.

- Atlassian — Product Requirements / PRD
- W3C — WCAG 2.2
- Apple — Human Interface Guidelines / Accessibility / App Review Guidelines / App Privacy
- Android Developers — App Architecture / Adaptive Layouts
- OWASP — ASVS (Web)
- OWASP — MASVS / MASTG (Mobile)
- Google Play — Data Safety / Developer Program Policies

---

# Appendix A. ID Naming Convention

| 대상 | 형식 | 예시 |
|---|---|---|
| Product Goal | PG-### | PG-001 |
| Evidence | EVD-### | EVD-001 |
| Hypothesis | HYP-### | HYP-001 |
| User | USER-## | USER-01 |
| Persona | P-## | P-01 |
| JTBD | JTBD-### | JTBD-001 |
| Feature | FEAT-### | FEAT-001 |
| Requirement | REQ-### | REQ-001 |
| Business Rule | BR-### | BR-001 |
| Flow | FLOW-### | FLOW-001 |
| Screen | SCR-### | SCR-001 |
| API | API-### | API-001 |
| Event | EVT-### | EVT-001 |
| Data | DATA-### | DATA-001 |
| Test Case | TC-### | TC-001 |
| Decision | DEC-### | DEC-001 |

---

# Appendix B. 권장 작성 순서

```text
01. 문제 정의
    ↓
02. 사용자 정의
    ↓
03. 제품 목표 / KPI
    ↓
04. 핵심 사용자 시나리오
    ↓
05. MVP Scope
    ↓
06. Feature
    ↓
07. Requirements
    ↓
08. IA
    ↓
09. User Flow
    ↓
10. Screen Inventory
    ↓
11. Screen Specification
    ↓
12. API / Data / Analytics
    ↓
13. Prototype
    ↓
14. Usability Test
    ↓
15. QA
    ↓
16. Release
    ↓
17. Measure & Improve
```



# 범용성 강화 부록

## A. [R] Assumptions / Constraints

### Assumptions
| ID | 가정 | 검증 방법 | 틀릴 경우 영향 | Owner |
|---|---|---|---|---|
| ASM-001 |  |  |  |  |

### Constraints
| ID | 제약 | 유형 | 영향 | 대응 |
|---|---|---|---|---|
| CON-001 |  | 기술/일정/예산/법률/플랫폼 |  |  |

## B. [REC] Stakeholder / RACI

| 업무/결정 | Product | Design | Dev | QA | Security | Legal | Ops |
|---|---|---|---|---|---|---|---|
| 요구사항 승인 | A/R | C | C | C | C | C | I |
| 디자인 승인 | A | R | C | C | I | I | I |
| 출시 승인 | A | C | R | R | C | C | R |

> R=Responsible, A=Accountable, C=Consulted, I=Informed. 실제 조직에 맞게 수정한다.

## C. [R] Requirement Quality Gate

각 요구사항은 가능한 한 다음 특성을 만족해야 한다.

- [ ] 필요성(Necessary)
- [ ] 명확성(Unambiguous)
- [ ] 단일성(한 요구사항에 한 핵심 요구)
- [ ] 실현 가능성(Feasible)
- [ ] 검증 가능성(Verifiable)
- [ ] 추적 가능성(Traceable)
- [ ] 우선순위 지정
- [ ] 충돌 없음
- [ ] Acceptance Criteria 존재

### Requirement Review
| REQ ID | Clear | Feasible | Verifiable | Traceable | 승인 |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 |  |  |  |  |  |

## D. [C] Legal / Compliance Matrix

> 법률 자문을 대체하지 않는다. 서비스 국가·산업·사용자에 따라 적용 법규를 확인한다.

| CMP ID | 국가/지역 | 규제/정책 | 적용 이유 | 요구사항 | 증빙 | Owner |
|---|---|---|---|---|---|---|
| CMP-001 |  |  |  |  |  |  |

분리 관리:
1. 법률/규제 요구사항
2. Apple/Google 등 플랫폼·스토어 정책
3. 조직 내부 정책
4. 계약/SLA 요구사항

## E. [C] Internationalization / Localization

- 지원 언어/Locale:
- Time zone:
- 날짜/시간 형식:
- 통화:
- 숫자/단위:
- RTL:
- 문자열 확장 대응:
- 번역 관리:
- 지역별 콘텐츠/법률 차이:
- 지역별 기능 제한:
- 데이터 Residency:

## F. [C/E] Service Level / Operations

| SLO ID | 항목 | 목표 | 측정 | Alert | Owner |
|---|---|---|---|---|---|
| SLO-001 | Availability |  |  |  |  |
| SLO-002 | Latency |  |  |  |  |
| SLO-003 | Error Rate |  |  |  |  |

- SLA/SLO/SLI:
- RTO:
- RPO:
- Incident Severity:
- On-call:
- Escalation:
- Status Page:
- Postmortem:
- Capacity Planning:
- Disaster Recovery:
- Business Continuity:

## G. [C/E] Secure SDLC

보안 요구사항은 제품 기능과 별도로 개발 생명주기에 연결한다.

- Threat Modeling
- Security Requirements
- Secure Design Review
- Secret Management
- Dependency/SBOM 관리
- SAST/DAST/SCA 필요 여부
- Code Review
- Security Test
- Vulnerability Management
- Patch Policy
- Release Security Gate
- Incident Response
- 공급망/Third-party Risk
- OWASP ASVS / MASVS 적용 범위
- NIST SSDF 또는 조직 Secure SDLC 매핑

## H. [C] Data Governance

| DATA ID | Owner | Classification | Purpose | Lawful/Policy Basis | Retention | Access | Deletion |
|---|---|---|---|---|---|---|---|
| DATA-001 |  | Public/Internal/Confidential/Restricted |  |  |  |  |  |

추가 검토:
- Data minimization
- Purpose limitation
- Data lineage
- Data residency
- Encryption
- Access control
- Audit log
- Backup
- Retention/Deletion
- Export/Portability
- Third-party sharing

## I. [C/E] AI Governance

AI 기능이 있으면 다음을 활성화한다.

| AI ID | Use Case | Model | Risk | Human Oversight | Evaluation | Fallback |
|---|---|---|---|---|---|---|
| AI-001 |  |  | Low/Med/High |  |  |  |

### AI 품질
- 정확성/유용성 평가 기준
- Hallucination 허용 범위
- Grounding/RAG 필요 여부
- Prompt/Model Version 관리
- Regression Evaluation
- Latency/Cost Budget
- Failure/Fallback

### AI 안전
- 금지/제한 Use Case
- 입력/출력 필터
- Prompt Injection
- Tool/Agent 권한 최소화
- Human-in-the-loop
- 사용자 고지
- 신고/Feedback
- Incident 대응

### AI 데이터
- 개인정보/기밀정보 입력
- 외부 모델 제공자 전송
- 학습 사용 여부
- Retention
- 모델/데이터 Residency
- 저작권/라이선스/출처

## J. [E] Auditability / Approval Gate

| Gate | 필수 산출물 | 승인자 | 상태 |
|---|---|---|---|
| G0 Discovery | Problem/Evidence |  |  |
| G1 Scope | PRD/MVP |  |  |
| G2 Design | IA/Flow/Screen Spec |  |  |
| G3 Build Ready | API/NFR/Security |  |  |
| G4 Release Ready | QA/Privacy/Store |  |  |
| G5 Post Release | KPI/Incident/Retro |  |  |

## K. [R] Definition of Ready

개발 착수 전:
- [ ] 문제/목표/범위 승인
- [ ] Requirement와 Acceptance Criteria 작성
- [ ] IA/User Flow 연결
- [ ] Screen Spec 준비
- [ ] API/Data 의존성 식별
- [ ] NFR 정의
- [ ] 보안/개인정보 영향 확인
- [ ] Open Question의 Blocking 항목 해소

## L. [R] Traceability 최소 기준

최소 연결 체계:

```text
Goal
→ Requirement
→ Flow
→ Screen
→ Acceptance Criteria
→ Test Case
```

기술/분석이 있는 경우:

```text
Goal
→ Requirement
→ Feature
→ Flow
→ Screen
→ Component
→ API/Data
→ Analytics
→ Acceptance Criteria
→ Test Case
```

## M. Reference Baseline

조직/프로젝트에 맞춰 최신 버전을 확인해 적용한다.

- ISO/IEC/IEEE 29148 — Requirements Engineering
- W3C WCAG 2.2 — Accessibility
- Apple Human Interface Guidelines
- Android Developers — Architecture / Adaptive App Quality
- OWASP ASVS — Web Application Security
- OWASP MASVS / MASTG — Mobile Application Security
- NIST Secure Software Development Framework (SSDF)
- Apple App Review / Privacy requirements
- Google Play Developer Policies / Data Safety
