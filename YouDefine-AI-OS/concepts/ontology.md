---
id: ontology
title: 온톨로지
type: concept
status: confirmed
version: 1.0
updated: 2026-08-03
owner: You쌤
tags: [지식구조, 온톨로지, llm-wiki]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [doc-writing-principles]
  related: [llm-wiki, index, double-entry-knowledge]
aliases: [ontology, 개념 관계망, 지식 그래프]
---

# 온톨로지 (Ontology)

> **정의** | 온톨로지는 시스템 안의 개념들과 개념 간 관계를 정해진 어휘로 명시해,
> 사람과 AI가 같은 의미로 지식을 검색·연결·추론할 수 있게 하는 지식 구조다.

---

## 1. 왜 필요한가

문서가 쌓이면 "이 개념이 저 개념과 무슨 관계인지"가 사람 머릿속에만 존재하게 된다.
온톨로지는 그 관계를 문서 자체(frontmatter + 본문)에 기록해 세 가지를 가능하게 한다.

- **검색**: AI가 "루프엔지니어링과 의존 관계인 개념"을 정확히 찾는다.
- **연결**: 새 문서를 만들 때 어디에 이어 붙일지 자동으로 판단한다.
- **검수**: 관계가 어긋난 문서(끊어진 링크, 모순된 의존)를 기계적으로 탐지한다.

## 2. 노드 — 문서 유형 7종

온톨로지의 노드는 문서 하나다. 유형은 frontmatter `type`으로 고정한다.

| type | 역할 | 층 |
|---|---|---|
| `concept` | 개념 하나의 정의와 원리 | 개념층 |
| `case` | 개념을 실제 적용한 사례 | 개념층 |
| `design` | 시스템 통합 설계서 | 설계층 |
| `moc` | 목차·관계 지도 | 지도층 |
| `rule` | 운영 규칙 | 규칙층 |
| `knowledge` | 작업하며 내린 판단(버전 갱신, 복리 축적) | 원장층 — 대변 |
| `ledger` | 작업 실행 기록(추가 전용, append-only) | 원장층 — 차변 |

> 2026-08-03 정정: 최초 설계(v0.1)는 5종만 정의했으나, [[double-entry-knowledge]] 도입으로
> `knowledge`·`ledger` 두 유형이 이미 실사용 중이었다(action-ledger.md 등). 노드 유형을
> 7종으로 확정해 스키마와 실제를 일치시킨다.

## 3. 엣지 — 관계어 4종

관계는 아래 4가지만 사용한다. 자유 서술로 관계를 만들지 않는다.

| 관계어 | 의미 | 방향 규칙 | 예 |
|---|---|---|---|
| `part_of` | A는 B의 일부다 | 상향. 역방향은 has_part | loop-engineering → youdefine-ai-os |
| `has_part` | A는 B를 부분으로 가진다 | 하향. part_of의 역방향 | index → 모든 문서 |
| `depends_on` | A는 B가 있어야 성립한다 | 순환 금지 | loop-engineering → harness-engineering |
| `related` | A와 B는 연관되지만 종속은 아니다 | 양방향, 대칭 | harness-engineering ↔ multi-agent |

### 관계 무결성 규칙

- `part_of`와 `depends_on`은 **순환 금지** (A→B→A 불가).
- A가 `part_of: [B]`면, B는 `has_part: [A]`를 갖는 것이 원칙 (쌍방 기록).
- 관계 대상은 반드시 존재하는 `id`여야 한다. 미작성 문서를 가리키면 INDEX에 ⬜로 먼저 등록한다.
- `related`는 대칭이므로, A의 relations에 B를 추가하면 B의 relations에도 A를 추가한다.

## 4. AI 활용 규칙

- AI는 답변 근거를 찾을 때 `related`보다 `depends_on`·`part_of`를 우선 따라간다 (종속 관계가 더 강한 근거).
- `status: deprecated` 노드는 그래프 탐색에서 제외하고, `related`에 적힌 대체 문서로 우회한다.
- 관계를 새로 추가·수정하는 것은 문서 수정과 동일하게 취급한다 — `updated` 갱신 + 검수 체크리스트 통과.

## 5. 예시 — 현재 시스템의 온톨로지 그래프

```
                    youdefine-ai-os
                    (최상위 시스템)
              ┌──────────┼──────────────┐
          part_of     part_of        part_of
              │          │              │
   harness-engineering  loop-engineering  llm-wiki
              ▲          │              │
              └──depends_on             depends_on
                         │              │
                  case-drone-notice   ontology ──related── index
                    (적용 사례)        (이 문서)

   knowledge/*.md (type: knowledge) ──depends_on──▶ double-entry-knowledge
   ledger/*.md    (type: ledger)    ──depends_on──▶ double-entry-knowledge
```

읽는 법: 루프엔지니어링은 youdefine-ai-os의 **일부이며**(part_of),
하네스엔지니어링에 **의존한다**(depends_on) — 하네스 없이는 루프의 실행 결과를 검증할 수 없기 때문이다.
knowledge·ledger 문서들은 [[double-entry-knowledge]]가 정의하는 복식 기입 규칙에 의존한다.

## 6. 운영 체크리스트 (문서 생성 시)

- [ ] `type`을 7종 중 하나로 지정했다
- [ ] 관계를 4종 관계어로만 표현했다
- [ ] `part_of` / `depends_on`에 순환이 없다
- [ ] 관계 대상 id가 모두 INDEX에 등록되어 있다
- [ ] `related`를 추가했다면 상대 문서에도 대칭으로 추가했다

> 2026-08-03 confirmed 승격: 검수 체크리스트(문서 작성 원칙 §5-2) 통과 + 의존 대상(doc-writing-principles)이
> 이미 confirmed임을 확인. 7종 스키마는 이 시스템의 20여 개 문서 전부가 실제로 따르고 있고, 2026-08-03
> 정정(5종→7종) 이후 추가 수정 없이 안정적으로 유지됐다 — "실제로 한 바퀴 돎"의 증거로 충분하다고 판단
> (k-doc-system 판단 27·28).
