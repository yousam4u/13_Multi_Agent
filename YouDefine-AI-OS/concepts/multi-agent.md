---
id: multi-agent
title: 멀티에이전트
type: concept
status: confirmed
version: 1.0
updated: 2026-08-08
owner: You쌤
tags: [멀티에이전트, 오케스트레이션, 병렬처리, 에이전트]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [harness-engineering, loop-engineering]
  related: [ontology, double-entry-knowledge]
aliases: [multi-agent, 멀티 에이전트, 다중 에이전트, orchestrator-worker]
sources:
  - title: "How we built our multi-agent research system (Anthropic Engineering)"
    url: https://www.anthropic.com/engineering/multi-agent-research-system
  - title: "Building effective agents (Anthropic Engineering) — orchestrator-workers 패턴"
    url: https://www.anthropic.com/engineering/building-effective-agents
---

# 멀티에이전트 (Multi-Agent)

> **정의** | 멀티에이전트는 리드 에이전트가 작업을 분해해 여러 서브에이전트에게
> 위임하고, 각자 독립된 컨텍스트에서 병렬 수행한 결과를 종합하는
> 오케스트레이터-워커(orchestrator-worker) 구조다.

---

## 1. 구조 — 오케스트레이터와 워커

Anthropic의 리서치 시스템 공식 문서 기준: (multi-agent-research-system)

- **리드 에이전트**: 질문 분석 → 전략 수립 → 서브에이전트 생성·조율 → 최종 종합
- **서브에이전트**: 각자 독립 컨텍스트 윈도우에서 병렬로 특정 작업 수행 → 발견만 반환

성능의 비밀은 단순하다 — **토큰 사용량이 성능 차이의 80%를 설명**한다.
여러 에이전트가 독립 컨텍스트로 병렬 탐색하면 단일 에이전트보다 90.2% 높은 성능을 냈다.

## 2. 언제 쓰고, 언제 쓰지 말아야 하나

| 적합 (good fit) | 부적합 (bad fit) |
|---|---|
| 병렬화 가능한 넓은 탐색 (리서치, 정보 수집) | 모든 에이전트가 같은 맥락을 공유해야 하는 작업 |
| 단일 컨텍스트를 넘는 정보량 | 의존성 높은 작업 (대부분의 코딩) |
| 토큰 비용을 정당화하는 고가치 작업 | 저가치·단순 작업 |

**비용 경고**: 멀티에이전트는 일반 채팅 대비 **약 15배의 토큰**을 쓴다.
[[loop-engineering]]의 "루프는 필요할 때만" 원칙과 동일 — 복잡도는 성과가 입증될 때만 추가한다.

## 3. 설계 원칙 (공식 문서 기반)

1. **위임의 명확화** — 서브에이전트마다 목표·출력 형식·도구·작업 경계를 명시한다.
   모호한 지시는 **중복 작업**을 낳는다 (공식 문서가 명시한 대표 실패 모드).
2. **복잡도별 리소스 배분** — 단순 질문은 에이전트 1개 + 도구 호출 3~10회,
   복잡 리서치만 서브에이전트 10개 이상. 기준이 없으면 과다 생성된다.
3. **도구 설계 최우선** — 도구 설명이 나쁘면 에이전트가 완전히 잘못된 경로로 간다.
4. **넓게 시작, 좁혀가기** — 광범위 질문으로 시작해 점진적으로 초점을 좁힌다.
5. **외부 저장소로 전달 손실 방지** — 서브에이전트 출력을 파일로 저장해
   전달 중 왜곡("telephone game")을 막는다. 우리 시스템의 [[double-entry-knowledge]] 원장이 이 역할.

## 4. 실패 모드와 처방 (발췌)

| 실패 모드 | 처방 |
|---|---|
| 에이전트 과다 생성 | 명시적 리소스 배분 기준 |
| 중복 작업 | 서브에이전트 역할 상세 정의 |
| 무한 검색 | "충분한 정보" 종료 기준 명시 |
| 전달 중 정보 왜곡 | 출력을 외부 파일에 저장 |

이 처방들은 전부 [[harness-engineering]]의 장치다 — 멀티에이전트는
하네스(검증·상태 관리) 없이는 "비싸게 실패하는 시스템"이 된다(depends_on).

## 5. 예시 — 이 문서 시스템 구축이 곧 멀티에이전트 워크플로우

이 프로젝트의 개념 문서 작성 과정을 멀티에이전트로 확장하면:

- **리드**: "개념층 문서 6종을 완성하라" → 문서별 서브에이전트에 위임
- **서브에이전트 A/B/C**: 각자 harness / loop / multi-agent를 병렬 리서치·작성
  (독립 컨텍스트 — 서로의 초안에 오염되지 않음)
- **평가 에이전트**: 검수 체크리스트로 각 초안 검증 ([[harness-engineering]]의 역할 분리)
- **리드**: 관계(relations) 일관성을 대조해 종합, INDEX 갱신

병렬화 가능(문서 간 독립)하고 탐색 폭이 넓어 good fit 조건에 부합한다.

## 6. 다른 개념과의 관계

- [[harness-engineering]]·[[loop-engineering]]에 **의존한다** — 각 서브에이전트는
  자기 루프를 돌고, 전체는 하네스가 조율·검증한다.
- 생성·평가 분리(evaluator-optimizer)를 에이전트 단위로 확장하면 멀티에이전트가 된다.

---

## 참고 문헌 (공식 문서)

- Anthropic Engineering, [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- Anthropic Engineering, [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
