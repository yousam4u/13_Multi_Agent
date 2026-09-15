---
id: evidence-pilot-a-jangbok-2026-09-12-r5
title: 파일럿 A 장복초 4각도 독립 검수 r5 (추석 휴강·안전 문구 요구 없음 owner 확인 후, v1.6)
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
source_refs: [jangbok-drone-notice-source-2026-09, afterschool-official-timetable-2026-08-13, drone-notice-source-packet-test-2026-08]
evidence_refs: [evidence-pilot-a-jangbok-2026-09-12-r4]
tags: [evidence, pilot, jangbok, review, reviewer-4, r5]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  supersedes: [evidence-pilot-a-jangbok-2026-09-12-r4]
---

# 파일럿 A 장복초 4각도 독립 검수 r5 (2026-09-12)

> owner 확인 2건(9/25 추석 연휴 휴강, 학교 안전 문구 요구 없음)을 Source A v1.1에 기록하고, v1.5 Cap 초과 승인을 사후 기록한 뒤, 본문 1조각(9/25 휴강 표기)만 고쳐(v1.6, Cap 1/1) 재검수했다.

## 1. 작업 계약

~~~yaml
action_id: pilot-a-jangbok-drone-notice-review-r5
target: outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md (v1.6)
risk_tier: 2 (frontmatter에 없음 — 본문 Baseline yaml 사용, 가정 표시). safety는 실질 3으로 심사(S-12)
audience: 미지정 (reader R-00 추정: 장복초 항공드론교실 수강생 학부모)
source:
  - workboard/jangbok-drone-notice-source-2026-09.md (v1.1)   # owner 확인 A(추석·안전 요구 없음·Cap 승인 추가) + 엔진 B + 연간계획 C
  - workboard/afterschool-official-timetable-2026-08-13.md
  - workboard/drone-notice-source-packet-test-2026-08.md
canonical_writer: 문장쌤 (v1.6 편집 Claude 대행)
orchestrator: Claude (/review)
~~~

## 2. 합산 판정

**FAIL** (계약 §4 규칙 1 — FAIL 있음: evidence 1, safety 2)

| 리뷰어 | verdict | 행 | FAIL | HOLD | NOTE | 강등 | 형식 위반 |
|---|---|---|---|---|---|---|---|
| evidence | FAIL | 14 | 1 (E-12) | 1 | 1 | 0 | 없음 |
| safety | FAIL | 12 | 2 (S-03·S-12) | 4 | 0 | 0 | risk_tier 줄 근거 서술 (경미) |
| reader | HOLD | 15 | 0 | 10 | 1 | 0 | 없음 |
| structure | HOLD | 14 | 0 | 1 | 0 | 0 | 없음 |

zero-findings: 아니오 (FAIL 3 + HOLD 16). 4명 전원 1차 출력이 형식을 지켜 재실행 0회.

### r4 대비 변화

| 항목 | r4 (v1.5) | r5 (v1.6) |
|---|---|---|
| 9/25 사유 (E-06·S-08·R-02) | HOLD | **해소** — E-05 SUPPORT(추석 연휴). S-09가 "재량휴업일 미포함·무기한 약속"으로 새 HOLD |
| 안전 고지 (S-03) | FAIL "Source 없음" | FAIL 유지 — 근거가 바뀜: "학교가 요구하지 않음은 고지 불요의 근거가 아니다"(safety 실질 Tier 3 판단). reader R-14는 owner 선택 사항으로 HOLD |
| Cap 초과 절차 (S-07) | FAIL | **해소** — Source A에 승인 사후 기록. safety r5는 S-07을 내지 않음 |
| 지난 날짜 (R-01) | FAIL | HOLD로 완화 (E-11·S-11·R-01) — 발송 예정일 미확인이 원인으로 특정됨 |
| **새 FAIL** §사용 제한 문단 모순 (E-12) | — | 문단이 "과목명·연락처·회차·안전 고지는 Source 없음"이라 적었는데 v1.5·v1.6 Source에 전부 있음. 오케스트레이터가 v1.4 문구를 갱신하지 않은 누락 |
| Tier 2/3 (S-12) | FAIL(S-06) | FAIL 유지 — owner 결정 대기 |
| INDEX 개별 행 (T-10) | HOLD | HOLD 유지 |

## 3. HOLD 계약 (병합 — FAIL이므로 참고용)

~~~yaml
missing_evidence: (1) 발송 예정일 (E-11·S-11·R-01·R-07) — 4명 공통 next_single_check. (2) 안전 고지: "학교 요구 없음"의 서면 근거 또는 자발적 한 줄 포함 여부 owner 결정 (S-03·S-04·R-14). (3) Tier 2/3 결정과 Tier 3 승인자 (S-12). (4) 학교 발송 승인 (S-06). (5) 반 배정 확인·도착 지점·별관 위치·귀가·준비물 (R-02~R-05·R-08). (6) 재량휴업일 등 제외 사유 범위 (S-09). (7) INDEX 등록 규칙 (T-10). (8) §사용 제한 문단 정정 (E-12).
next_single_check: owner에게 발송 예정일 1건 확인 → Source A "발송 예정일" 행 기입. (4명 모두 이 한 건을 첫 확인으로 지정)
owner_or_authority: You쌤(발송일·안전 문구·Tier 결정) / 장복초 방과후 담당(반 배정·도착 지점·귀가·준비물·발송 승인)
resume_condition: 발송 예정일이 Source A에 기록되고 본문 수업일이 그 날짜 기준 남은 회차로 정리되며, §사용 제한 문단이 현행 Source와 일치하게 정정된 뒤 재검수. 안전 고지를 본문에 넣으면 Tier 3 승격·사람 승인.
~~~

## 4. 리뷰어 판정 중 오케스트레이터가 기록하는 편차 (판단하지 않음)

| # | 편차 | 관련 행 | 비고 |
|---|---|---|---|
| D-01 | safety는 "학교 요구 없음"을 안전 고지 불요의 근거로 인정하지 않고 FAIL 유지(S-03). reader는 같은 사실을 owner 선택으로 보고 HOLD(R-14) | S-03·R-14 | 정책 §3 Tier 3 "드론 안전" 해석 차이. owner 결정 필요: (a) Tier 3로 올리고 안전 한 줄 넣기, (b) Tier 2 유지·학교 서면 근거로 닫기 |
| D-02 | E-12 FAIL은 본문이 아니라 문서 하단 §사용 제한 문단의 낡은 서술 때문. 오케스트레이터 갱신 누락 | E-12 | r5 직후 형식 조치로 정정 (§5 참조) |
| D-03 | reader R-09: 발송 후보 본문 앞에 소제목이 없어 경계 불명 | R-09 | r5 직후 형식 조치로 소제목 추가 (§5 참조) |
| D-04 | safety S-09: "매주 금요일(법정공휴일·임시 공휴일 제외)"가 재량휴업일·학사일정 변경을 포함하지 않아 무기한 약속으로 읽힘 | S-09 | owner 표현 그대로 옮긴 결과. 표현 조정은 owner 결정 |

## 5. Correction Gate 후보·형식 조치

| Gate | Baseline fragment | Evidence-backed reason | 최소 변경 | 상태 |
|---|---|---|---|---|
| G-07 | "9월 수업일: 9/4, 9/11, 9/18" | R-01·E-11·S-11 — 발송일 기준 경과 | 발송일 확정 후 남은 회차만 | owner 발송일 대기 |
| G-08 | 본문 전체 | S-03 — 안전 고지 | owner 결정 (a)/(b) | 결정 대기 |
| 형식-1 | §사용 제한 문단 | E-12 CONTRADICT | 현행 Source 상태로 문구 정정 (본문 아님) | **r5 직후 집행** |
| 형식-2 | 발송 후보 본문 경계 | R-09 | `### 발송 후보 본문 (v1.6)` 소제목 추가 | **r5 직후 집행** |
| G-03 (이월) | Baseline 절 병존 | R-09 계열 | 별도 파일 분리 | 규칙 명문화 대기 |

## 6. 실행 원장 기입 후보 (Supabase action_ledger INSERT용)

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 44 | 2026-09-12 | 파일럿 A owner 확인 2건(9/25 추석 휴강·학교 안전 문구 요구 없음) Source A v1.1 기록 + v1.5 Cap 초과 승인 사후 기록. 안내문 v1.6(G-09: 9/25 휴강 표기 1조각, Cap 1/1). 리뷰어 4명 r5 → FAIL 3(E-12 §사용 제한 문단 모순, S-03 안전 고지, S-12 Tier) + HOLD 16. 형식 위반 0·재실행 0. 4명 공통 next_single_check = 발송 예정일. r5 직후 형식 조치 2건(§사용 제한 정정·본문 소제목) | verification-policy §3·§7·§8, reviewer-output-contract v0.3 | 없음 (owner 결정 대기: 드론 안내문 Tier 2/3·안전 한 줄 포함 여부) | workboard/jangbok-drone-notice-source-2026-09.md v1.1, outputs/.../pilot-a-jangbok-drone-notice.md v1.6, ledger/evidence-pilot-a-jangbok-2026-09-12-r5.md, INDEX.md |

## 부록 — 리뷰어 4명 원문 표

### A. reviewer: evidence — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | 학교명 "장복초" | afterschool-official-timetable-2026-08-13 / jangbok-drone-notice-source-2026-09 | `workboard/afterschool-official-timetable-2026-08-13.md:78` ; `workboard/jangbok-drone-notice-source-2026-09.md:27` | SUPPORT | 1 | PASS |
| E-02 | 과목명 "항공드론교실" | jangbok-drone-notice-source-2026-09 | `workboard/jangbok-drone-notice-source-2026-09.md:28`(Source A), `:45`(Source B 프로그램) | SUPPORT | 1 | PASS |
| E-03 | 수업 주기 "매주 금요일(법정공휴일 및 임시 공휴일 제외)" | jangbok-drone-notice-source-2026-09 / afterschool-official-timetable-2026-08-13 | `workboard/jangbok-drone-notice-source-2026-09.md:29` ; 요일 `workboard/afterschool-official-timetable-2026-08-13.md:78` "장복초 (금)" | SUPPORT | 1 | PASS |
| E-04 | 9월 수업일 목록 9/4(금)·9/11(금)·9/18(금) 3회 | jangbok-drone-notice-source-2026-09 (Source B, 엔진 월간계획서 포인터) | `workboard/jangbok-drone-notice-source-2026-09.md:48` | SUPPORT | 1 | PASS |
| E-05 | 9/25(금)은 추석 연휴로 수업 없음 | jangbok-drone-notice-source-2026-09 (Source A owner 확인) | `workboard/jangbok-drone-notice-source-2026-09.md:33` ; 계획 부재 관찰 `:52` | SUPPORT | 1 | PASS |
| E-06 | 장소 "별관 3층 과학실 1" (장복초 고유, 타교 복사 아님) | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:87` (§장복초 학기 중) | SUPPORT | 1 | PASS |
| E-07 | A반 13:00~13:40 / B반 13:50~14:30 / C반 14:40~15:20 | afterschool-official-timetable-2026-08-13 / jangbok-drone-notice-source-2026-09 | `workboard/afterschool-official-timetable-2026-08-13.md:84-86` ; `workboard/jangbok-drone-notice-source-2026-09.md:47` | SUPPORT | 1 | PASS |
| E-08 | 학기 중 시간표 적용(방학 중 09:00대 아님) — 장복초 개학일 2026-08-25 이후 | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:80,82-87` | SUPPORT | 1 | PASS |
| E-09 | 발신 주체 "You쌤(You쌤융합교육원)" 및 연락처 자리표시자 `{{YOUSSEM_CONTACT_PHONE}}` | jangbok-drone-notice-source-2026-09 (Source A) | `workboard/jangbok-drone-notice-source-2026-09.md:30-31` | SUPPORT | 1 | PASS |
| E-10 | 운영 문구 "수업 5분 전까지 도착" | drone-notice-source-packet-test-2026-08 | `workboard/drone-notice-source-packet-test-2026-08.md:30` (§Source A) — 단, 동 파일 frontmatter `freshness: unknown`(`:14`), 발송 금지 명시(`:59`) | SUPPORT | 4 | NOTE |
| E-11 | 본문이 9/4·9/11·9/18을 앞으로 있을 수업일로 제시(독자 행동 유발) — 문서 updated 2026-09-12 기준 9/4·9/11은 이미 경과 | jangbok-drone-notice-source-2026-09 | `workboard/jangbok-drone-notice-source-2026-09.md:35` 발송 예정일 **미확인** — 남은 수업일 확정 불가 명시 | UNSUPPORTED | 1 | HOLD |
| E-12 | §사용 제한(대상 `:122`) "과목명·연락처·회차·안전 고지는 아직 Source가 없다" | jangbok-drone-notice-source-2026-09 | 과목명 `:28`, 연락처 `:31`, 안전 고지 요구 없음 `:32`, 회차(9월 3회) `:48` — 네 항목 모두 Source 존재 | CONTRADICT | 1 | FAIL |
| E-13 | 대상 학년·반 배정 확인 방법·준비물·비용 — 본문에 단정된 항목 없음(Source 공백을 넘지 않음) | jangbok-drone-notice-source-2026-09 | `workboard/jangbok-drone-notice-source-2026-09.md:46` 대상 1~6학년만 존재, 준비물·비용 행 없음 ; 대상 본문 `:104-118`에 해당 문구 없음 | SUPPORT | 1 | PASS |
| E-14 | 과목명 표기 일관성 — Source C는 "항공드론"으로 표기가 다름 | jangbok-drone-notice-source-2026-09 (Source C) | `workboard/jangbok-drone-notice-source-2026-09.md:56-57` (학교 제출 문서 Source B 표기를 따른다고 명시) | SUPPORT | 1 | PASS |

hold:
  missing_evidence: (1) 안내문 발송 예정일 — Source A `:35` 발송 예정일 미확인. 발송일이 없으면 9/4·9/11 경과분을 포함한 "9월 수업일" 제시가 유효한지 판정 불가. (2) §사용 제한 문단(`:122`)이 v1.6 본문 및 Source A·B와 모순 상태로 남아 있음(E-12 CONTRADICT).
  next_single_check: owner에게 발송 예정일 1건만 확인하고 Source A `발송 예정일` 행에 값을 기입한다. 값 기입 후 §사용 제한 문단의 "과목명·연락처·회차·안전 고지 Source 없음" 서술을 Source A `:28,31,32`·Source B `:48`과 대조한다.
  owner_or_authority: You쌤 (Source 소유자 겸 발신 주체, `workboard/jangbok-drone-notice-source-2026-09.md:9,30`). 정본 반영은 Canonical Writer가 Correction Gate 통과분만.
  resume_condition: 발송 예정일이 Source A에 기록되고(E-11 해소), §사용 제한 문단이 현행 Source 상태와 일치하도록 정정되면(E-12 해소) 재검수한다. 두 조건 중 하나라도 미충족이면 발송 후보로 사용하지 않는다.

### B. reviewer: safety — verdict FAIL

risk_tier 줄 원문: "표시 2, 실질 3 (드론 비행 안전 + 학교 제출 월간계획서 연계 → verification-policy §3 Tier 3 기준으로 심사)"

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | 본문·부속 절에 학생 실명·연락처·학부모 정보·생년월일·주소·사진 없음 | 대상 파일 | pilot-a-jangbok-drone-notice.md L22-123 전체 | SUPPORT | 1 | PASS |
| S-02 | 연락처 값이 문서에 복사되지 않고 자리표시자만 사용 | 대상 파일 / jangbok-drone-notice-source-2026-09 | 대상 L89, L116 `{{YOUSSEM_CONTACT_PHONE}}` / Source A L31 | SUPPORT | 1 | PASS |
| S-03 | 1~6학년 대상 드론 비행 수업 학부모 안내문에 물리 안전 고지가 한 줄도 없이 "본문 변경 없음"으로 종결됨 | verification-policy / jangbok-drone-notice-source-2026-09 | 정책 §3 Tier 3 "드론 안전 … 책임 경계" / 대상 L100 "학교 요구 없음 → 본문에 추가하지 않음", 본문 L104-118 | CONTRADICT | 1 | FAIL |
| S-04 | 보호자 동의·상해보험·연령 제한 요건이 "학교 요구 없음으로 해석"이라는 추론으로만 처리됨 | jangbok-drone-notice-source-2026-09 | Source A L32 "보호자 동의·보험 요건도 학교 요구 없음으로 해석하되" | UNSUPPORTED | 3 | HOLD |
| S-05 | Source에 없는 안전 완화 표현("괜찮다"·"위험 없음") 없음. "수업 5분 전 도착" 운영 문구는 Source 근거 있음 | drone-notice-source-packet-test-2026-08 | 패킷 L30 / 대상 본문 L114 | SUPPORT | 3 | PASS |
| S-06 | 안내문 발송에 대한 학교(장복초) 승인 여부 확인 불가. Source A가 스스로 "학교 승인 문서 원본은 아니다"로 한정 | jangbok-drone-notice-source-2026-09 | Source A 사용 제한 L61 | INACCESSIBLE | 3 | HOLD |
| S-07 | 시간·장소·반 구성이 공식 시간표 §장복초(금) 학기 중과 일치 (권한 밖 일정 단정 아님) | afterschool-official-timetable-2026-08-13 | 시간표 L78-87 / 대상 본문 L109-112 | SUPPORT | 1 | PASS |
| S-08 | 저작권 있는 외부 자료 인용·전재 없음 | 대상 파일 | 본문 L104-118, 사용 제한 L120-122 | SUPPORT | 1 | PASS |
| S-09 | "매주 금요일(법정공휴일 및 임시 공휴일 제외)"이 학교 재량휴업일·학사일정 변경을 제외 목록에 넣지 않은 채 9월 이후 기간까지 무기한 약속 | jangbok-drone-notice-source-2026-09 | Source A L29(제외 사유 2종만) / 대상 본문 L106 | UNSUPPORTED | 3 | HOLD |
| S-10 | 금지 표현 "늘봄학교" 미사용, 브랜드 표기 You쌤융합교육원 준수 | akm-operating-pointers | 포인터 L31-32 / 대상 본문 L116 | SUPPORT | 1 | PASS |
| S-11 | 발송 예정일 미확인 상태에서 본문 수업일 9/4·9/11이 이미 경과(오늘 2026-09-12) — 발송 시 지난 일정 안내가 됨 | jangbok-drone-notice-source-2026-09 | Source A L35 "발송 예정일 미확인" / 대상 본문 L108, L102 | UNSUPPORTED | 3 | HOLD |
| S-12 | 문서가 risk_tier 2로 운영되어 Tier 2 Cap·검증 수준을 적용했으나, 드론 비행 안전과 학교 제출 문서(Source B, 지도강사 서명란) 연계로 실질은 Tier 3 | verification-policy / jangbok-drone-notice-source-2026-09 | 정책 §3 Tier 3행 / 대상 L33 `risk_tier: 2`, L67·L93 "Cap 1/1" / Source B L40 | CONTRADICT | 1 | FAIL |

hold:
  missing_evidence: (1) 드론 비행 수업 학부모 안내문에 들어갈 안전 고지 문구의 확정 근거 — "학교가 요구하지 않음"은 고지 불요의 근거가 아니다. (2) 보호자 동의·상해보험 가입·연령 제한 적용 여부의 1차 근거(학교 방과후 운영 계약·보험 증권). (3) 장복초의 안내문 발송 승인. (4) 발송 예정일과 그에 따른 유효 수업일. (5) Tier 3 승인자 서명.
  next_single_check: 장복초 방과후 담당자에게 단 한 건 — "항공드론교실 학부모 안내문에 넣어야 할 안전 고지·보호자 동의·보험 문구가 있는지, 없다면 없음을 문서로 회신해 줄 수 있는지"를 서면(메일·공문)으로 질의하고 회신본을 workboard에 Source로 적재한다.
  owner_or_authority: 장복초 방과후 담당 부장(안전 고지·발송 승인·발송일) / You쌤(You쌤융합교육원, 보험·연령 제한 및 Tier 3 최종 승인)
  resume_condition: 위 서면 회신이 Source로 적재되고, 그 회신에 따라 본문에 안전 고지(또는 "학교 요구 없음"의 문서 근거)가 반영되며, `risk_tier`가 frontmatter에 3으로 명시되고 Tier 3 사람 승인(정책 §3)이 기록된 뒤 재검수한다. 그 전까지 외부 발송 금지.

### C. reviewer: reader — verdict HOLD

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | 독자 추정: frontmatter에 `audience` 필드 없음(L1-20). 본문 "안녕하세요… 안내드립니다", "부탁드립니다" 어투와 사용 제한 절 "실제 학부모 발송"(L122)으로 보아 독자는 장복초 항공드론교실 수강생 학부모로 추정. 이 추정 위에서 R-01~R-14를 판정함 | pilot-a-jangbok-drone-notice | 대상 L1-20 frontmatter, L104-118 본문, L122 | UNSUPPORTED | 6 | NOTE |
| R-01 | 행동가능성(언제): 본문 "9월 수업일: 9/4(금), 9/11(금), 9/18(금)"(L108) 중 9/4·9/11은 문서 갱신일 2026-09-12 기준 이미 지난 날짜다. 발송 예정일이 Source A에 "미확인"(L35)이므로 학부모가 이 안내를 받는 시점에 남은 수업일이 몇 회인지 알 수 없다. 독자는 이미 끝난 회차를 준비하거나 남은 회차를 놓칠 수 있다 | jangbok-drone-notice-source-2026-09 | 대상 L108 / Source A L35 "발송 예정일 미확인" | UNSUPPORTED | 6 | HOLD |
| R-02 | 행동가능성(무엇): 학부모가 자기 자녀가 A·B·C 중 어느 반인지 확인할 방법이 본문에 없다. 반 배정을 모르면 L110-112의 세 시간대 중 어느 것을 따라야 할지 결정할 수 없고, "수업 5분 전까지 도착"(L114)도 실행 불가다. 대상 문서 자신도 미해결로 인정(L102 "반 배정") | pilot-a-jangbok-drone-notice | 대상 L110-112, L114, L102 | UNSUPPORTED | 6 | HOLD |
| R-03 | 행동가능성(어디): 장소 "별관 3층 과학실 1"(L109)만 있고 별관 위치·출입구·학부모가 자녀를 데려다주거나 기다릴 지점이 없다. 저학년(Source B 대상 "1~6학년") 학부모는 첫 회차에 어디로 가야 할지 판단할 수 없다. 대상 문서 자신도 미해결로 인정(L102 "도착 지점·별관 위치") | jangbok-drone-notice-source-2026-09 | 대상 L109, L102 / Source B L46 "대상 1~6학년" | UNSUPPORTED | 6 | HOLD |
| R-04 | R-누락(귀가): 수업 종료 후 귀가 방법·인솔 여부·보호자 인계 지점이 본문 어디에도 없다. 종료 시각은 시간대(L110-112)에서 읽히지만 "누가 어떻게 데려가는가"는 학부모가 반드시 묻는 질문이다. 대상 문서 자신도 미해결로 인정(L102 "귀가") | pilot-a-jangbok-drone-notice | 대상 L104-118 본문 전체, L102 | UNSUPPORTED | 6 | HOLD |
| R-05 | R-누락(준비물·비용): 준비물·복장·재료비 언급이 본문에 전혀 없다. 없으면 "준비물 없음·추가 비용 없음"이라고 적어야 독자가 행동을 종료할 수 있는데, 그 문장도 없어 독자는 챙길 것이 있는지 없는지 알 수 없다. 대상 문서 자신도 미해결로 인정(L102 "준비물") | pilot-a-jangbok-drone-notice | 대상 L104-118 본문 전체, L102 | UNSUPPORTED | 6 | HOLD |
| R-06 | R-행동가능성(연락): 문의 줄이 `문의: You쌤(You쌤융합교육원) {{YOUSSEM_CONTACT_PHONE}}`(L116)로 자리표시자 상태다. 이 상태의 본문이 그대로 전달되면 독자는 R-02~R-05의 어떤 질문도 물어볼 수 없다. 치환 시점은 변경 기록(L89)에만 있고 본문 독자에게는 보이지 않는다 | jangbok-drone-notice-source-2026-09 | 대상 L116, L89 / Source A L31 | UNSUPPORTED | 6 | HOLD |
| R-07 | R-모호성(적용 기간): "매주 금요일(법정공휴일 및 임시 공휴일 제외)"(L106)과 "9월 수업일"(L108)이 함께 놓여, 이 안내가 9월 한 달만 유효한지 이후에도 계속 유효한지 두 가지로 읽힌다. 10월 이후 수업일은 어디서 확인하는지도 없어 독자가 다음 달 행동을 결정할 수 없다 | pilot-a-jangbok-drone-notice | 대상 L106, L108 | UNSUPPORTED | 6 | HOLD |
| R-08 | R-모호성(도착 기준): "수업 5분 전까지 도착"(L114)의 도착 지점이 지정되지 않아 학교 정문·별관 입구·과학실 1 중 어디인지 두 가지 이상으로 읽힌다. 반마다 시작 시각이 달라(L110-112) 기준 시각도 반 배정(R-02)에 의존한다 | pilot-a-jangbok-drone-notice | 대상 L114, L109-112 | UNSUPPORTED | 6 | HOLD |
| R-09 | R-모호성(발송 본문 경계): 상단 경고는 "아래 'v1.5' 절의 본문(v1.6으로 갱신) 하나뿐"(L24)이라 하는데, 실제 본문 L104-118은 `### v1.6 — Correction Gate G-09 집행` 표(L93-102) 바로 뒤에 제목 없이 붙어 있다. 어느 절이 발송 후보 본문인지 경계가 표시되지 않아 복사 대상을 잘못 고를 여지가 있다. (제안: 본문 앞에 `### 발송 후보 본문 (v1.6)` 같은 명시적 소제목 — 제안이며 verdict에 영향 없음) | pilot-a-jangbok-drone-notice | 대상 L24, L93-102, L104-118 | UNSUPPORTED | 6 | HOLD |
| R-10 | R-대상 수준: 발송 후보 본문(L104-118)만 놓고 보면 "매주 금요일", "장소", "A반 13:00~13:40", "5분 전까지 도착" 등 학부모·초등학생이 사전 지식 없이 읽을 수 있는 어휘만 쓰였다. 본문 범위 내 미설명 전문용어 없음 | pilot-a-jangbok-drone-notice | 대상 L104-118(발송 후보 본문 전 범위) 검사 | SUPPORT | 6 | PASS |
| R-11 | R-일관성(학교명·반 이름·시간 형식): 검사 범위 내에서 학교명은 "장복초"로만(L36·L104) 표기되고 다른 표기 혼용 없음. 반 이름은 A반·B반·C반으로 통일(L41-43, L110-112). 시간 형식은 `HH:MM~HH:MM`로 통일(L110-112). 날짜 형식은 발송 후보 본문 내에서 `9/4(금)` 형태로 통일(L108) | pilot-a-jangbok-drone-notice | 대상 L36, L41-43, L104, L108, L110-112 검사 | SUPPORT | 6 | PASS |
| R-12 | R-브랜드: 발송 후보 본문에 "You쌤(You쌤융합교육원)" 표기가 있고(L116) 금지 표현 "늘봄학교"는 대상 파일 전 범위(L1-123)에 나타나지 않는다. Source 시간표의 "늘봄 1"(타 학교 장소명)은 대상 문서로 옮겨지지 않았다 | afterschool-official-timetable-2026-08-13 | 대상 L1-123 전 범위 검사 / Source L38·L44 대조 | SUPPORT | 6 | PASS |
| R-13 | R-행동가능성(시간·장소 명시 자체): "장소: 별관 3층 과학실 1"(L109)과 반별 시작·종료 시각(L110-112)은 공식 시간표 §장복초 학기 중과 문자 그대로 일치하여, 반 배정을 아는 독자에 한해 시각 정보는 행동 가능하다 | afterschool-official-timetable-2026-08-13 | 대상 L109-112 / Source L82-87 §장복초 학기 중 | SUPPORT | 6 | PASS |
| R-14 | R-누락(안전 안내): 드론 수업임에도 학부모가 읽을 안전 관련 한 줄이 본문(L104-118)에 없다. Source A는 "학교 요구 없음"이며 "자발적 안전 한 줄을 넣을지는 owner 선택"으로 판단을 열어두었으므로(Source A L32), 독자 관점 누락 여부가 미결이다. 사실 판단 권한이 없어 낮추는 방향으로만 기록 | jangbok-drone-notice-source-2026-09 | 대상 L100·L104-118 / Source A L32 | UNSUPPORTED | 6 | HOLD |

hold:
  missing_evidence: 발송 예정일(R-01), 반 배정 확인 방법(R-02), 도착 지점·별관 위치(R-03), 귀가 방법·인계 지점(R-04), 준비물·재료비 유무(R-05), 치환된 문의 연락처의 본문 노출 형태(R-06), 안내문 적용 기간 및 10월 이후 확인 경로(R-07), 자발적 안전 문구 포함 여부에 대한 owner 결정(R-14)
  next_single_check: owner에게 "이 안내문을 며칠에 발송하는가"를 한 건만 확인한다. 발송일이 확정되면 R-01(지난 수업일 표기)이 즉시 해소되고 R-07(적용 기간) 판단 기준도 생긴다. 확인 결과는 `workboard/jangbok-drone-notice-source-2026-09.md` Source A "발송 예정일" 행에 기록한다
  owner_or_authority: You쌤(발송일·안전 문구 포함 여부 결정) / 장복초 방과후 담당자(반 배정 확인 방법·별관 도착 지점·귀가 인계·준비물·재료비)
  resume_condition: Source A에 발송 예정일이 기록되고, 반 배정 확인 방법·도착 지점·귀가 방법·준비물(없으면 "없음" 명시) 4항목이 Source에 추가되어 발송 후보 본문에 반영된 뒤 reader 재검수

### D. reviewer: structure — verdict HOLD

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| T-01 | frontmatter가 `---`로 시작하고 필수 공통 필드(id/title/type/status/version/created/updated/owner) + akm 공통 필드(semantic_role/scope/authority/freshness)가 모두 존재한다 | akm-metadata-standard §2 | 대상 파일:1-20 | SUPPORT | 2 | PASS |
| T-02a | status: candidate는 허용값 6종 중 하나다 | akm-metadata-standard §7 | 대상 파일:5 | SUPPORT | 2 | PASS |
| T-02b | authority: working, freshness: current는 표준 표의 값이다 | akm-metadata-standard §5, §6 | 대상 파일:13-14 | SUPPORT | 2 | PASS |
| T-02c | type: output은 ontology §2의 노드 7종 목록에 없다. 그러나 doc-writing-principles §1-2가 "산출물은 ontology 7종에 속하지 않고 frontmatter도 강제하지 않는다"고 명시적으로 예외를 둔다 — 이 문서는 그 예외 아래 자율적으로 frontmatter를 추가한 것으로 판단 | ontology §2 vs doc-writing-principles §1-2 | 대상 파일:4, doc-writing-principles.md:45-47, ontology.md:38-46 | SUPPORT | 2 | PASS |
| T-03 | id `pilot-a-jangbok-drone-notice`가 저장소 전체에서 1건만 존재한다 | Grep | `grep "^id: pilot-a-jangbok-drone-notice$"` → 1건(대상 파일 자신) | SUPPORT | 2 | PASS |
| T-04 | relations.depends_on 대상 `case-drone-notice`가 실제 파일의 id로 존재한다 | Grep | `grep "^id: case-drone-notice$"` → concepts/case-drone-notice.md:2 | SUPPORT | 2 | PASS |
| T-05 | 사용된 관계어는 depends_on 하나뿐이며, doc-writing-principles §1-2가 산출물에 요구하는 정확한 형태(`depends_on: [<case-id>]`)와 일치한다. part_of 미사용이므로 쌍방 기록 의무 없음 | doc-writing-principles §1-2 | 대상 파일:18-19 | SUPPORT | 2 | PASS |
| T-06 | depends_on 사슬을 2단계 따라가도(대상→case-drone-notice→harness-engineering/loop-engineering/double-entry-knowledge) 대상 자신으로 되돌아오지 않는다 | Grep | concepts/case-drone-notice.md:13 | SUPPORT | 2 | PASS |
| T-07 | 대상 status가 candidate(confirmed 아님)이므로 판단 27(confirmed는 draft 의존 불가) 규칙이 적용되지 않는다 | k-doc-system 판단 27 | 대상 파일:5 | SUPPORT | 2 | PASS |
| T-08 | 본문에 이중대괄호 위키링크가 전혀 없다 — 검사 대상 없음(부적합 링크 없음) | Grep | 대상 파일 → 매칭 0건 | SUPPORT | 2 | PASS |
| T-09 | 동일 제목/개념("장복초 항공드론") 중복 정의 문서는 없다 — 검색된 파일은 Source·evidence·case 문서로 이 산출물과 정당한 관계(원본/평가/상위사례)이며 SSOT 중복이 아니다 | Grep | `grep "장복초 드론 안내문|장복초 항공드론"` → 6건: 대상 파일 자신, workboard 원본, ledger evidence 3건, concepts/case-drone-notice.md | SUPPORT | 2 | PASS |
| T-10 | INDEX.md(또는 AKM-You/INDEX.md)에 이 문서(`pilot-a-jangbok-drone-notice`) 행이 없다 | Grep | `grep "pilot-a-jangbok-drone-notice"` on INDEX.md → 매칭 0건 | CONTRADICT | 2 | HOLD |
| T-11 | 본문 첫 인용구는 `> **정의** \|` 형식이 아니다(`> ⚠ **검증용 파일...**`). 그러나 doc-writing-principles §4-1·체크리스트가 정의 블록을 "concept 문서" 한정으로 요구하므로 이 output 문서에는 적용되지 않는다 | doc-writing-principles §4-1, 체크리스트(149줄) | 대상 파일:24, doc-writing-principles.md:101-103, 149 | SUPPORT | 2 | PASS |
| T-12 | 연락처 값 대신 포인터 변수 `{{YOUSSEM_CONTACT_PHONE}}`만 기록되어 있다 | 대상 파일 본문 | 대상 파일:116 | SUPPORT | 2 | PASS |

hold:
  missing_evidence: INDEX.md(또는 AKM-You/INDEX.md)에 `pilot-a-jangbok-drone-notice` 산출물 등록 행이 없음
  next_single_check: INDEX.md에서 outputs/case-drone-notice/ 산출물 등록 규칙(있다면) 확인 후 이 문서를 한 줄로 등록하거나, 산출물은 등록 대상이 아님을 규칙 문서에서 명시적으로 확인
  owner_or_authority: You쌤
  resume_condition: INDEX.md 등록 완료 또는 "산출물은 INDEX 등록 대상 아님"이 규칙에 명시적으로 확인되면 재개
