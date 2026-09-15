---
id: double-entry-knowledge
title: 복식 지식 축적
type: concept
status: confirmed
version: 1.0
updated: 2026-08-08
owner: You쌤
tags: [akm, 지식관리, 복식, 복리, 원장]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [harness-engineering, ontology]
  related: [llm-wiki, loop-engineering]
aliases: [double-entry knowledge, 복식부기 지식관리, AKM 복식 구조, 지식 원장]
sources:
  - title: "AKM — Agent Knowledge Management (DECK6, GitHub)"
    url: https://github.com/DECK6/akm
  - title: "AKM 2주차 — 첫 판단의 재사용과 복리 축적 (dexa.art)"
    url: https://dexa.art/akm2w/
---

# 복식 지식 축적 (Double-Entry Knowledge)

> **정의** | 복식 지식 축적은 복식부기처럼 모든 작업을 실행 원장(무엇을 했나)과
> 지식 원장(무엇을 배웠나)에 동시에 기입하고 둘을 상호 대조해, 작업할수록
> 지식이 복리로 쌓이게 만드는 지식 관리 구조다.

---

## 1. 왜 필요한가

AKM은 "위키는 지식의 지도를 주지만, AKM은 운영체제를 준다"고 말한다 (DECK6/akm).
작업만 하고 판단을 저장하지 않으면 매번 원문부터 다시 읽는다 — 지식이 단리(單利)로도 안 쌓인다.
dexa의 AKM 2주차는 해법을 제시한다: **첫 작업의 판단을 Knowledge로 저장하고,
두 번째 작업이 그것을 선조회(先照會)한 뒤 새 조건만 결합한다.** 판단이 재사용될 때마다
지식은 복리(複利)로 불어난다.

여기에 복식부기 원리를 더하면 "기록 누락"이 구조적으로 잡힌다:
**한 작업 = 반드시 두 줄의 기록**. 한쪽만 적히면 장부가 안 맞으니 즉시 드러난다.

## 2. 두 개의 원장

| 원장 | 위치 | 기록 내용 | 복식부기 비유 |
|---|---|---|---|
| **실행 원장** (action ledger) | `ledger/action-ledger.md` | 언제·무슨 작업·어떤 지식을 참조·무엇을 산출 | 차변 (자원을 쓴 기록) |
| **지식 원장** (knowledge ledger) | `knowledge/k-*.md` | 작업에서 얻은 판단·delta·버전 | 대변 (자산이 쌓인 기록) |

**대차 균형 규칙**: 실행 원장의 모든 행은 참조하거나 갱신한 지식 id를 최소 1개 가져야 하고,
지식 원장의 모든 버전은 그 버전을 만든 실행 기록을 가리켜야 한다.
한쪽에만 있는 기록 = 장부 불일치 = 검수 실패. ([[harness-engineering]]의 규칙 기반 검증으로 자동 점검 가능)

## 3. 복식 기입 워크플로우 (dexa AKM 2주차 기반)

```
① 선조회   : 작업 시작 전, knowledge/에서 관련 k-문서를 먼저 읽는다 (원문보다 먼저)
② 실행     : 기존 판단 + 새 조건으로 작업 수행
③ 복식 기입:
   차변 → 실행 원장에 한 줄 추가 (날짜, 작업, 참조한 k-id, 산출물)
   대변 → 지식 원장에 delta 기록 (v1 → v2 갱신)
④ 대차 검증: 두 원장의 상호 참조가 맞는지 확인
```

### 3-1. delta 4분류 (지식 원장 기입 규칙)

새 노트를 만들지 않고 기존 k-문서를 버전 갱신하며, 변경을 4가지로 분류한다 (dexa):

| 분류 | 의미 | 예 |
|---|---|---|
| `reused` | 첫 판단이 그대로 재사용됨 | "확인된 사실만 공개" 원칙 유지 |
| `modified` | 새 조건으로 수정됨 | 최신 공지가 바꾼 항목만 갱신 |
| `added` | 새로 추가된 판단 | 새 학교의 특수 규칙 |
| `held` | 미확인이라 보류(HOLD) | 출처·권한 불명확한 정보 |

`reused`가 곧 **복리의 증거**다 — 첫 판단이 실제로 어디에 재사용됐는지
파일·문장 단위로 연결해 기록한다(추정 금지). 같은 질문·같은 범위면 새 문서 금지, 버전 갱신만.

## 4. YouDefine-AI-OS 폴더 구조 (경량 적용)

AKM 원본은 7레이어(10~90)지만, 기존 위키 3층 구조와 겹치므로 **원장 2개만 추가**한다.
(AKM 설계 원칙 5 "단순성 — 필요할 때만 확장"을 따름)

```
YouDefine-AI-OS/
├─ INDEX.md            # 지도층
├─ concepts/           # 개념층 = AKM의 20-knowledge 중 "도메인 지식"
├─ designs/            # 설계층
├─ rules/              # 규칙 = AKM의 00-system
├─ knowledge/          # ★ 지식 원장 — 작업에서 얻은 판단 (k-*.md, 버전 갱신)
│  └─ _template.md
└─ ledger/
   └─ action-ledger.md # ★ 실행 원장 — 추가 전용(append-only)
```

- **concepts/ vs knowledge/ 구분**: concepts/는 "개념이 무엇인가"(정의·원리, 공식 문서 기반),
  knowledge/는 "작업하며 내린 판단"(경험 기반, 버전이 자주 바뀜). 개념은 안정적, 판단은 복리로 성장.
- 로컬 `D:\Project\AKM-You`(전역 지식층)와 중복 저장 금지 — 겹치는 내용은 한쪽을 원본으로 정하고 포인터만.

## 5. 예시 — 알림장 작업의 복식 기입

호암초 알림장 작성 작업(가상 시나리오):

**차변 (ledger/action-ledger.md에 1행):**

| 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|
| 2026-07-30 | 호암초 알림장 작성 | k-notice-writing v1 | v1→v2 | 알림장 발송 |

**대변 (knowledge/k-notice-writing.md v2에 delta):**

- `reused`: "학부모 호칭은 ○○반 학부모님으로 통일" (v1 판단, 이번에도 그대로 적용)
- `modified`: "발송 시간 15시 → 14시" (학교 요청 반영)
- `held`: "B반 시간 변경설 — 학교 공문 확인 전까지 보류"

다음 알림장 작업은 ①선조회로 v2를 먼저 읽으므로, 같은 판단을 다시 내리지 않는다 — 중복 실행 차단 + 복리 축적.

## 6. 다른 개념과의 관계

- [[harness-engineering]]에 **의존한다** — 대차 검증은 하네스의 규칙 기반 검증 장치이고,
  두 원장은 하네스의 상태 관리 그 자체다.
- [[loop-engineering]]과 **연관된다** — AKM의 Learn Back(실패를 원인 레이어로 돌려보내기)은
  루프의 ④반복 단계가 지식 원장에 기록을 남기는 것과 같다.
- [[llm-wiki]]와 **연관된다** — 위키(concepts/)가 지식의 지도라면, 원장은 지식의 장부다.

---

## 참고 문헌

- DECK6, [AKM — Agent Knowledge Management](https://github.com/DECK6/akm) (GitHub)
- dexa.art, [AKM 2주차 — 선조회와 복리 축적](https://dexa.art/akm2w/)
