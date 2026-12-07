---
id: doc-writing-principles
title: 문서 작성 원칙
type: rule
status: confirmed
version: 1.7
updated: 2026-09-12
owner: You쌤
tags: [문서화, 온톨로지, llm-wiki, 운영규칙]
relations:
  part_of: [youdefine-ai-os]
  related: [ontology, index, double-entry-knowledge]
---

# 문서 작성 원칙 (Doc Writing Principles)

> **정의** | 이 문서는 YouDefine-AI-OS의 모든 문서가 따라야 하는 작성 규칙으로,
> 사람이 읽기 쉽고 AI가 오해 없이 검색·연결·검수할 수 있는 문서를 만드는 것을 목적으로 한다.

---

## 1. 구조 원칙 — 혼합형 4층 구조

모든 문서는 아래 네 층 중 하나에 속한다. 층이 애매하면 개념층으로 쪼갠다.

| 층 | 역할 | 규칙 | 파일 예 |
|---|---|---|---|
| **지도층 (MOC)** | 개념들의 목차와 관계 지도 | 설명 없이 링크와 한 줄 요약만 | `INDEX.md` |
| **개념층 (원자적)** | 1문서 = 1개념. 온톨로지의 노드 | 1~2페이지 이내, 독립적으로 읽혀야 함 | `loop-engineering.md` |
| **설계층 (통합)** | 시스템 전체 설계서 | 개념 설명을 복사하지 않고 개념층에 **링크만** 건다 | `youdefine-os-design.md` |
| **원장층 (Ledger)** | 실행·판단의 복식 기입 기록 | 지식 원장(knowledge/)은 버전 갱신, 실행 원장(ledger/)은 추가 전용(append-only) | `action-ledger.md`, `k-doc-system.md` |

> 2026-08-03 추가: 원장층은 [[double-entry-knowledge]] 도입 시(2026-07-30) 이미 실사용되었으나
> 이 표에 반영되지 않았던 누락을 정정한 것이다. 상세 규칙은 [[double-entry-knowledge]] 참조.

### 1-1. 원본 단일화 (Single Source of Truth)

- 하나의 개념·사실은 **정확히 한 문서**에만 존재한다.
- 다른 문서에서 필요하면 `[[영문-id]]` 링크로 인용한다. 복사·붙여넣기 금지.
- 같은 내용이 두 곳에서 발견되면: 한쪽을 원본으로 정하고, 나머지는 링크로 교체한다.
- 효과: 수정은 한 곳에서만 → 항상 최신 상태 유지, 중복 작업 원천 차단.

### 1-2. 산출물 원칙 (outputs/)

> 2026-09-26 전역 인터뷰 합의: **새 작업**의 저장 구조와 산출물 버전명은 [[yousam-global-policy]] §4가 우선한다. 아래 case/월 구조는 기존 작업·운영 엔진 호환 규칙이며 자동 이관하지 않는다. 지식 문서의 §2 파일명·버전 관례는 유지한다.

지식 문서(개념·설계·원장)와 실제 업무 산출물(알림장 본문, ContentFlow 변환 초안 등)은 다르다 — 산출물은 [[ontology]] 7종에 속하지 않고 frontmatter도 강제하지 않는다.

- **type 값 (2026-09-12 신설, owner 결정)**: 산출물이 frontmatter를 가지면 `type: output`을 쓴다. `output`은 [[ontology]] 7종 밖의 산출물 전용 값이며 노드가 아니다 — 리뷰어는 이를 ontology §2 위반으로 보지 않는다. 근거: r3·r5·r6 검수에서 같은 리뷰어가 `type: output`을 PASS/FAIL로 번갈아 판정(evidence r6 D-01), 규칙 공백이 원인. `lint-md`도 output을 허용한다.

- **온톨로지 연결 (2026-09-12 신설)**: 산출물이 frontmatter를 가지면 `relations.depends_on: [<case-id>]`를 **필수**로 적는다(예: `depends_on: [case-drone-notice]`). 산출물은 그 case가 있어야 성립하므로 관계어는 `depends_on`이며, `part_of`가 아니다 — case 문서에 `has_part`를 역기입할 의무가 생기지 않게 하기 위함이다. frontmatter가 없는 산출물(txt 등)은 `outputs/<case-id>/` 폴더 위치가 이 관계를 대신한다. 근거: r2 검수 T-06([[evidence-pilot-a-jangbok-2026-09-12-r2]])에서 relations 부재가 온톨로지 미편입으로 판정됨.

- **위치**: `outputs/<case-id>/<YYYY-MM>/` — case 문서의 id로 먼저 나누고, 그 아래 실행 월로 다시 나눈다.
  - 예: `outputs/case-drone-notice/2026-08/`, `outputs/case-content-pipeline/2026-08/`
- **파일명**은 자유(실무 관례를 따름) — 단, 그 산출물을 만든 실행 원장(ledger) 행의 `산출물` 열에 정확한 경로를 반드시 남긴다. 없으면 산출물과 로그가 끊어져 복식 기입 대차가 맞지 않는다.
- **도메인이 아니라 case-id로만 나눈다** — `outputs/notices/`, `outputs/content/` 처럼 업무 영역별 폴더를 만들지 않는다. 새 case가 생기면 outputs/ 아래 폴더가 자동으로 하나 늘어나는 구조다. (2026-08-03 정정: 이전에 그 시점까지 다룬 업무만 근거로 방과후·콘텐츠 전용 폴더명을 제안했던 실수를 case 단위 일반화로 교정함.)

### 1-3. 산출물 종류 판별 (2026-09-16 신설)

"이게 산출물인가, 코드인가, 지식 문서인가?"가 헷갈릴 때는 이 순서로 판별한다:

1. **AI 에이전트·외부 도구가 만든 실물 결과물**(글 초안, 이미지, 캐릭터 시트, 변환 파일 등) → §1-2 규칙대로 `outputs/<case-id>/<YYYY-MM>/`. 어떤 에이전트·어떤 도구(Claude/Midjourney/Codex 등)가 만들었는지가 아니라 **어떤 업무(case)에서 나왔는지**로만 case-id를 정한다 — 도구별 폴더(`outputs/midjourney/` 등)를 만들지 않는다.
2. **웹/앱에 실제로 들어가는 코드·에셋**(컴포넌트, 빌드 번들 등) → 산출물이 아니라 `apps/<app-name>/` 쪽 코드 자산이다(판단17, [[k-doc-system]]).
3. **판단·개념·설계 문서** → `concepts/` `designs/` `knowledge/` (지도층·개념층·설계층·원장층, §1 표).
4. 새 case에서 나오는 실물 결과물인데 맞는 case-id가 아직 없으면, **먼저 그 case 문서를 concepts/에 만들고**(depends_on으로 연결) outputs 폴더를 새로 연다 — case 없이 outputs 폴더부터 만들지 않는다.

---

## 2. 파일·언어 원칙

- **본문은 한국어**, **파일명·id·핵심 용어는 영문 slug**를 쓴다.
  - 예: 파일명 `harness-engineering.md`, 본문 첫 등장 시 "하네스엔지니어링(harness-engineering)"으로 병기, 이후 한국어만 사용.
- 파일명 규칙: 소문자, 하이픈(-) 연결, 특수문자·공백 금지.
  - 좋음: `loop-engineering.md`, `harness-vs-loop.md`
  - 나쁨: `루프 엔지니어링(최종).md`, `Loop_Engineering_v2 (2).md`
- 버전은 파일명이 아니라 **frontmatter의 `version`**으로 관리한다. `_v2`, `(최종)` 같은 파일명 금지.
- **frontmatter의 `id`는 파일명(확장자 제외)과 일치시킨다.** 날짜 접두 파일명(`ledger/2026-07-30_afterschool-migration.md`)처럼 부득이하게 다를 경우, id 대신 파일명 그대로로 링크가 걸리는지 반드시 확인한다.

---

## 3. 메타데이터 원칙 — 온톨로지 완전 반영

모든 문서 첫머리에 YAML frontmatter를 넣는다. 모든 문서는 `.md`로 통일한다
(qmd는 문서 포맷이 아니라 위키 검색 엔진 [[llm-wiki]] 4장 참조).

```yaml
---
id: loop-engineering          # 영문 slug, 전체에서 유일
title: 루프엔지니어링          # 한국어 제목
type: concept                 # concept | design | moc | case | rule | knowledge | ledger ( [[ontology]] 2장 )
status: draft                 # draft | confirmed | deprecated
version: 1.0
updated: 2026-07-30
owner: You쌤
tags: [자동화, 교육시스템]
relations:
  part_of: [youdefine-ai-os]        # ~의 일부다
  has_part: []                      # ~을 부분으로 가진다
  depends_on: [harness-engineering] # ~에 의존한다
  related: [multi-agent]            # ~과 연관된다
aliases: [루프 엔지니어링, loop system]
---
```

- `id`는 한 번 정하면 바꾸지 않는다 (링크가 깨지므로).
- `relations`는 자유 서술 금지 — 위 4가지 관계어(part_of, has_part, depends_on, related)만 사용한다.
- `updated`는 내용을 수정할 때마다 반드시 갱신한다.
- `type`은 [[ontology]] 2장의 7종 중 하나만 쓴다. knowledge/ledger 문서는 §1의 원장층 규칙을 따른다.

---

## 4. 본문 작성 원칙

### 4-1. 정의 블록 고정

개념 문서는 제목 바로 아래, 고정 위치에 한 문장 정의를 둔다.

```markdown
# 루프엔지니어링

> **정의** | 루프엔지니어링은 AI 에이전트가 실행→피드백→개선을
> 반복하도록 설계하는 방법론이다.
```

- AI가 문서 앞부분만 읽어도 개념을 정확히 파악할 수 있게 하는 장치.
- 정의는 한 문장, "~는 ~이다" 형태를 지킨다.

### 4-2. 관계 명시 규칙

본문에서 개념 간 관계를 서술할 때는 frontmatter와 같은 관계어를 쓴다.

- 좋음: "루프엔지니어링은 [[harness-engineering]]에 **의존한다** — 하네스가 없으면 루프의 실행 결과를 검증할 수 없기 때문이다."
- 나쁨: "루프는 하네스랑 좀 관련이 있는 것 같다." (관계 종류 불명확, 링크 없음)

### 4-3. 예시 필수

모든 개념·규칙 문서는 **구체적 예시를 최소 1개** 포함한다. 실제 사례(드론 수업, 강의 자동화 등)를 우선하고, 없으면 가상 시나리오임을 명시한다.

### 4-4. 사람 가독성

- 한 문단 4줄 이내, 소제목은 `##`/`###` 두 단계까지만.
- 표는 비교·목록에만 사용하고, 흐름 설명은 문장으로 쓴다.
- 약어·전문용어는 문서 내 첫 등장 시 풀어서 병기한다.

---

## 5. 상태·검수 원칙

### 5-1. 상태 표기

| status | 의미 | AI의 취급 |
|---|---|---|
| `draft` | 작성·검토 중 | 인용 시 "검토 중"임을 명시해야 함 |
| `confirmed` | 확정됨 | 근거 자료로 자유롭게 인용 가능 |
| `deprecated` | 폐기됨 | 인용 금지, 대체 문서(`relations.related`)로 안내 |

### 5-2. 검수 체크리스트

문서를 confirmed로 올리기 전 확인한다:

- [ ] frontmatter 7개 필드(id, title, type, status, version, updated, relations) 작성됨
- [ ] 정의 블록이 고정 위치에 있음 (concept 문서)
- [ ] 예시 1개 이상 포함
- [ ] 다른 문서와 중복된 내용 없음 (있으면 링크로 교체)
- [ ] 본문의 관계 서술이 frontmatter relations와 일치함
- [ ] INDEX.md에 등록됨
- [ ] `depends_on` 대상이 모두 confirmed(또는 애초에 없음)임 — draft에 의존하면서 이 문서만 confirmed가 되면, 확정 문서가 미확정 근거 위에 서게 된다(`related`는 종속이 아니므로 제외).

### 5-3. 버전 표기 관례

concept·design·case·rule·moc 문서는 draft일 때 `0.x`, confirmed로 승격하는 시점에 `1.0`으로 올린다 —
버전만 보고 상태를 가늠할 수 있게 하기 위함이다. knowledge·ledger 문서는 예외다 — 이 둘은 애초에
"계속 갱신되는 원장"이라 confirmed 상태에서도 버전이 계속 오른다(예: [[action-ledger]]는 confirmed면서도
매 행 추가마다 버전이 오른다) — 버전이 아니라 구조 안정성으로 confirmed 여부를 판단한다.

### 5-4. 원본 확인 원칙

AI가 문서를 근거로 답할 때는 `id`와 `updated` 날짜를 함께 인용한다.
예: "(출처: loop-engineering, 2026-07-30 기준)" — 사람이 원본과 최신성을 즉시 확인할 수 있다.

---

## 6. 보안·민감정보 원칙

### 6-1. 시크릿 분리 보관

- API 키, 환경변수, 비밀번호 등 민감정보는 **클라우드 동기화되는 G드라이브에 절대 저장하지 않는다.**
- 실제 값은 로컬 C드라이브 `C:\YouDefine-Secrets\.env` 에만 보관한다 (`.env.template` 복사 후 값 입력).
  - 2026-09-13 각주(owner 결정): 현재 예외 2곳이 존재한다 — 방과후엔진·나이리가 읽는 `C:\YouDefine\config\.env`, 총괄쌤 봇 `genesis_bot\.env`(키 사본). 모두 C드라이브 로컬. **새 비밀값은 위 정본에만 추가**하고, 다음 키 회전 때 두 예외를 정본으로 통합한다 ([[modular-system-map]] §4-3).
- 문서에는 **변수명만 인용**하고 값은 기록 금지.
  - 좋음: "이 루프는 `ANTHROPIC_API_KEY` 환경변수를 사용한다."
  - 나쁨: "API 키는 sk-ant-abc123... 이다."

### 6-2. 검수 시 확인

- confirmed 승격 전, 문서에 키 값·비밀번호·개인정보가 포함되지 않았는지 확인한다.
- 실수로 값이 기록된 경우: 즉시 삭제하고 해당 키를 재발급한다.

---

## 예시 — 이 원칙을 적용한 폴더 모습

```
YouDefine-AI-OS/
├─ INDEX.md                      # 지도층
├─ concepts/                     # 개념층 (원자적)
│  ├─ ontology.md
│  ├─ harness-engineering.md
│  ├─ loop-engineering.md
│  └─ harness-vs-loop.md
├─ designs/                      # 설계층 (통합)
│  └─ youdefine-os-design.md
├─ knowledge/                    # 원장층 — 지식 원장 (대변)
│  └─ k-doc-system.md
├─ ledger/                       # 원장층 — 실행 원장 (차변)
│  └─ action-ledger.md
├─ rules/
│  └─ doc-writing-principles.md  # ← 이 문서
└─ outputs/                      # 산출물 (문서 아님, §1-2 참조)
   ├─ case-drone-notice/2026-08/
   └─ case-content-pipeline/2026-08/
```
