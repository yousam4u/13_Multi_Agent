---
id: harness-engineering
title: 하네스엔지니어링
type: concept
status: confirmed
version: 1.0
updated: 2026-08-08
owner: You쌤
tags: [하네스, 에이전트, 검증, 자동화]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [ontology]
  related: [loop-engineering, multi-agent, harness-vs-loop]
aliases: [harness engineering, 에이전트 하네스, agent harness]
sources:
  - title: "Effective harnesses for long-running agents (Anthropic Engineering)"
    url: https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents
  - title: "Harness design for long-running application development (Anthropic Engineering)"
    url: https://www.anthropic.com/engineering/harness-design-long-running-apps
---

# 하네스엔지니어링 (Harness Engineering)

> **정의** | 하네스엔지니어링은 AI 에이전트가 사람의 개입 없이도 상태를 잃지 않고
> 검증된 결과만 내놓도록, 에이전트를 둘러싼 구조화된 실행 환경(하네스)을 설계하는 방법론이다.

---

## 1. 왜 필요한가

AI 에이전트는 컨텍스트 윈도우가 제한되어 있어, 긴 작업에서 이전 진행 상황을 잊고
같은 일을 반복하거나(중복 실행) 스스로 "다 했다"고 조기 선언하는 실패가 발생한다.
하네스는 이 실패를 **모델 밖의 구조**로 막는다 — 모델을 더 똑똑하게 만드는 것이 아니라,
모델이 실수해도 시스템이 걸러내도록 환경을 설계하는 것이다. (출처: Anthropic, effective-harnesses)

## 2. 핵심 구성요소

Anthropic 공식 문서 두 편이 제시하는 구성요소를 통합하면 4가지다.

| 구성요소 | 역할 | 공식 문서의 예 |
|---|---|---|
| **상태 관리** | 세션이 끊겨도 진행 상황 유지 | 진행 로그 파일, git 커밋, JSON 기능 목록 |
| **작업 구조화** | 큰 작업을 검증 가능한 단위로 분할 | Feature List (`"passes": false` 표시), 한 번에 1기능 |
| **검증 장치** | 에이전트의 자체 평가 편향 차단 | 별도 Evaluator 에이전트, 브라우저 자동화 E2E 테스트 |
| **환경 표준화** | 매 세션 동일한 시작 조건 보장 | `init.sh` 초기화 스크립트, 사전 점검(pre-flight check) |

## 3. 설계 원칙 (공식 문서 기반)

1. **역할 분리** — 생성(Generator)과 평가(Evaluator)를 다른 에이전트로 분리한다.
   자기 작업을 자기가 평가하면 편향이 생기기 때문이다. (harness-design)
2. **완료 기준의 사전 계약** — 작업 시작 전에 성공 기준을 명시적으로 합의한다(Sprint Contract).
   "다 됐다"는 에이전트의 주장이 아니라 기준 통과 여부로 판정한다. (harness-design)
3. **점진적 진전** — 한 번에 하나의 기능만 구현하고, 세션 종료 시 항상 병합 가능한
   깨끗한 상태(clean state)를 유지한다. (effective-harnesses)
4. **단순함 우선** — 가장 단순한 하네스로 시작하고, 실패가 관찰될 때만 장치를 추가한다.
   모델이 좋아지면 불필요해진 장치는 제거한다. (harness-design)

## 4. 실패 모드와 하네스 처방

| 에이전트 실패 모드 | 하네스 처방 |
|---|---|
| 조기 완료 선언 | 기능 목록 구조화 + 테스트 통과 시에만 완료 표시 |
| 세션 간 기억 상실 → 중복 실행 | 진행 로그 + git 기록 + 세션 시작 루틴(상태 파악 먼저) |
| 자체 평가 편향 ("내가 보기엔 잘 됨") | 분리된 평가 에이전트, 실제 사용자 흐름 E2E 검증 |
| 실행 환경 혼란 | init.sh 표준화, 사전 점검 체크 |

## 5. 예시 — 드론 알림장 자동화에 적용

You쌤의 알림장 자동화([[case-drone-notice]])를 하네스로 감싸면:

- **상태 관리**: 오늘 어느 학교 알림장을 이미 보냈는지 발송 로그에 기록 → 중복 발송 원천 차단.
- **작업 구조화**: "요일 확인 → 학교별 생성 → 검수 → 발송"을 단계별 체크 항목으로 분리.
- **검증 장치**: 발송 전 별도 검수 단계에서 날짜·학교명·반 정보가 시간표와 일치하는지 대조.
- **환경 표준화**: 매 실행마다 시간표 원본(SSOT)을 먼저 읽는 시작 루틴 고정.

## 6. 다른 개념과의 관계

- 하네스엔지니어링은 [[loop-engineering]]과 **연관된다**(related) — 루프가 "반복 개선의 흐름"이라면,
  하네스는 그 루프가 안전하게 돌 수 있는 "틀"이다. 상세 비교는 [[harness-vs-loop]] 참조.
- 검증을 별도 에이전트로 분리하는 원칙은 [[multi-agent]] 구조의 출발점이 된다.

---

## 참고 문헌 (공식 문서)

- Anthropic Engineering, [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- Anthropic Engineering, [Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps)
