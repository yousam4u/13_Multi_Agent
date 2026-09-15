---
id: evidence-pilot-a-jangbok-2026-09-12-r2
title: 파일럿 A 장복초 4각도 독립 검수 r2 (G-01 적용 후, 정식 리뷰어 첫 가동)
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
evidence_refs: [evidence-pilot-a-jangbok-2026-09-12]
tags: [evidence, pilot, jangbok, review, reviewer-4, r2]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  supersedes: [evidence-pilot-a-jangbok-2026-09-12]
---

# 파일럿 A 장복초 4각도 독립 검수 r2 (2026-09-12)

## 1. 작업 계약

~~~yaml
action_id: review-pilot-a-2026-09-12-r2
target: outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md (v1.1, G-01 적용 후)
risk_tier: 2 (대상 frontmatter)
audience: 미지정 → reader 추정 학부모 (R-00, NOTE)
sources: [workboard/drone-notice-source-packet-test-2026-08.md]
reviewers: [reviewer-evidence, reviewer-safety, reviewer-reader, reviewer-structure]  # .claude/agents 정식 등록 후 첫 가동. Read·Grep·Glob만 보유 확인
~~~

## 2. 합산 판정

**HOLD** (계약 §4 규칙 2 — FAIL 없음, HOLD 4명)

| 리뷰어 | verdict | 행 | FAIL | HOLD | NOTE | 강등 | 형식 위반 |
|---|---|---|---|---|---|---|---|
| evidence | HOLD | 10 | 0 | 4 | 6 | 0 | 없음 |
| safety | HOLD | 7 | 0 | 2 | 0 | 0 | 표 뒤 "관련 파일" 목록 (경미) |
| reader | HOLD | 11 | 0 | 8 | 1 | 0 | 표 뒤 "관련 파일" 목록 (경미) |
| structure | HOLD | 13 | 0 | 2 | 0 | 0 | 없음 |

zero-findings: 아니오.

### r1 대비 변화

| 항목 | r1 (v1.0) | r2 (v1.1) |
|---|---|---|
| 전체 verdict | **FAIL** | **HOLD** |
| S-07 사용 제한 완화 (CONTRADICT) | FAIL | 해소 — safety S-07·reader R-10이 "발송 금지 명시"를 SUPPORT/PASS로 확인 |
| "방학 중" 무근거 | HOLD | HOLD 유지 (E-06, S-05, R-01) |
| 안전 고지 요구 여부 불명 | HOLD | HOLD 유지 (S-03). safety가 `apps/afterschool/data/annual_plan/장복초.json`에서 드론 비행 차시 실재를 찾아 "물리 위험은 실재" 근거 보강 |
| 독자 행동 불가 항목 | HOLD 7건 | HOLD 8건 (R-07 내부 메타데이터 노출 신규) |

## 3. HOLD 계약 (4명 병합)

~~~yaml
missing_evidence: (1) 장복초 공식 시간표 — 수업 날짜·요일·회차·반 배정 기준·담당 연락처. (2) 학교의 안내문 안전 고지 요구사항(안전수칙·보호자 동의·보험·연령). (3) 산출물 문서에 relations 필드를 요구하는지 여부(doc-writing-principles §1-2 해석).
next_single_check: 장복초 방과후 담당 발급 2026학년도 항공드론교실 공식 시간표·장소 배정 문서 1건 확보 → 날짜·요일·반 배정·연락처·안전 고지 항목 존재 여부 단일 대조
owner_or_authority: 장복초등학교 방과후학교 담당(승인) / You쌤(Source 등록·발송 책임) / 문장쌤(Canonical Writer)
resume_condition: 공식 시간표가 workboard/에 authority≥reviewed·freshness=current로 등록되고 source_refs가 테스트 패킷에서 그 문서로 교체된 뒤; 발송 본문과 검증 메타데이터(Baseline·Verified·사용 제한)가 분리된 산출물이 생성된 뒤 재검수
~~~

## 4. 리뷰어 판정 중 오케스트레이터가 기록하는 편차

| 항목 | 내용 | 처리 |
|---|---|---|
| E-10 | evidence가 evidence_refs 2건을 "ledger/ 내 미확인"으로 INACCESSIBLE 처리. structure T-05는 같은 파일을 Grep 1건씩 실존 확인 | 리뷰어 탐색 오류. 계약상 INACCESSIBLE→HOLD는 유지(보수적 오류는 허용). reviewer-evidence에 "Glob으로 ledger/ 실존 확인" 절차 추가 대상 |
| E-01~E-05, E-09 | class 3 SUPPORT를 NOTE로 기록. 계약 §3 표는 class 1~3 = PASS | 리뷰어 verdict에 영향 없음(최악 행이 HOLD). 계약에 "class 1~3 SUPPORT는 PASS" 재강조 |
| safety·reader 꼬리 텍스트 | 표·verdict·hold 뒤에 "관련 파일" 경로 목록 | 총평·칭찬 아님. 재실행 없이 경미 위반으로 기록. 계약 v0.3에 "표·verdict·hold 외 텍스트 금지(파일 목록 포함)" 명문화 |
| T-06/T-07 | structure가 relations 부재를 HOLD. 자기 T-02에서 산출물 frontmatter 비강제를 인정하면서도 온톨로지 미편입을 문제 삼음 | 실제 규칙 공백. owner 판단 필요: 산출물에 최소 `depends_on: [case-drone-notice]`를 요구할지 doc-writing-principles §1-2에 명시 |

## 5. Correction Gate 후보 (Canonical Writer용)

Tier 2 Correction Cap(1회)은 r1 사이클에서 소진. **이 사이클에서는 수정 불가.** 아래는 Source 확보 후 새 사이클 후보.

| change_id | baseline fragment | Evidence-backed reason | 최소 변경 | Gate |
|---|---|---|---|---|
| G-02 | "방학 중" (L34, L51) | Source 무근거 | Source 확보 후 유지/삭제 | Source 전 REJECT |
| G-03 | 발송 본문(L32-43)과 메타데이터(L22-30, L45-47, L62-64) 동거 | R-06·R-07 독자 행동 불가, class 6 | 발송본을 별도 파일로 분리, 이 파일은 검증 기록으로 남김 | 독자 관점만으로는 Gate 통과 불가(정책 §7). 구조 규칙(doc-writing-principles)에 "발송본 분리"가 명문화되면 class 3으로 승격 가능 |
| G-04 | relations 부재 | T-06 | `depends_on: [case-drone-notice]` 추가 | owner 규칙 결정 후 |

## 5-1. G-04 집행 기록 (2026-09-12, owner 결정 → Canonical Writer 대행: Claude)

| 항목 | 내용 |
|---|---|
| owner 결정 | 산출물에 depends_on 요구 (You쌤, 2026-09-12) |
| 규칙 변경 | [[doc-writing-principles]] v1.5→v1.6 §1-2: frontmatter 있는 산출물은 `relations.depends_on: [<case-id>]` 필수. 관계어는 depends_on(part_of 아님 — has_part 역기입 의무 회피). outputs/case-drone-notice/README.md 동기화 |
| 적용 | pilot-a v1.1→v1.2, pilot-b v1.0→v1.1에 `depends_on: [case-drone-notice]` 추가. 본문 무수정 |
| Correction Cap 판단 | 정책 §7 Gate와 §3 Cap은 사실·조건·수치 **내용** 수정에 적용. G-04는 새 규칙 준수를 위한 메타데이터 변경이라 Cap 소진에 산입하지 않음. 이 해석은 verification-policy 다음 개정 시 명문화 필요 |
| Readback | 학교·장소·반별 시간·사용 제한 문구 변경 없음. relations 대상 `case-drone-notice`는 `grep "^id: case-drone-notice$"` 1건 실존. depends_on 순환 없음(case-drone-notice는 output에 의존하지 않음) |
| 해소 | T-06·T-07 HOLD 사유 소멸. reviewer-structure 단독 재검사(2026-09-12) → 15행 전부 SUPPORT/class 2, **verdict PASS** 확정. depends_on 순환 2단계 검사 통과. 편차: 표 앞에 사고 과정 2문장 출력(계약 §2 위반, 경미 — 재실행 없이 기록) |

## 6. 실행 원장 기입 후보 (Supabase action_ledger INSERT용)

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 35 | 2026-09-12 | G-01 Correction Gate PASS → pilot-a v1.0→v1.1 (사용 제한 문구 Source 일치, Readback 통과). 정식 등록 리뷰어 4명으로 r2 재검수 → HOLD (FAIL 해소, Source 공백 HOLD 12건). 리뷰어 편차 4건 기록, 규칙 공백 1건(산출물 relations) 발견 | verification-policy §7·§9, reviewer-output-contract v0.2 | reviewer-output-contract v0.2→v0.3 (꼬리 텍스트 금지 명문화) | outputs/.../pilot-a-jangbok-drone-notice.md v1.1, ledger/evidence-pilot-a-jangbok-2026-09-12.md §4-1, ledger/evidence-pilot-a-jangbok-2026-09-12-r2.md |

## 부록 — 리뷰어 원문 요지 (전문은 세션 기록)

- **evidence** 10행: E-01~E-05·E-09 SUPPORT(class 3), E-06 "방학 중" UNSUPPORTED, E-07 날짜·요일 부재 UNSUPPORTED, E-08 Source freshness unknown UNSUPPORTED, E-10 evidence_refs INACCESSIBLE(오류). verdict HOLD.
- **safety** 7행: S-01 개인정보·S-02 비밀값·S-04 완화표현·S-06 단정·S-07 책임경계 PASS(class 1). S-03 안전 고지 요구 여부 INACCESSIBLE(장복초.json에서 드론 비행 차시 실재 확인), S-05 장소·시간의 학교 승인 근거 INACCESSIBLE. Tier "표시 2, 실질 2 — 단 사용 제한 삭제 시 실질 3 재심사". verdict HOLD.
- **reader** 11행: R-00 독자 추정 NOTE. R-01 날짜 없음, R-02 반 배정 불명, R-03 연락처·발신 주체 없음, R-04 귀가·준비물·비용 없음, R-05 도착 지점 모호, R-06 본문 2회 중복+검증 문단 혼재, R-07 내부 관리 용어 노출, R-08 브랜드 표기 없음 → HOLD 8건. R-09 표기 일관성 PASS, R-10 오발송 방지 고지 PASS. verdict HOLD.
- **structure** 13행: T-01~T-05, T-08~T-13 PASS(class 2). T-06 relations 부재, T-07 관계어 검사 대상 없음 → HOLD. verdict HOLD.
