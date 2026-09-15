---
id: evidence-akm-system-standard-2026-09-13
title: akm-system-standard v1.0 4각도 독립 검수 r1 Evidence Ledger
type: evidence
status: candidate
version: 1.0
created: 2026-09-13
updated: 2026-09-13
owner: You쌤
semantic_role: evaluation
scope: task
scope_id: akm-system-standard
authority: working
freshness: current
source_refs: [reviewer-output-contract, verification-policy, harness-vs-loop, akm-notion-obsidian]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  evaluates: [akm-system-standard]
  related: [knowledge-delta-harness-kit-2026-09-13]
---

# akm-system-standard v1.0 4각도 독립 검수 r1

## 1. 작업 계약

~~~yaml
action_id: harness-kit-2026-09-13
target: AKM-You/knowledge/akm-system-standard.md (v1.0)
risk_tier: 2 (호출자 지정)
audience: You쌤 · 앞으로 이 체계를 적용받을 모든 프로젝트를 여는 AI 에이전트
sources:
  - AKM-You/harness-kit/audit.mjs
  - AKM-You/harness-kit/install.mjs
  - rules/reviewer-output-contract.md
  - rules/verification-policy.md
  - concepts/harness-vs-loop.md
  - AKM-You/knowledge/akm-notion-obsidian.md
canonical_writer: Claude (이 세션) — 리뷰어와 분리
~~~

## 2. 합산 verdict: **HOLD**

| 리뷰어 | 행 수 | FAIL | HOLD | NOTE | 형식 | verdict |
|---|---|---|---|---|---|---|
| evidence | 14 | 0 | 2 (E-07, E-11) | 0 | 통과 | HOLD |
| safety | 9 | 0 | 3 (S-03, S-06, S-07) | 0 | 1차 위반(표 뒤 경로 목록) → 재실행 통과 | HOLD |
| reader | 12 | 0 | 5 (R-02~R-06) | 0 | 통과 | HOLD |
| structure | 12 | 0 | 0 | 0 | 통과 | PASS |

계약 §4: FAIL 없음 → HOLD 하나라도 → **HOLD**. 강등(demoted) 0. zero-findings 아님(FAIL+HOLD 10행). Tier 2라 사람 승인 필수 아님.

### HOLD 4필드 (리뷰어 원문 이관)

**evidence**
- missing_evidence: (1) audit.mjs를 이 OS에 실행한 출력이 저장돼 있지 않아 §4 "L4 (17/17)" 확인 불가, 특히 K4는 실행 없이 판정 불가. (2) §1-1 Tier 3 범위의 "외부 발송·결제·삭제"가 verification-policy.md:56 Tier 3 정의에 없음.
- next_single_check: `node "…\AKM-You\harness-kit\audit.mjs" "…\YouDefine-AI-OS"` 실행 출력을 원문 그대로 원장에 붙인다.
- owner_or_authority: owner(You쌤) — audit 출력 보관. Tier 3 범위 확대는 verification-policy(canonical) 소유자 결정.
- resume_condition: audit 출력이 ledger에 기록되어 §4 문구와 일치하고, Tier 3 열거가 정책 §3과 일치하거나 정책이 먼저 개정되면.

**safety**
- missing_evidence: 필수 5요소 ①에 비밀값 보관 위치 정본(`C:\YouDefine-Secrets\.env`, 클라우드 동기화 폴더 저장 금지)이 빠진 것이 의도된 생략인지, Tier 3 범위 확대 근거, 설치기 `--force` 파괴적 동작 경고 삽입 여부 owner 결정.
- next_single_check: "필수 5요소 ① 최소 구현물에 '비밀값 실제 값은 C드라이브 로컬 .env에만, 클라우드 동기화 폴더 저장 금지' 한 줄을 추가할 것인가".
- owner_or_authority: You쌤 (verification-policy §3 · doc-writing-principles §6-1 owner).
- resume_condition: S-03 반영, S-06 정책 문구 일치, S-07 `--force`·`--dry-run` 경고 §3 명시 후 재검수.

**reader**
- missing_evidence: §3 절차가 실행 위치·키트 갱신(`--force`)·종료 코드·`--action-ledger`를 적지 않아 독자가 절차 1~5와 §2-5 점검을 문서만 보고 끝까지 수행할 근거 없음.
- next_single_check: install.mjs 3-4·19행, audit.mjs 3-4·93행의 사용법·옵션·종료 코드를 §3 절차에 반영할 수 있는지 owner 대조.
- owner_or_authority: You쌤 · Canonical Writer.
- resume_condition: §3에 (a) 절대 경로 통일 (b) `--force` 한 줄 (c) 종료 코드 의미 (d) `--action-ledger` 지정법, §2-5에 점검 방법 명시 후 재검수.

## 3. 지표

| 항목 | 값 |
|---|---|
| 총 행 | 47 |
| FAIL | 0 |
| HOLD | 10 |
| locator 누락 강등 | 0 |
| 형식 재실행 | safety 1회 (표 뒤 "주요 파일 경로" 목록 — 계약 §2-3 위반, 재실행 통과) |
| zero-findings | 아니오 |

## 4. Correction Gate 판정 (Canonical Writer, Tier 2 Cap 1)

| claim | Gate 통과 근거 | 조치 |
|---|---|---|
| E-07 | 결정적 검사 출력 부재 | audit 출력 원문을 부록 D에 첨부 (수정 아님, 증거 보강) |
| E-11 / S-06 | 공식 Source(verification-policy §3)와 충돌 | §1-1 Tier 3 열거를 정책 문구로 정정. 외부 발송·결제·삭제는 "safety가 실질 Tier 3 승격 후보로 심사"로 표현(리뷰어 템플릿과 일치) |
| S-03 | 필수 요구사항 누락(doc-writing-principles §6-1) | §1 ① 최소 구현물에 비밀값 실제 값 위치 한 줄 추가 |
| S-07 / R-03 | 필수 요구사항 누락(독자 행동 불가) | §3에 `--dry-run` 선행·`--force` 경고·갱신 절차 추가 |
| R-02 / R-04 / R-05 | 필수 요구사항 누락(실행 불가·오판) | §3 절대 경로 통일·종료 코드 의미·`--action-ledger` 추가 |
| R-06 | 필수 요구사항 누락(점검 방법 없음) | §2-5에 옵시디언 그래프 "Orphans" 필터 방법 추가 |
| R-09 / R-11 (제안) | 취향·표현 제안 — Gate 근거 아님 | 미반영 |

Cap 1 소진. r2 재검수는 owner가 `/review` 재실행으로 개시한다(자동 재개 없음).

## 부록 A. reviewer-evidence 원문

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | §1 ① 하네스 최소 구현물 = CLAUDE.md·harness.config.json·훅 4종(세션시작·동결차단·lint·종료대차)·.env git 제외 | audit.mjs | `AKM-You\harness-kit\audit.mjs:53-57` (H1~H5), 훅 5파일 `_lib·session-start·guard-frozen·lint-md·stop-balance` = audit.mjs:56 | SUPPORT | 1 | PASS |
| E-02 | §1 ② 루프 계약 4필드 = 시작 조건·검증 방법·재시도 상한·종료 조건 | audit.mjs, harness.config.json | `audit.mjs:59`; `harness.config.json:46-55` | SUPPORT | 1 | PASS |
| E-03 | §1 ⑤ 리뷰어 4명은 읽기 전용이며 정본을 고칠 수 없다 · `/review` 스킬 · evidence ledger 1건 이상 | reviewer-output-contract.md, audit.mjs | `rules\reviewer-output-contract.md:28`; `audit.mjs:66-68` | SUPPORT | 1 | PASS |
| E-04 | §4 등급 조건 L1=H 전부, L2=+K, L3=+R, L4=H·L·K·A·R·O 전부(+L1·L2·A1·A2·O1) | audit.mjs | `audit.mjs:72-73` | SUPPORT | 1 | PASS |
| E-05 | §4 audit 검사 항목은 17개다("17/17"의 분모) | audit.mjs | `audit.mjs:52-70` — C 배열 H1-H5·L1-L2·K1-K4·A1-A2·R1-R3·O1 = 17행 | SUPPORT | 1 | PASS |
| E-06 | §4 "2026-09-13 첫 측정: E:\Workspace\Projects 9개 전부 L0" | AKM-You/INDEX.md | `AKM-You\INDEX.md:61`, `AKM-You\INDEX.md:65`; 경로 실재 대조 기록 `AKM-You\INDEX.md:66` | SUPPORT | 3 | PASS |
| E-07 | §4 "이 OS는 … L4 (17/17)" — 실제 audit 실행 결과 | audit.mjs 출력 기록 | 저장된 audit 출력 없음(`ledger\` 전수, `AKM-You\INDEX.md`, `INDEX.md:126-129`에 L4·17/17 기재 0건). 정적 조건 16항은 파일로 확인되나 K4(`audit.mjs:63` lint `--all` 실행 통과)는 리뷰어가 실행 도구 없이 확인 불가 | UNSUPPORTED | 6 | HOLD |
| E-08 | §3-1 설치는 멱등이며 기존 CLAUDE.md·settings.json을 보존하고 키트 블록만 얹으며 wiki를 덮어쓰지 않는다 | install.mjs | `AKM-You\harness-kit\install.mjs:14`(사용법), `:52-59`(hooks 키만 병합), `:74-78`(기존 CLAUDE.md 보존 후 상단 삽입), `:82-86`(wiki put, overwrite 미지정=keep, `:29`) | SUPPORT | 1 | PASS |
| E-09 | §2-3 `harness.config.json`의 `skip_dirs`에 `.obsidian`이 있어야 한다(audit O1) | audit.mjs, harness.config.json | `audit.mjs:69`; `harness.config.json:25-28` | SUPPORT | 1 | PASS |
| E-10 | §1-1 기본 판정 HOLD · locator 없는 PASS 무효 · 총평 금지 · FAIL 하나면 FAIL · zero-findings 표시 | reviewer-output-contract.md | `rules\reviewer-output-contract.md:35`, `:36`, `:37`, `:91`, `:104` | SUPPORT | 1 | PASS |
| E-11 | §1-1 "Tier 3(안전·계약·공식 제출·**외부 발송·결제·삭제**)은 전부 PASS여도 사람 승인 없이 못 쓴다" | verification-policy.md, reviewer-output-contract.md | `rules\verification-policy.md:56` Tier 3 예시 = 드론 안전·계약·법률·공식 제출(외부 발송·결제·삭제 없음); 사람 승인 필수는 `:56`·`rules\reviewer-output-contract.md:96`에서 확인. Tier 3 범위에 외부 발송·결제·삭제를 넣은 근거 Source 없음 | UNSUPPORTED | 1 | HOLD |
| E-12 | §1-1 "코드도 같은 4각도로 본다 — evidence는 테스트·실행 결과, safety는 비밀값·주입·인증 누락, reader는 다음 개발자, structure는 하네스 파일" | harness-kit 리뷰어 템플릿 | `AKM-You\harness-kit\templates\agents\reviewer-evidence.md:21,24`; `reviewer-safety.md:19,22`; `reviewer-reader.md:13,16` | SUPPORT | 1 | PASS |
| E-13 | §5 "이 OS 폴더와 상위 13_Multi_Agent에 `.obsidian` 폴더가 없다(2026-09-13 검색)" | 파일시스템 검색 | Glob `**/.obsidian/**` (검사 범위: `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS` 이하) → 0건 | SUPPORT | 2 | PASS |
| E-14 | §5 "[[akm-notion-obsidian]] §2의 `D:\Project`는 2026-09-01 포맷으로 사라진 경로다 · 볼트 루트는 이 OS 폴더" | akm-notion-obsidian.md | `AKM-You\knowledge\akm-notion-obsidian.md:36-38` | SUPPORT | 3 | PASS |

verdict: HOLD

## 부록 B. reviewer-safety 원문 (재실행본)

risk_tier: 표시 2, 실질 2

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | 학생 실명·연락처·학부모 정보·생년월일·주소·사진 등 개인식별정보 없음 | 대상 파일 전문 | `AKM-You/knowledge/akm-system-standard.md` 1~107행 전체 | SUPPORT | 1 | PASS |
| S-02 | API 키·토큰·비밀번호 값 자체의 복사 없음. `.env`는 파일명·git 제외 규칙으로만 언급 | `rules/doc-writing-principles.md` §6-1 | 대상 36행 / 원칙 179~181행 | SUPPORT | 1 | PASS |
| S-03 | 전 프로젝트 필수 5요소가 비밀값 보관 위치를 `.env` git 제외만으로 규정해, "클라우드 동기화 G드라이브 저장 금지·실제 값은 `C:\YouDefine-Secrets\.env`" 요건이 최소 구현물에서 누락됨. 이 표준 자체가 G드라이브에 있고 설치기도 `.gitignore` 추가만 한다 | `rules/doc-writing-principles.md` §6-1, `AKM-You/harness-kit/install.mjs` | 대상 36행 / 원칙 176~178행 / install.mjs 87~93행 | UNSUPPORTED | 1 | HOLD |
| S-04 | 드론·교구·이동·장소 등 물리 활동 대상이 없어 안전수칙 누락이 성립하지 않음. Source에 없는 안전 완화 표현 없음 | 대상 파일 전문 | 대상 22~98행 | SUPPORT | 1 | PASS |
| S-05 | 금지 표현("늘봄학교") 미사용, 브랜드 표기 위반 없음, 외부 저작물 인용·계약·정산·비용 단정 없음 | `AKM-You/knowledge/akm-operating-pointers.md` | 대상 전문 / 포인터 31~32행 | SUPPORT | 1 | PASS |
| S-06 | §1-1이 Tier 3 범위를 "안전·계약·공식 제출·외부 발송·결제·삭제"로 적었으나 정책 §3의 Tier 3 정의는 "드론 안전·계약·법률·공식 제출"이며 외부 발송·결제·삭제는 Tier 표에 없음 | `rules/verification-policy.md` §3 | 대상 49행 / 정책 56행 | UNSUPPORTED | 1 | HOLD |
| S-07 | §3 적용 절차가 설치기를 "기존 CLAUDE.md·settings.json 보존, 여러 번 실행해도 안전"으로 단정하나 `--force`는 훅·리뷰어·스킬과 CLAUDE.md 키트 블록을 백업 없이 덮어쓴다. 옵션 경고와 `--dry-run` 선행 권고가 없어 타인 프로젝트 파일 손실 책임 경계가 열림 | `AKM-You/harness-kit/install.mjs` | 대상 63~64행 / install.mjs 4행·40~43행·72행 | UNSUPPORTED | 1 | HOLD |
| S-08 | 확인 불가한 사항(드라이브 정션 동작·볼트 실제 위치·실행 원장 SSOT)을 단정하지 않고 §5 HOLD로 분리하고 대안을 제시함 | 대상 파일 §2-2·§5 | 대상 55행·87~89행 | SUPPORT | 1 | PASS |
| S-09 | Tier 3 요소(드론 안전·계약·법률·공식 제출)가 대상에 없어 표시 Tier 2가 실질과 일치 | `rules/verification-policy.md` §3 | 대상 14행 / 정책 51~56행 | SUPPORT | 1 | PASS |

verdict: HOLD (1차 출력은 표 뒤 "주요 파일 경로" 목록으로 계약 §2-3 위반 → 재실행, 판정 동일)

## 부록 C. reviewer-reader 원문

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | 독자는 frontmatter `audience`에 명시됨. 추정 불필요 | akm-system-standard.md | 줄 15 `audience:` | SUPPORT | 6 | PASS |
| R-01 | §3 1단계 설치 명령은 절대 경로·필수 옵션(`--project-id`)이 있어 그대로 실행 가능하며 install.mjs 사용법과 일치 | AKM-You/harness-kit/install.mjs | 대상 줄 63 / install.mjs 줄 3·14·18 | SUPPORT | 6 | PASS |
| R-02 | §3 마지막 줄 `node audit.mjs --all "E:\Workspace\Projects"`는 상대 파일명이라 실행 위치가 없으면 실패한다. 3단계는 경로를 줄임표로 생략해 독자가 붙여넣을 수 없다. (제안) 절대 경로로 통일 | AKM-You/harness-kit/audit.mjs | 대상 줄 66·71 / audit.mjs 줄 3-4·80 | UNSUPPORTED | 6 | HOLD |
| R-03 | audit H2는 `kit_version`이 최신이 아니면 실패하는데, 문서에는 키트를 갱신해 재설치하는 방법(`--force`)이 없다 | install.mjs, audit.mjs | 대상 줄 63-64·78 / install.mjs 줄 4·40·42·72 / audit.mjs 줄 54 | UNSUPPORTED | 6 | HOLD |
| R-04 | audit.mjs는 L4가 아니면 종료 코드 1을 반환한다. 문서는 "등급 L0~L4"만 말해, AI 에이전트가 정상 검사 결과를 실행 실패로 오판할 수 있다 | audit.mjs | 대상 줄 66·73-83 / audit.mjs 줄 93 | UNSUPPORTED | 6 | HOLD |
| R-05 | §5 HOLD 3(실행 원장 위치 미결정)에 대해 설치 시 원장 위치를 지정하는 방법(`--action-ledger`)이 §3 절차에 없다 | install.mjs | 대상 줄 63·89 / install.mjs 줄 3·19 | UNSUPPORTED | 6 | HOLD |
| R-06 | §2-5 "주 1회 고아 노트 점검"에 언제·무엇으로 점검하는지가 없어 독자가 실행할 수 없다. audit에도 대응 항목 없음 | audit.mjs | 대상 줄 58 / audit.mjs 줄 52-70 | UNSUPPORTED | 6 | HOLD |
| R-07 | §2-2 정션 지시는 방법 제시 뒤 즉시 HOLD와 대안을 붙여 미확인 작업을 실행할 위험은 없다. (제안) 대안을 문장 앞으로 | 대상 본문 | 대상 줄 55, §5 줄 87 | SUPPORT | 6 | PASS |
| R-08 | §4 준수 등급 표의 L1~L4 조건이 audit.mjs 판정 로직·항목 수(17)와 일치 | audit.mjs | 대상 줄 75-83 / audit.mjs 줄 52-73 | SUPPORT | 6 | PASS |
| R-09 | 일관성 축: 요소 이름·리뷰어 명칭·경로 표기 통일. (제안) 프로젝트 루트 드라이브 문자(E:/D:) 통일 | CLAUDE.md(루트) | 대상 줄 71·83 / CLAUDE.md SSOT 표 | SUPPORT | 6 | PASS |
| R-10 | 브랜드 축: "늘봄학교" 없음, "You쌤"·"YouDefine-AI-OS" 표기 일관 | 대상 본문 | 대상 줄 22-107 | SUPPORT | 6 | PASS |
| R-11 | 대상 수준 축: 5요소를 "쉬운 말" 열로 먼저 풀어 써 초보자도 읽을 수 있다. (제안) "복식기입"·"delta 원장" 한 줄 풀이 | 대상 본문 | 대상 줄 34-40 | SUPPORT | 6 | PASS |

verdict: HOLD

## 부록 D. reviewer-structure 원문

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| T-01 | frontmatter 필수 7필드 + 확장 4필드(semantic_role, scope, authority, freshness) 모두 존재 | akm-metadata-standard §2 | akm-system-standard.md:1-21 | SUPPORT | 2 | PASS |
| T-02 | type=rule, status=candidate, authority=working, freshness=current 모두 허용값 | akm-metadata-standard §5-7, ontology §2 | akm-system-standard.md:4-5,12-13 | SUPPORT | 2 | PASS |
| T-03 | id `akm-system-standard` 저장소 전체 1개 | Grep `^id: akm-system-standard$` | 1건 | SUPPORT | 2 | PASS |
| T-04 | relations 대상 12개 전부 실제 id로 존재. part_of `youdefine-ai-os`는 가상 노드 | Grep `^id: <각 id>$` | 12건 매칭 | SUPPORT | 2 | PASS |
| T-05 | 관계어 part_of·depends_on·related만 사용. has_part 쌍방 의무 없음(가상 노드) | akm-metadata-standard §10-1 | akm-system-standard.md:18 | SUPPORT | 2 | PASS |
| T-06 | depends_on 2단계 순환 없음 | 각 대상 frontmatter | harness-engineering.md:13, loop-engineering.md:13, llm-wiki.md:13, double-entry-knowledge.md:13, reviewer-output-contract.md:17 | SUPPORT | 2 | PASS |
| T-07 | 판단 27은 confirmed 대상 규칙. 이 문서 candidate라 적용 아님 | k-doc-system 판단 27 | akm-system-standard.md:5, reviewer-output-contract.md:5 | SUPPORT | 2 | PASS |
| T-08 | 본문 위키링크 10개 전부 id로 존재 | Grep | akm-system-standard.md:36-40,52,88 | SUPPORT | 2 | PASS |
| T-09 | 같은 개념 정의 문서 중복 없음 → supersedes 불필요 | Grep "전 시스템 공통 체계 표준" | INDEX.md:126, AKM-You/INDEX.md:54,65, knowledge-delta | SUPPORT | 2 | PASS |
| T-10 | INDEX.md 등록 | Grep | INDEX.md:126 | SUPPORT | 2 | PASS |
| T-11 | 정의문 형식 `> **정의** |` 갖춤 | doc-writing-principles | akm-system-standard.md:26 | SUPPORT | 2 | PASS |
| T-12 | 민감정보 값 없음, 경로 포인터만 | akm-metadata-standard §8 | akm-system-standard.md:89 | SUPPORT | 2 | PASS |

verdict: PASS

## 부록 E. audit.mjs 실행 출력 원문 (E-07 next_single_check 이행, 2026-09-13 세션 내 실행)

```
# G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS
등급: L4 완비  (17/17)
H1 ✅ CLAUDE.md | H2 ✅ kit_version=1.0 (최신 1.0) | H3 ✅ .claude/settings.json | H4 ✅ tools/hooks/ | H5 ✅ .gitignore
L1 ✅ CLAUDE.md §작업 수명주기 | L2 ✅ harness.config.json loop
K1 ✅ INDEX.md | K2 ✅ knowledge/k-doc-system.md | K3 ✅ ledger | K4 ✅ [lint-md] 97개 파일 통과
A1 ✅ AKM-You/INDEX.md | A2 ✅ rules/ 사본 검사
R1 ✅ .claude/agents/ 4/4 | R2 ✅ .claude/skills/review/SKILL.md | R3 ✅ ledger/evidence-* 10건
O1 ✅ harness.config.json skip_dirs
exit=0
```

```
# harness-kit v1.0 준수 현황 (9개 프로젝트, E:\Workspace\Projects --depth 2)
edu-portal L0 3/17 · Brain-StoryBook L0 2/17 · Multi-platform L0 3/17 · ShortsCreatorSite L0 2/17 · VideoInterviewPlanner L0 2/17 · YouRecall L0 3/17 · vibe3 L0 3/17 · youdefine-platform L0 3/17 · afterschool-engine L0 3/17
```
