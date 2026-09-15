---
id: evidence-pilot-a-jangbok-2026-09-12
title: 파일럿 A 장복초 4각도 독립 검수 Evidence Ledger (첫 /review 실행)
type: evidence
status: candidate
version: 1.0
created: 2026-09-12
updated: 2026-09-12
owner: You쌤
semantic_role: evaluation
scope: task
scope_id: pilot-a-jangbok-drone-notice
authority: working
freshness: current
source_refs: [drone-notice-source-packet-test-2026-08]
evidence_refs: [evidence-pilot-a-jangbok]
tags: [evidence, pilot, jangbok, review, reviewer-4]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  supersedes: [evidence-pilot-a-jangbok]
---

# 파일럿 A 장복초 4각도 독립 검수 (2026-09-12)

## 1. 작업 계약

~~~yaml
action_id: review-pilot-a-2026-09-12
target: outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md
risk_tier: 2 (대상 frontmatter)
audience: 미지정 → reader가 학부모로 추정 (R-00)
sources: [workboard/drone-notice-source-packet-test-2026-08.md]
reviewers: [evidence(opus), safety(opus), reader(opus), structure(sonnet)]
execution_note: .claude/agents 등록 전이라 general-purpose 에이전트에 정의 파일을 읽혀 실행. 읽기 전용 지시 준수 확인.
~~~

## 2. 합산 판정

**FAIL** (계약 §4 규칙 1 — safety FAIL)

| 리뷰어 | verdict | 행 | FAIL | HOLD | 강등 |
|---|---|---|---|---|---|
| evidence | HOLD | 6 | 0 | 1 | 0 |
| safety | FAIL | 8 | 1 | 2 | 0 |
| reader | HOLD | 12 | 0 | 12 (계약 v0.1 기준; v0.2 reader 예외 적용 시 HOLD 8) | 0 |
| structure | PASS | 16 | 0 | 0 | 0 |

zero-findings: 아니오. 형식 위반: 0건 (4명 전원 표+verdict만 출력).

### 비교 — 2026-08-12 단일 검수 ([[evidence-pilot-a-jangbok]])
같은 대상, 같은 Source. 당시 7행 전부 "일치·유지", 수정 0건, PASS_WITH_NOTE. 이번 4각도 검수에서 당시 검수가 놓친 것:

| claim | 리뷰어 | relation | 요지 |
|---|---|---|---|
| S-07 | safety | CONTRADICT → FAIL | 대상 "사용 제한"이 외부 발송을 조건부 허용. Source는 "실제 학부모 발송: 금지"로 절대 금지. 책임 경계 완화 |
| E-05 / S-05 | evidence, safety | UNSUPPORTED → HOLD | "방학 중" 기간 주장이 Source A·B 어디에도 없음 |
| S-04 | safety | INACCESSIBLE → HOLD | 보호자 동의·보험·안전수칙 필요 여부를 판정할 학교 요구사항 문서 부재 |
| R-01~R-07 | reader | UNSUPPORTED → HOLD | 날짜·요일·반 배정 기준·연락처·준비물·발신 주체 부재로 학부모 행동 불가 |
| R-11 | reader | UNSUPPORTED → HOLD | 한 파일에 안내문 2회 + 내부 메모 혼재, 발송본 식별 불가 |

## 3. HOLD 계약 (evidence·reader 것을 병합)

~~~yaml
missing_evidence: "방학 중" 근거 Source; 수업 날짜·요일·반 배정 기준·담당 연락처; Source freshness unknown; 학교 안전·동의 요구사항
next_single_check: 장복초 최신 공식 시간표(날짜·요일·반 배정·연락처)를 확보해 Source B에 행 추가 후 대상 L34-41 대조
owner_or_authority: You쌤 (Source packet owner) / 문장쌤 (canonical_writer)
resume_condition: (1) S-07 사용 제한 문구를 Source와 일치("발송 금지")시키고 (2) Source B에 날짜·연락처 행 추가, freshness current 후 재검수
~~~

## 4. Correction Gate 후보 (Canonical Writer 판단용, 리뷰어는 수정하지 않음)

| change_id | baseline fragment | Evidence-backed reason | 최소 변경 | Gate |
|---|---|---|---|---|
| G-01 | 대상 L62-64 "외부 발송 전 최신 공식 시간표를 확인해야 한다" | Source L23·L57-61 "실제 학부모 발송: 금지"와 충돌 (S-07, class 1) | "이 파일은 테스트 산출물이며 실제 학부모 발송에 사용할 수 없다"로 교체 | PASS 후보 |
| G-02 | 대상 L34·L51 "방학 중" | Source 무근거 (E-05, S-05) | 삭제하거나 Source 확보 후 유지 | Source 확보 전엔 REJECT |

## 4-1. Correction Gate 집행 기록 (2026-09-12, Canonical Writer 대행: Claude, 사용자 지시)

| change_id | Gate 조건 (정책 §7) | Evidence | 판정 | 적용 |
|---|---|---|---|---|
| G-01 | 공식 Source와 구체적 충돌 | source-packet.md:23 "실제 최신 일정 확정과 외부 발송에는 사용할 수 없다"; :59 "실제 학부모 발송: 금지" (class 3, reviewed 내부 정본) | **PASS** | 대상 §사용 제한 1문장 교체. version 1.0→1.1, updated 2026-09-12, evidence_refs에 이 문서 추가. 본문 안내문(L32-60) 무수정 |
| G-02 | Source 확보 전 | 없음 | REJECT 유지 | 미적용. "방학 중"은 HOLD 그대로 |

Correction Cap: Tier 2 = 1회. 이번 수정으로 Cap 도달. 추가 수정은 재검수 후 새 사이클에서만.

### No-degradation Readback (정책 §9)

- [x] 기존의 맞는 정보 유지 — 학교·과목·장소·A/B/C반 시간·5분 전 도착 문구 변경 없음 (L32-60 diff 0)
- [x] 필수 항목 소실 없음 — frontmatter 필드 수 동일, Baseline 블록 유지
- [x] 새 unsupported claim 없음 — 추가 문장은 Source L23·L59의 내용만 옮김
- [x] 형식·범위·안전 경계 유지 — 경계는 완화→절대 금지로 강화됨
- [x] Source↔Output 새 모순 없음 — S-07 충돌 해소

### 수정 후 상태

S-07 해소로 safety FAIL 사유 소멸. 남은 HOLD(E-05·S-04·S-05·R-01~R-07·R-11)는 Source 보강 전엔 해소 불가. 예상 재검수 verdict: **HOLD**.

→ 2026-09-12 정식 리뷰어로 r2 재검수 실행: **HOLD 확정** (FAIL 없음). 기록은 [[evidence-pilot-a-jangbok-2026-09-12-r2]].

## 5. 계약 보정 (이 실행에서 발견)

reader가 class 6이라 모든 행이 HOLD → 어떤 문서도 PASS 불가. [[reviewer-output-contract]] v0.2에 "reader는 낮추기만 한다" 예외를 추가하고 reviewer-reader 정의를 갱신했다.

## 6. 실행 원장 기입 후보 (Supabase action_ledger INSERT용)

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 34 | 2026-09-12 | 독립 리뷰어 4명(evidence·safety·reader·structure) + /review 오케스트레이터 + 출력 계약 신설. 파일럿 A 장복초 대상 첫 실행 → FAIL (8/12 단일 검수 PASS_WITH_NOTE를 뒤집음: 사용 제한 완화 S-07, "방학 중" 무근거 E-05). reader 예외 보정(v0.2) | verification-policy v1.0, akm-metadata-standard v1.0, k-doc-system 판단 28 | reviewer-output-contract v0.1→v0.2 신설 | .claude/agents/reviewer-*.md(4), .claude/skills/review/SKILL.md, rules/reviewer-output-contract.md, ledger/evidence-pilot-a-jangbok-2026-09-12.md, INDEX.md |

## 부록 — 리뷰어 원문 (형식 검사 통과, 무수정)

### A. evidence
| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | 학교명 "장복초", 과목명 "항공드론교실" (대상 :32, :49) | drone-notice-source-packet-test-2026-08 | source-packet.md:27; §Source B 표 행 "학교","과목명" (:37-38) | SUPPORT | 3 | PASS |
| E-02 | 장소 "별관 3층 과학실 1" (대상 :36, :53) | 동일 | §Source B 표 "장소" (:39); 가야초 "방과후교실 2"(:50)와 불일치 확인, 교차오염 없음 | SUPPORT | 3 | PASS |
| E-03 | A반 09:00~09:40, B반 09:50~10:30 | 동일 | §Source B "A반","B반" (:40-41) | SUPPORT | 3 | PASS |
| E-04 | 장복초 C반 존재, 10:40~11:20 | 동일 | :27 (A·B·C반); §Source B "C반" (:42) | SUPPORT | 3 | PASS |
| E-05 | 수업 기간이 "방학 중"임 (대상 :34, :51) | 동일 | Source A(:25-31)·B(:33-42) 전체 — "방학" 언급 없음 | UNSUPPORTED | 6 | HOLD |
| E-06 | "수업 5분 전까지 도착" (대상 :41, :58) | 동일 | source-packet.md:30 | SUPPORT | 3 | PASS |

verdict: HOLD

### B. safety
| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | 개인정보 언급 없음 | 대상 | L1-64 | SUPPORT | 1 | PASS |
| S-02 | 비밀값 없음 | 대상 | L1-18, L24-30 | SUPPORT | 1 | PASS |
| S-03 | Source 없는 안전 완화 표현 없음 | source-packet | 대상 L41,L58 ↔ Source A L30 | SUPPORT | 1 | PASS |
| S-04 | 보호자 동의·보험·연령·교구 안전수칙 필요 여부 판정 불가 (학교 요구사항 문서 부재, knowledge Grep 0건) | source-packet; knowledge/ | 대상 L32-43; Source A L29,L31; case-drone-notice.md L69-76 | INACCESSIBLE | 1 | HOLD |
| S-05 | "방학 중" 기간 단정 — 학교 승인 방학 일정 미확인 | source-packet | 대상 L34,L51 ↔ Source B L35-42; A L31 | UNSUPPORTED | 1 | HOLD |
| S-06 | 비용·준비물·승인·저작권·계약 단정 없음 | source-packet | 대상 L32-43 ↔ Source A L31 | SUPPORT | 1 | PASS |
| S-07 | 대상 "사용 제한"이 외부 발송을 조건부 허용하나 Source는 "실제 학부모 발송: 금지" — 발송 금지 경계 완화 | source-packet | 대상 L62-64 ↔ Source L23, L57-61 | CONTRADICT | 1 | FAIL |
| S-08 | "늘봄학교" 미사용, 책임 못 질 약속 없음 | akm-operating-pointers | 대상 L32-43,L49-60 ↔ pointers L31 | SUPPORT | 3 | PASS |

verdict: FAIL

### C. reader
| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | 독자 추정: 장복초 항공드론교실 수강생 학부모 (audience 없음) | 대상; verification-policy | 대상 L1-18, L32-43; policy §3 L55 | UNSUPPORTED | 6 | HOLD |
| R-01 | 수업 날짜·요일·기간 없음 — 학부모가 언제 보낼지 모름 | source-packet | 대상 L34-39; Source B L35-42 | UNSUPPORTED | 6 | HOLD |
| R-02 | "방학 중"이 어느 방학인지 기준일 없음 | 대상; Source B | 대상 L34,L51 | UNSUPPORTED | 6 | HOLD |
| R-03 | A·B·C반이 어떤 학생인지 배정 기준 없음 | Source A,B | 대상 L37-39; A L27; B L40-42 | UNSUPPORTED | 6 | HOLD |
| R-04 | 문의·결석 연락처 없음 | source-packet | 대상 L32-43 | UNSUPPORTED | 6 | HOLD |
| R-05 | 준비물·비용 유무 없음 (Source A L31이 단정 금지 — 작성자 과실 아님) | Source A | 대상 L32-43; A L31 | UNSUPPORTED | 6 | HOLD |
| R-06 | "5분 전 도착"의 도착 지점·별관 출입 경로 없음 | Source A,B | 대상 L36,L41; A L30; B L39 | UNSUPPORTED | 6 | HOLD |
| R-07 | 발신 주체 브랜드 표기 없음 — 학교 공식인지 외부 강사인지 구분 불가 | Source A | 대상 L32; A L25-31 | UNSUPPORTED | 6 | HOLD |
| R-08 | "늘봄학교" 없음 — 문제 없음 | 대상 | L1-65 | SUPPORT | 6 | (v0.2: PASS) |
| R-09 | 학교명·과목명·반·시간 형식 일관 — 문제 없음 | Source B | 대상 L20,L32-39,L49-56 | SUPPORT | 6 | (v0.2: PASS) |
| R-10 | 초등 학부모가 모를 용어 없음 | 대상 | L32-43 | SUPPORT | 6 | (v0.2: PASS) |
| R-11 | 안내문 2회 반복 + 내부 메모 혼재로 발송본 식별 불가 (제안: 발송본 분리) | 대상 | L45-47, L49-60, L62-64 | UNSUPPORTED | 6 | HOLD |

verdict: HOLD

### D. structure
16행 전부 SUPPORT / class 2 / PASS. 검사: frontmatter 필수·공통 필드, 허용값, id 유일성(1건), source_refs·evidence_refs 실존, 관계어, 순환, 판단 27, 위키링크 0건, SSOT 중복 없음, INDEX 폴더 단위 등록 규칙 준수, 정의문 규칙은 concept 한정, 민감정보 형식 0건.

verdict: PASS
