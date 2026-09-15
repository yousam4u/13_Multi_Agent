---
id: llm-wiki
title: LLM 위키
type: concept
status: confirmed
version: 1.0
updated: 2026-08-08
owner: You쌤
tags: [llm-wiki, qmd, 지식베이스, karpathy]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [ontology]
  related: [double-entry-knowledge, doc-writing-principles, index]
aliases: [llm wiki, 엘엘엠 위키, karpathy wiki, 지식 위키]
sources:
  - title: "llm-wiki 원문 (Andrej Karpathy, GitHub Gist — 1차 출처)"
    url: https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f
  - title: "qmd — 로컬 마크다운 검색 엔진 (tobi, GitHub)"
    url: https://github.com/tobi/qmd
---

# LLM 위키 (LLM Wiki)

> **정의** | LLM 위키는 LLM이 직접 구축·유지하는 구조화된 마크다운 지식 베이스로,
> 매번 원문을 다시 검색하는 RAG와 달리 "한 번 컴파일된 지식을 계속 최신으로
> 유지하는 영속적·복리적 산출물"이다.

---

## 1. 왜 필요한가 — RAG와의 차이

RAG는 질문할 때마다 원문 조각을 검색해 매번 다시 이해한다. Karpathy의 llm-wiki는
반대로 **지식을 한 번 컴파일해 위키 페이지로 만들어 두고 계속 갱신한다**
("the wiki is a persistent, compounding artifact"). 반복 질의에서 같은 발견을
다시 하지 않으므로, 교차 참조와 종합이 이미 완성된 상태에서 출발한다. (Karpathy gist)

## 2. 3계층 구조 (Karpathy 원문)

| 계층 | 내용 | 규칙 |
|---|---|---|
| **Raw Sources** (원본층) | PDF·기사·데이터 등 원본 | 변경 불가, LLM은 읽기만 |
| **The Wiki** (위키층) | LLM이 생성·관리하는 마크다운 페이지 | LLM이 전적으로 소유("The LLM owns this layer entirely") |
| **The Schema** (스키마층) | CLAUDE.md 같은 규칙 문서 | 위키 구조·작업 흐름 정의 |

핵심 도구 2개: `index.md`(전체 페이지 목록)와 `log.md`(append-only 작업 기록).

## 3. 3가지 작업 흐름 (Operations)

| 작업 | 내용 |
|---|---|
| **Ingest** (수집) | 새 자료를 읽고 위키 페이지 생성 + 관련 페이지 갱신 |
| **Query** (질의) | 위키 페이지를 검색·종합해 인용과 함께 답변 |
| **Lint** (점검) | 모순, 고아 페이지(어디서도 링크 안 됨), 낡은 주장 탐지 |

Lint가 있어야 위키가 "쌓이기만 하는 쓰레기장"이 아니라 검수되는 지식이 된다 —
[[harness-engineering]]의 규칙 기반 검증과 같은 원리다.

## 4. qmd — 위키의 검색 엔진

위키가 커지면 링크 탐색만으로는 부족하다. Karpathy가 언급한 [qmd](https://github.com/tobi/qmd)는
로컬 마크다운 전용 검색 엔진으로, 위키의 Query 작업을 담당한다:

- **3단 검색**: BM25 키워드 검색 + 벡터 의미 검색 + LLM 재정렬(hybrid `qmd query`)
- **로컬 실행**: 임베딩·재정렬 모델이 온디바이스로 돌아 외부 유출 없음
- **에이전트 연계**: MCP 서버(`qmd mcp`)로 Claude 등이 직접 위키를 검색

```bash
qmd collection add "G:\...\YouDefine-AI-OS" --name youdefine-os
qmd query "하네스와 루프의 의존 방향"   # 하이브리드 검색
```

## 5. YouDefine-AI-OS와의 대응 — 이미 llm-wiki 구조다

우리 문서 시스템은 Karpathy 3계층과 1:1로 대응한다. 새로 만들 것은 qmd 연결뿐이다.

| Karpathy llm-wiki | YouDefine-AI-OS | 비고 |
|---|---|---|
| Raw Sources | (외부 원본: 공식 문서 URL, PDF) | frontmatter `sources`로 연결 |
| The Wiki | concepts/ + knowledge/ + designs/ | 개념은 안정층, 판단은 복리층 |
| The Schema | rules/doc-writing-principles.md | 작성·검수 규칙 |
| index.md | INDEX.md | 지도층(MOC) |
| log.md | ledger/action-ledger.md | append-only 실행 원장 |
| Lint | 검수 체크리스트 + 대차 검증 | [[double-entry-knowledge]] |

## 6. 예시 — 같은 질문의 두 가지 처리

"하네스와 루프 중 뭘 먼저 구축해야 하나?"라는 질문에:

- **RAG 방식**: Anthropic 문서 4편을 다시 검색·요약 → 매번 3~4분, 결론이 흔들릴 수 있음.
- **llm-wiki 방식**: `qmd query` → [[harness-vs-loop]] 3장이 즉시 반환 →
  "하네스 먼저" + 근거 링크. 이미 컴파일된 판단이라 1초, 결론 일관.

## 7. 다른 개념과의 관계

- [[ontology]]에 **의존한다** — 위키 페이지 간 링크·관계가 온톨로지 스키마를 따라야 Lint가 가능하다.
- [[double-entry-knowledge]]와 **연관된다** — 위키(지도)가 "무엇을 아는가"라면, 원장(장부)은 "언제 어떻게 알게 됐는가"다.

---

## 참고 문헌

- Andrej Karpathy, [llm-wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) (GitHub Gist, 1차 출처)
- tobi, [qmd — Query Markup Documents](https://github.com/tobi/qmd) (GitHub)
