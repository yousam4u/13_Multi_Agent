---
id: loop-engineering
title: 루프엔지니어링
type: concept
status: confirmed
version: 1.0
updated: 2026-08-08
owner: You쌤
tags: [루프, 에이전트, 피드백, 반복개선]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [harness-engineering]
  related: [multi-agent, harness-vs-loop, ontology]
aliases: [loop engineering, 에이전트 루프, agent loop, 피드백 루프]
sources:
  - title: "Building effective agents (Anthropic Engineering)"
    url: https://www.anthropic.com/engineering/building-effective-agents
  - title: "Building agents with the Claude Agent SDK (Anthropic/Claude Blog)"
    url: https://claude.com/blog/building-agents-with-the-claude-agent-sdk
---

# 루프엔지니어링 (Loop Engineering)

> **정의** | 루프엔지니어링은 AI 에이전트가 "맥락 수집 → 행동 → 검증 → 반복"의
> 피드백 루프를 돌며 결과를 스스로 개선하도록, 루프의 각 단계를 설계하는 방법론이다.

---

## 1. 왜 필요한가

Anthropic 공식 문서는 에이전트를 "루프 안에서 환경 피드백에 따라 도구를 사용하는 LLM"
(LLMs using tools based on environmental feedback in a loop)으로 정의한다. (building-effective-agents)
즉 에이전트의 품질은 모델 자체보다 **루프가 얼마나 잘 설계되었는가**에 달려 있다.
루프 없이 한 번에 답을 내면, 틀려도 고칠 기회가 없다.

## 2. 루프의 4단계 (공식 구조)

공식 문서가 제시하는 에이전트 루프: **gather context → take action → verify work → repeat**. (claude-agent-sdk)

| 단계 | 역할 | 핵심 기법 (공식 문서의 예) |
|---|---|---|
| **① 맥락 수집** (gather context) | 판단에 필요한 정보를 스스로 찾는다 | 에이전트 검색(grep 등), 서브에이전트 병렬 수집, 컨텍스트 압축 |
| **② 행동** (take action) | 실제 작업을 실행한다 | 도구(tools), 스크립트, 코드 생성, MCP 연동 |
| **③ 검증** (verify work) | 결과를 평가하고 오류를 찾는다 | 아래 3-1의 검증 3종 |
| **④ 반복** (repeat) | 검증 결과를 반영해 다시 돈다 | 통과할 때까지 or 기준 도달까지 |

### 2-1. 검증 방법 3종

| 방법 | 쓰는 곳 | 예 |
|---|---|---|
| 규칙 기반 (rules-based) | 명확한 규칙이 있을 때 | 이메일 주소 유효성, 중복 발송 여부 확인 |
| 시각적 (visual feedback) | 화면 결과물일 때 | 렌더링·스크린샷 후 레이아웃 확인 |
| LLM 심판 (LLM as a judge) | 톤·스타일 등 모호한 기준일 때 | 별도 모델이 출력 평가 |

## 3. 설계 원칙 (공식 문서 기반)

1. **루프는 필요할 때만** — 단순 작업은 단일 호출로, 단계가 예측 가능하면 고정 워크플로우로.
   루프(에이전트)는 단계 수를 예측할 수 없는 개방형 문제에만 쓴다. (building-effective-agents)
2. **환경의 실측 피드백** — 매 단계에서 환경으로부터 실제 결과(ground truth)를 받는다.
   에이전트의 짐작이 아니라 도구 실행 결과·테스트 결과가 다음 행동을 결정한다. (building-effective-agents)
3. **생성과 평가의 분리 루프** — evaluator-optimizer 패턴: 한 LLM이 생성하고
   다른 LLM이 평가·피드백을 주며 반복한다. 명확한 평가 기준이 전제 조건. (building-effective-agents)
4. **실패 사례에서 루프를 개선** — 에이전트 개선의 최선책은 출력, 특히 실패 사례를
   자세히 보는 것. 반복되는 실패는 규칙으로, 고칠 수 없는 오류는 새 도구로 해결한다. (claude-agent-sdk)

## 4. 예시 — 알림장 자동화의 루프

[[case-drone-notice]]에 4단계 루프를 적용하면:

```
① 맥락 수집: 오늘 요일 확인 + 시간표 원본 읽기 + 발송 로그 확인
② 행동:     해당 학교 알림장 생성
③ 검증:     규칙 기반 — 날짜·학교명·반이 시간표와 일치? 오늘 이미 발송? (중복 차단)
④ 반복:     불일치 발견 시 ②로 돌아가 수정, 통과 시 발송
```

검증(③)에서 걸러지지 않으면 루프는 "빨리 도는 오류 생산기"가 된다 —
그래서 루프는 검증 틀인 [[harness-engineering]]에 **의존한다**(depends_on).

## 5. 다른 개념과의 관계

- 루프엔지니어링은 [[harness-engineering]]에 **의존한다** — 하네스의 상태 관리·검증 장치가
  없으면 루프의 ③검증 단계가 성립하지 않는다. 상세 비교는 [[harness-vs-loop]] 참조.
- evaluator-optimizer처럼 생성·평가를 여러 에이전트로 나누면 [[multi-agent]] 구조가 된다.

---

## 참고 문헌 (공식 문서)

- Anthropic Engineering, [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- Claude Blog, [Building agents with the Claude Agent SDK](https://claude.com/blog/building-agents-with-the-claude-agent-sdk)
