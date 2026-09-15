---
id: evidence-akm-system-standard-2026-09-14-r2
title: akm-system-standard v1.2 4각도 독립 검수 r2 Evidence Ledger (키트판 리뷰어 첫 실행)
type: evidence
status: candidate
version: 1.0
created: 2026-09-14
updated: 2026-09-14
owner: You쌤
semantic_role: evaluation
scope: task
scope_id: akm-system-standard
authority: working
freshness: current
source_refs: [reviewer-output-contract, verification-policy, akm-notion-obsidian, evidence-akm-system-standard-2026-09-13]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  evaluates: [akm-system-standard]
  supersedes: [evidence-akm-system-standard-2026-09-13]
  related: [knowledge-delta-harness-kit-2026-09-13]
---

# akm-system-standard v1.2 4각도 독립 검수 r2

## 1. 작업 계약

~~~yaml
action_id: harness-kit-2026-09-13
target: AKM-You/knowledge/akm-system-standard.md (v1.2 — 중복 제거 후)
risk_tier: 2 (호출자 지정). safety 는 "표시 2, 실질 3"(타 프로젝트 폴더에 파일을 쓰는 설치 절차) 으로 심사
audience: You쌤 · 앞으로 이 체계를 적용받을 모든 프로젝트를 여는 AI 에이전트
sources: [harness-kit/audit.mjs, harness-kit/install.mjs, harness-kit/README.md, rules/reviewer-output-contract.md, rules/verification-policy.md, AKM-You/knowledge/akm-notion-obsidian.md, ledger/evidence-akm-system-standard-2026-09-13.md]
reviewers: 2026-09-14 OS 에 설치된 harness-kit 판 리뷰어 4명 (첫 실행)
canonical_writer: Claude (이 세션)
~~~

## 2. 합산 verdict: **HOLD**

| 리뷰어 | 행 수 | FAIL | HOLD | 형식 | verdict |
|---|---|---|---|---|---|
| evidence | 17 | 0 | 0 | 통과 | PASS |
| safety | 8 | 0 | 1 (S-08) | 통과 | HOLD |
| reader | 12 | 0 | 3 (R-01·R-02·R-03) | 통과 | HOLD |
| structure | 14 | 0 | 0 | 1차 위반(표 앞 진행 서술) → 재실행 통과 | PASS |

계약 §4: FAIL 없음 → HOLD → **HOLD**. 강등 0. zero-findings 아님. r1 대비 HOLD 10행 → 4행.

### HOLD 4필드 (원문 이관)

**safety**
- missing_evidence: 실질 Tier 3 대상인 §3 설치 절차 안에 "`--force`는 훅·리뷰어·스킬·CLAUDE.md 키트 블록을 백업 없이 덮어쓴다"는 경고가 본문에 없다. v1.1이 넣었다고 기록한 경고를 v1.2에서 뺀 근거가 문서에 없다.
- next_single_check: README L17 "백업 없이" 문장을 §3 1단계에 한 줄로 유지할지, README 포인터만으로 충분한지 owner 결정.
- owner_or_authority: You쌤.
- resume_condition: §3에 경고 한 줄 복원 또는 "포인터만으로 충분" 결정이 delta에 근거와 함께 기록되면.

**reader**
- missing_evidence: (1) §4 L4 조건의 `L1·L2`가 등급 이름인지 루프 점검 항목인지 구별 불가. (2) §1 ③ `wiki/` 경로가 고정인지 `harness.config.json` 설정을 따르는지 본문에 없음. (3) 설치본 직접 수정 금지(README:44-47)가 §6에 없음.
- next_single_check: §4 `L1·L2` → "루프 L1·L2", §1 ③에 설정 경로 한 줄, §6에 "설치본을 직접 고치지 않는다" 한 줄 반영 가능 여부 owner 대조.
- owner_or_authority: You쌤 · Canonical Writer.
- resume_condition: 세 문구 반영 또는 README 위임 결정 기록 후 재검수.

## 3. 지표

| 항목 | 값 |
|---|---|
| 총 행 | 51 |
| FAIL / HOLD | 0 / 4 |
| locator 누락 강등 | 0 |
| 형식 재실행 | structure 1회 (표 앞 진행 서술) |
| zero-findings | 아니오 |
| r1 → r2 | HOLD 10 → 4. r1 지적 10건 중 재발 1건(S-07/S-08 `--force` 경고 — 중복 제거 때 README 로 옮기며 본문에서 빠짐) |

## 4. Correction Gate 판정 (Canonical Writer, Tier 2 Cap 1)

| claim | Gate | 조치 |
|---|---|---|
| S-08 | 안전·책임 경계(백업 없는 덮어쓰기 경고 누락) | §3 1단계에 경고 한 줄 복원. README 는 그대로 원본 |
| R-01 | 독자 오판(등급 이름과 audit 항목 id 충돌) | §4 L4 조건을 "루프 항목 L1·L2"로 표기 |
| R-02 | 필수 요구 누락(설정 경로 우선) | §1 ③에 "경로는 harness.config.json 이 정한다" 한 줄 |
| R-03 | 필수 요구 누락(설치본 직접 수정 금지) | §6에 한 줄 |
| R-09 (제안) | AKM-You/INDEX.md 행이 "옵시디언 5규칙"으로 v1.2 와 어긋남 — 사실 불일치이므로 Gate 통과 | INDEX 한 줄 갱신 |
| R-04·R-08 (제안) | 표현 취향 | 미반영 |

Cap 소진. r3 는 owner 개시.

## 부록 A. reviewer-evidence 원문

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | §1 ① 하네스 최소 구현물 = CLAUDE.md·harness.config.json·훅 4종·.env git 제외 | audit.mjs | `audit.mjs:53-57`, 훅 파일명 `:56`, 이벤트 `:55` | SUPPORT | 1 | PASS |
| E-02 | §1 ① 비밀값 실제 값은 클라우드 밖 로컬 `.env`(정본 `C:\YouDefine-Secrets\.env`)에만 | doc-writing-principles.md | `rules\doc-writing-principles.md:176-179` | SUPPORT | 1 | PASS |
| E-03 | §1 ② 루프 4필드 원본은 `harness.config.json` `loop` | audit.mjs, harness.config.json | `audit.mjs:59`; `harness.config.json:46-55` | SUPPORT | 1 | PASS |
| E-04 | §1 ③ 지식관리 최소 구현물 = INDEX·k-문서(HOLD)·ledger 템플릿 2종·lint | audit.mjs, install.mjs | `audit.mjs:60-63`; `install.mjs:25-27, 92-97` | SUPPORT | 1 | PASS |
| E-05 | §1 ④ 규칙 원본 복사 금지 · AKM-You/INDEX 포인터 1행 | audit.mjs, AKM-You/INDEX.md | `audit.mjs:64-65`; `AKM-You\INDEX.md:16-19` | SUPPORT | 1 | PASS |
| E-06 | §1 ⑤ 리뷰어 4명 읽기 전용 · /review · evidence 1건 이상 | reviewer-output-contract.md, audit.mjs | `rules\reviewer-output-contract.md:28`; `audit.mjs:66-68` | SUPPORT | 1 | PASS |
| E-07 | §1-1 코드 4각도 분담 | harness-kit 리뷰어 템플릿 | `reviewer-evidence.md:21,24`; `reviewer-safety.md:18,22`; `reviewer-reader.md:13,16`; `reviewer-structure.md:29` | SUPPORT | 1 | PASS |
| E-08 | §1-1 외부 발송·결제·삭제는 safety 가 "표시 2, 실질 3"으로 심사, 정책 §3 정의 불변 | reviewer-safety 템플릿, 계약, 정책 | `reviewer-safety.md:28,34`; `reviewer-output-contract.md:87`; `verification-policy.md:56` | SUPPORT | 1 | PASS |
| E-09 | §2-2 `.obsidian` skip_dirs (audit O1) | audit.mjs, harness.config.json, _lib.mjs | `audit.mjs:69`; `harness.config.json:25-28`; `_lib.mjs:22,38` | SUPPORT | 1 | PASS |
| E-10 | §2-2 위키링크만 | akm-notion-obsidian.md | `akm-notion-obsidian.md:32, 40` | SUPPORT | 3 | PASS |
| E-11 | §3 절차 0~5 와 README 위임 | install.mjs, audit.mjs, README.md | `install.mjs:16, 39, 108, 111`; `audit.mjs:64, 68, 73`; `README.md:14-21` | SUPPORT | 1 | PASS |
| E-12 | §4 등급 조건 | audit.mjs | `audit.mjs:72-73` | SUPPORT | 1 | PASS |
| E-13 | §4 측정값은 evidence ledger 부록 E | evidence-akm-system-standard-2026-09-13.md | `:174-191` | SUPPORT | 3 | PASS |
| E-14 | §5 `.obsidian` 없음 | 파일시스템 | Glob 0건 (OS·13_Multi_Agent), 2026-09-14 재확인 | SUPPORT | 2 | PASS |
| E-15 | §5 `D:\Project` 소멸·볼트=이 OS·정션 HOLD | akm-notion-obsidian.md | `:36-38` | SUPPORT | 3 | PASS |
| E-16 | §5 원장 결정 전 키트 CLAUDE.md 는 `wiki/ledger/` | install.mjs, templates/CLAUDE.md | `install.mjs:19`; SSOT 표 `{{ACTION_LEDGER}}` | SUPPORT | 1 | PASS |
| E-17 | delta v1.2 OS 자체가 키트 설치본(사본 3개 삭제) | harness.config.json, README, install.mjs, templates 목록 | `harness.config.json:2-3`; `README.md:21, 47`; `install.mjs:94-98`; Glob 사본 0건 | SUPPORT | 1 | PASS |

verdict: PASS

## 부록 B. reviewer-safety 원문

risk_tier: 표시 2, 실질 3

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | 개인식별정보 없음 | 대상 파일 | L1-125 | SUPPORT | 1 | PASS |
| S-02 | 비밀값 값 복사 없음, 경로 포인터만 | doc-writing-principles.md | 대상 L36 ↔ 원칙 L176-181 | SUPPORT | 1 | PASS |
| S-03 | 물리 안전 대상 아님 | 대상 파일 | L28-94 | SUPPORT | 1 | PASS |
| S-04 | 승인 없는 일정·비용·장소·저작권 단정 없음. 측정값은 ledger 위임 | 대상, evidence ledger | L79 | SUPPORT | 1 | PASS |
| S-05 | 금지 표현 없음, 대외 약속 없음 | akm-operating-pointers.md | L1-125 ↔ 포인터 L31-32 | SUPPORT | 1 | PASS |
| S-06 | 미확인 3건을 §5 HOLD 로 분리 | 대상 | L81-85 | SUPPORT | 1 | PASS |
| S-07 | Tier 승격 근거: §1-1 자기 규칙 + §3 이 타 프로젝트 폴더에 파일을 쓰는 설치 지시 | 대상, install.mjs | L47 ↔ L58-65; `install.mjs:34-53` | SUPPORT | 1 | PASS |
| S-08 | `--force` 백업 없는 덮어쓰기 경고가 §3 본문에 없음. v1.1 delta 가 반영했다고 기록한 경고를 v1.2 가 제거한 근거 없음 | README.md, install.mjs | 대상 L58-67, L104-115 ↔ `README.md:15-17, 46-47`; `install.mjs:4` | UNSUPPORTED | 1 | HOLD |

verdict: HOLD

## 부록 C. reviewer-reader 원문

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | 독자 명시됨 | 대상 | 줄 15 | SUPPORT | 6 | PASS |
| R-01 | §4 L4 조건 "+ L1·L2·A1·A2·O1"의 `L1·L2`가 등급 이름과 겹쳐 루프 점검 2항목을 빠뜨린 채 L4 로 오판 가능. (제안) "루프 L1·L2" | audit.mjs | 대상 줄 71-77 / `audit.mjs:58-59, 73` | UNSUPPORTED | 6 | HOLD |
| R-02 | §1 ③ `wiki/` 경로 고정 표기 — 설정이 있는 프로젝트(이 OS)에서 없는 `wiki/` 계층을 만들 수 있음. "설정을 따른다" 단서 없음 | README.md, audit.mjs | 대상 줄 38 / `README.md:20` / `audit.mjs:34-36, 60-62` | UNSUPPORTED | 6 | HOLD |
| R-03 | §6에 "설치본 직접 수정 금지(키트 고치고 --force)" 없음 — 다음 --force 에 덮어쓰이는 작업 유발 | README.md | 대상 줄 87-93, 106 / `README.md:44-47` | UNSUPPORTED | 6 | HOLD |
| R-04 | §3 절차 행동가능. (제안) 코드블록 명령 앞 `node` | README.md, install.mjs | 대상 줄 58-67 | SUPPORT | 6 | PASS |
| R-05 | §4 측정값 위임 대상 부록 E 실존 | evidence ledger | 대상 줄 79 / 원장 174-191 | SUPPORT | 6 | PASS |
| R-06 | §2 옵시디언 2항목 행동가능 | audit.mjs | 대상 줄 51-54 / `audit.mjs:69` | SUPPORT | 6 | PASS |
| R-07 | §5 HOLD 3건 구조 충분 | 대상 | 줄 81-85 | SUPPORT | 6 | PASS |
| R-08 | 대상 수준 충분. (제안) 용어 풀이는 취향 | 대상 | 줄 30, 34-40 | SUPPORT | 6 | PASS |
| R-09 | 일관성 통일. (제안) AKM-You/INDEX.md:54 "옵시디언 5규칙"이 v1.2(2규칙)와 어긋남 | AKM-You/INDEX.md | 대상 줄 34-40, 49-54 / INDEX 줄 54 | SUPPORT | 6 | PASS |
| R-10 | 브랜드 축 통과 | 대상 | 줄 22-125 | SUPPORT | 6 | PASS |
| R-11 | 날짜·버전·상태 일치 | 대상 | 줄 6-8, 23 | SUPPORT | 6 | PASS |

verdict: HOLD

## 부록 D. reviewer-structure 원문 (재실행본)

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| T-01 | 필수 7필드 + 확장 4필드 존재 | akm-metadata-standard §2 | :1-21 | SUPPORT | 2 | PASS |
| T-02 | type·status·authority·freshness 허용값 | akm-metadata-standard §3-6 | :4-13 | SUPPORT | 2 | PASS |
| T-03 | id 1건 | Grep | 1건 | SUPPORT | 2 | PASS |
| T-04 | depends_on 6개 실존 | Grep | 각 1건 | SUPPORT | 2 | PASS |
| T-05 | related 6개 실존 | Grep | 각 1건 | SUPPORT | 2 | PASS |
| T-06 | part_of 가상 노드 예외 | ontology §5, 계약 §3-1 | :18 | SUPPORT | 1 | PASS |
| T-07 | 관계어 3종, 어휘 내 | ontology §3 | :17-20 | SUPPORT | 2 | PASS |
| T-08 | depends_on 2단계 순환 없음 | 각 대상 frontmatter | harness-engineering.md:13 등 | SUPPORT | 2 | PASS |
| T-09 | candidate 라 판단 27 대상 아님 | k-doc-system 판단 27 | :5 | SUPPORT | 1 | PASS |
| T-10 | 위키링크 14개 전부 실존 | Grep | 각 1건 | SUPPORT | 2 | PASS |
| T-11 | SSOT 중복 정의 없음 | Grep "전 시스템 공통 체계 표준" | 5건 모두 참조 | SUPPORT | 2 | PASS |
| T-12 | INDEX 양쪽 등록 | INDEX.md, AKM-You/INDEX.md | INDEX.md:126; AKM-You/INDEX.md:54,65 | SUPPORT | 2 | PASS |
| T-13 | 정의문은 concept 전용, 본문은 갖춤 | 계약 §3-1 | :4, 26 | SUPPORT | 1 | PASS |
| T-14 | 민감정보 포인터만 | 대상 | :36 | SUPPORT | 2 | PASS |

verdict: PASS (1차 출력은 표 앞 진행 서술로 계약 §3 위반 → 재실행, 판정 동일)
