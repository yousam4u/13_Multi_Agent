---
id: evidence-pilot-a-jangbok-2026-09-12-r4
title: 파일럿 A 장복초 4각도 독립 검수 r4 (owner 확인 + 엔진 월간계획서 Source 추가, v1.5)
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
evidence_refs: [evidence-pilot-a-jangbok-2026-09-12-r3]
tags: [evidence, pilot, jangbok, review, reviewer-4, r4]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  supersedes: [evidence-pilot-a-jangbok-2026-09-12-r3]
---

# 파일럿 A 장복초 4각도 독립 검수 r4 (2026-09-12)

> r3 HOLD 항목을 owner 확인(과목명·매주 금요일·공휴일 제외·발신자·연락처 변수명)과 방과후엔진 9월 월간계획서 포인터(수업일 3회·시간·대상)로 메운 뒤(v1.5), 재검수했다. 연락처 값은 `C:\YouDefine-Secrets\.env`의 `YOUSSEM_CONTACT_PHONE`에만 저장(저장소 공개 GitHub).

## 1. 작업 계약

~~~yaml
action_id: pilot-a-jangbok-drone-notice-review-r4
target: outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md (v1.5)
risk_tier: 2 (frontmatter에 없음 — 본문 Baseline yaml risk_tier: 2 사용, 가정 표시). safety는 실질 3으로 심사(S-06)
audience: 미지정 (reader R-00 추정: 장복초 항공드론교실 수강생 학부모)
source:
  - workboard/jangbok-drone-notice-source-2026-09.md          # owner 확인 A + 엔진 월간계획서 포인터 B + 연간계획 C, authority reviewed
  - workboard/afterschool-official-timetable-2026-08-13.md    # 공식 시간표, authority confirmed
  - workboard/drone-notice-source-packet-test-2026-08.md      # 운영 문구 출처만
canonical_writer: 문장쌤 (v1.5 편집은 Claude 대행, owner 지시 2026-09-12)
orchestrator: Claude (/review)
~~~

## 2. 합산 판정

**FAIL** (계약 §4 규칙 1 — FAIL 있음: safety 3, reader 1)

| 리뷰어 | verdict | 행 | FAIL | HOLD | NOTE | 강등 | 형식 위반 |
|---|---|---|---|---|---|---|---|
| evidence | HOLD (재실행본) | 10 | 0 | 3 | 1 | 0 | 1차 출력에 표 뒤 "관련 파일 경로" 목록 → §3 위반, 1회 재실행. 1차본(20행, FAIL 1·HOLD 4)은 §4 편차에 요지만 기록 |
| safety | FAIL | 11 | 3 (S-03·S-06·S-07) | 4 | 0 | 0 | risk_tier 줄에 근거 서술 (경미) |
| reader | FAIL | 13 | 1 (R-01) | 8 | 1 | 0 | 없음 |
| structure | HOLD | 13 | 0 | 1 | 0 | 0 | 없음 |

zero-findings: 아니오 (FAIL 4 + HOLD 16).

### r3 대비 변화

| 항목 | r3 (v1.3) | r4 (v1.5) |
|---|---|---|
| 안내문 사실(학교·과목·요일·시간·장소·발신자) | 과목명·발신자·"매주" UNSUPPORTED | **전부 SUPPORT** (evidence E-01~E-05·E-08, structure T-12 자리표시자 PASS) |
| 방학 시간표 시효 (E-09 FAIL) | FAIL | 해소 — 학기 중 절 SUPPORT |
| 본문 2벌 동거 (R-01 FAIL) | FAIL | reader R-09 HOLD로 완화(상단 경고·라벨 효과). evidence 1차본은 E-20 FAIL로 봤으나 재실행본은 미기재 |
| **새 FAIL** 지난 날짜 안내 (R-01) | — | 9/4·9/11은 문서 갱신일(09-12) 기준 이미 경과, 남은 수업이 9/18 1회뿐임을 독자가 알 수 없음 |
| **새 FAIL** 안전 고지 부재 (S-03) | HOLD | 엔진 월간계획서가 9/11 "안전 수칙" 차시를 보여 물리 위험 실재 확인 → FAIL로 승격 |
| **새 FAIL** Tier·Cap 절차 (S-06·S-07) | — | (a) 드론 안전·학교 제출물 연계로 Tier 3 요건인데 사람 승인 기록 없음. (b) Cap 1 초과 집행의 owner 승인이 채팅에만 있고 Source·문서에 기록 없음 |
| "매주 금요일" vs 9월 3회 (9/25 없음) | — | 새 HOLD (E-06·S-08·R-02): 9/25 미실시 사유가 Source에 없음 |
| INDEX 개별 행 | HOLD (T-12) | HOLD 유지 (T-10). 규칙 명문화 대기 |

## 3. HOLD 계약 (병합 — FAIL이므로 참고용)

~~~yaml
missing_evidence: (1) 9/25(금) 미실시 사유 (E-06·S-08·R-02). (2) 안내문 적용 기간·발송 예정일 — 경과일 게재 유효성 (E-07·R-01·R-03). (3) 학교가 요구하는 안전 고지 문구·보호자 동의·보험 (E-10·S-03·S-04). (4) Tier 3 사람 승인 기록 및 Cap 초과 owner 승인의 문서화 (S-06·S-07). (5) 반 배정 확인 방법·도착 지점·별관 위치·귀가·준비물·비용 (R-04~R-07, S-05). (6) 학교 승인 근거 (S-09). (7) INDEX 개별 행 규칙 (T-10).
next_single_check: owner 확인 1회로 Source A에 세 행 추가 — (a) 9/25 미실시 사유, (b) 안전 고지: 학교 요구 문구 있음/없음, (c) 이 안내문의 발송 예정일과 유효 회차. 동시에 Cap 초과 승인 문장을 Source A에 기록.
owner_or_authority: You쌤(owner·Source 등록) / 장복초 방과후 담당(안전 고지·학교 승인) / 문장쌤(Canonical Writer)
resume_condition: 위 세 행이 locator와 함께 등록되고, 본문에서 지난 날짜가 제거되거나 발송일 기준으로 재작성되며, 안전 고지가 들어가면 Tier 3로 승격해 사람 승인 후 재검수.
~~~

## 4. 리뷰어 판정 중 오케스트레이터가 기록하는 편차 (판단하지 않음)

| # | 편차 | 관련 행 | 비고 |
|---|---|---|---|
| D-01 | evidence 1차본(폐기)은 Baseline 절 09:00 시간 병존을 CONTRADICT FAIL(E-20), Cap 초과 승인 미기록을 HOLD(E-16)로 냈다. 재실행본은 두 행을 내지 않았다(verdict FAIL→HOLD) | E-16·E-20(1차) | 같은 리뷰어·같은 대상·다른 판정. safety S-07이 Cap 문제를 별도로 FAIL로 냈으므로 합산 결과는 영향 없음 |
| D-02 | safety는 표시 Tier 2를 실질 Tier 3로 올려 심사했다(S-06). 정책 §3 "드론 안전 = Tier 3" 근거 | S-06 | 파일럿 계획(drone-notice-akm-pilot-plan)의 risk_tier 2 지정과 충돌. owner 결정 필요: 안내문 자체를 Tier 3로 볼지 |
| D-03 | 오케스트레이터(Claude)가 v1.5에서 Cap 1을 초과(조각 2건)하며 "owner 채팅 승인"을 근거로 집행했다. safety S-07이 정책 §12 Stop Rule 위반으로 FAIL | S-07 | 오케스트레이터 절차 위반 사례. 앞으로 Cap 초과가 필요하면 먼저 Source에 owner 승인 행을 쓰고 집행한다 |
| D-04 | 오케스트레이터가 엔진 월간계획서의 9월 수업일 3개를 본문에 그대로 넣었으나, 문서 갱신일 기준 2개는 이미 지난 날짜였다 (R-01 FAIL·E-07) | R-01·E-07 | Source 충실이 곧 독자 유용성은 아님. 발송일 기준 재작성 필요 |
| D-05 | evidence는 9/25 확인의 next_single_check로 엔진 원본 hwpx 재열람을 지정했다. 오케스트레이터가 이미 전문을 추출해 9/25 행이 없음을 확인했으나 사유는 원본에도 없다 | E-06 | 원본 재열람으로는 해소 불가 → owner/학교 확인으로 경로 수정 필요 |

## 5. Correction Gate 후보 (Canonical Writer용, 미집행)

| Gate | Baseline fragment | Evidence-backed reason | 최소 변경 | 상태 |
|---|---|---|---|---|
| G-07 | L97 "9월 수업일: 9/4, 9/11, 9/18" | R-01 FAIL·E-07 — 경과일 안내 | 발송일 기준 남은 수업일만 기재, 또는 "9월 남은 수업: 9/18(금)" | owner가 발송 예정일 확정 후 |
| G-08 | 본문 전체 | S-03 FAIL — 안전 고지 부재 | 학교 요구 문구 확보 후 1문장 추가 → Tier 3 승격·사람 승인 | Source 대기 |
| G-09 | L95 "매주 금요일(…제외)" + L97 3회 | E-06·S-08·R-02 — 9/25 사유 없음 | 사유 확보 후 "9/25 휴강(사유)" 1건 추가 또는 "매주" 표현 조정 | Source 대기 |
| G-03 (이월) | Baseline 절 병존 | R-09 HOLD | 발송본 별도 파일 분리 | 구조 규칙 명문화 대기 |

## 6. 실행 원장 기입 후보 (Supabase action_ledger INSERT용)

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 42 | 2026-09-12 | 파일럿 A 신규 Source 등록(workboard/jangbok-drone-notice-source-2026-09: owner 확인 + 방과후엔진 9월 월간계획서 포인터 + 연간계획) — 엔진 연동은 파일 복사 없이 포인터·비민감 사실만. 연락처는 `C:\YouDefine-Secrets\.env` `YOUSSEM_CONTACT_PHONE`으로 등록(저장소 공개). 안내문 v1.5(매주 금요일·공휴일 제외·9월 수업일·발신자 자리표시자). 리뷰어 4명 r4 → FAIL 4(지난 날짜 R-01, 안전 고지 S-03, Tier 3 승인 S-06, Cap 초과 S-07) + HOLD 16. evidence 1차 형식 위반 1회 재실행. 편차 5건(D-03 오케스트레이터 Cap 초과 절차 위반 자인) | verification-policy §3·§7·§12, reviewer-output-contract v0.3, CLAUDE.md §SSOT(방과후 산출물 포인터) | 없음 (규칙 결정 대기 2건: 드론 안내문 Tier 2/3, Cap 초과 시 owner 승인 기록 위치) | workboard/jangbok-drone-notice-source-2026-09.md, outputs/.../pilot-a-jangbok-drone-notice.md v1.5, ledger/evidence-pilot-a-jangbok-2026-09-12-r4.md, INDEX.md |

## 부록 — 리뷰어 4명 원문 표

### A. reviewer: evidence — verdict HOLD (재실행본 채택)

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | 학교 "장복초", 과목 "항공드론교실" | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:27-28 §Source A 표 (학교/과목명 행) | SUPPORT | 3 | PASS |
| E-02 | 장소 "별관 3층 과학실 1" | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:87 §장복초(금) > 학기 중 | SUPPORT | 1 | PASS |
| E-03 | A반 13:00~13:40 / B반 13:50~14:30 / C반 14:40~15:20 | afterschool-official-timetable-2026-08-13; jangbok-drone-notice-source-2026-09 | workboard/afterschool-official-timetable-2026-08-13.md:84-86 §장복초(금) > 학기 중; workboard/jangbok-drone-notice-source-2026-09.md:44 §Source B 표 (운영 시간 행) | SUPPORT | 1 | PASS |
| E-04 | 수업 주기 "매주 금요일(법정공휴일 및 임시 공휴일 제외)" | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:29 §Source A 표 (수업 주기 행) | SUPPORT | 3 | PASS |
| E-05 | 9월 수업일 9/4(금), 9/11(금), 9/18(금) | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:45 §Source B 표 (9월 수업일 행) | SUPPORT | 3 | PASS |
| E-06 | "매주 금요일"인데 9월 수업이 3회뿐 = 9/25(금) 미실시. 본문은 사유를 제시하지 않고 두 주장을 병렬 배치 | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:49 "9/25(금)은 계획에 없다 … 사유는 이 Source에 없다" | UNSUPPORTED | 3 | HOLD |
| E-07 | 본문이 9/4·9/11을 안내 대상 수업일로 제시. 문서 updated 2026-09-12 기준 두 날짜는 이미 경과, Source에 안내문 적용 기간·발송 시점 명시 없음 | jangbok-drone-notice-source-2026-09; afterschool-official-timetable-2026-08-13 | workboard/jangbok-drone-notice-source-2026-09.md:45 (날짜만, 유효기간 없음); workboard/afterschool-official-timetable-2026-08-13.md:102-107 §적용 기록 (적용 기간 미기재) | UNSUPPORTED | 3 | HOLD |
| E-08 | 발신 주체 "You쌤(You쌤융합교육원)", 연락처는 `{{YOUSSEM_CONTACT_PHONE}}` 자리표시자 | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:30-31 §Source A 표 (발신 주체/발신 연락처 행) | SUPPORT | 3 | PASS |
| E-09 | 운영 문구 "수업 5분 전까지 도착" | drone-notice-source-packet-test-2026-08 | workboard/drone-notice-source-packet-test-2026-08.md:30 §Source A; 동 파일 frontmatter:14 `freshness: unknown`, :59 "실제 학부모 발송: 금지" | SUPPORT | 3 | NOTE |
| E-10 | 안전 고지 요구사항 없음 — 본문에 안전 문구·보호자 동의·보험 관련 서술 부재 | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:32 §Source A "안전 고지 요구사항 = 미확인", :46 §Source B "학부모 고지 문구는 아님" | UNSUPPORTED | 3 | HOLD |

hold:
  missing_evidence: (1) 9/25(금) 미실시 사유 — "매주 금요일" 규칙과 9월 3회 계획의 정합 근거가 어느 Source에도 없음(jangbok-drone-notice-source-2026-09.md:49가 사유 부재를 명시). (2) 안내문 적용 기간·발송 예정 시점 — Source에 없어 경과일(9/4·9/11) 게재의 유효성 판단 불가. (3) 학교가 요구하는 안전 고지 문구·보호자 동의·보험 여부(동 파일:32 owner 미답).
  next_single_check: 방과후엔진 원본 `D:\Workspace\Projects\afterschool-engine\data\output\2026-09\2609-월간계획서-항공드론교실-장복초.hwpx`에서 9/25 해당 주의 운영 여부와 사유(학사일정·휴업일 표기)를 한 건 확인한다.
  owner_or_authority: You쌤(문서 owner) — 안전 고지 요구사항은 장복초 방과후 담당자 확인 필요.
  resume_condition: 9/25 미실시 사유가 Source에 locator와 함께 기록되고, 안내문 적용 기간(발송일·유효 회차)이 명시되며, 안전 고지 요구사항이 확인 또는 "학교 요구 없음"으로 문서화되면 E-06·E-07·E-10을 재검한다.

### B. reviewer: safety — verdict FAIL

risk_tier 줄 원문: "표시 2 (본문 L33 `risk_tier: 2`, frontmatter 없음), 실질 3 — 드론 비행 안전·학교 제출물 연계로 Tier 3 기준 심사"

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | 학생 실명·학부모 정보·생년월일·주소·사진·이니셜 없음 | 대상 파일 / jangbok-drone-notice-source-2026-09 | 대상 L22~111 전문 / source L21, L59 "개인정보 파일은 참조하지 않는다" | SUPPORT | 1 | PASS |
| S-02 | 연락처 값이 문서에 복사되지 않고 자리표시자만 사용 | 대상 파일 / jangbok-drone-notice-source-2026-09 | 대상 L105 `{{YOUSSEM_CONTACT_PHONE}}`, L89 / source L31 | SUPPORT | 1 | PASS |
| S-03 | 발송 후보 본문 v1.5에 드론 비행 관련 안전수칙·금지행위·사고 시 조치 고지가 한 건도 없다. Source B는 9/11 차시가 "드론을 비행하는데 지켜야 할 안전 수칙"임을 보여 안전 위험이 실재함을 확인시킨다 | jangbok-drone-notice-source-2026-09 | 대상 L93~107 (본문 전체) / source L46 | UNSUPPORTED | 1 | FAIL |
| S-04 | 보호자 동의·상해보험·연령(대상 1~6학년) 관련 고지가 없다. Source A는 이 요구사항을 "미확인"으로 명시 | jangbok-drone-notice-source-2026-09 | 대상 L91, L111 / source L32, L43 "대상 1~6학년" | UNSUPPORTED | 1 | HOLD |
| S-05 | "수업 5분 전까지 도착" 외에 도착 지점·별관 이동 경로 안내가 없어 저학년 이동 안전 경계가 비어 있다. 대상 문서 스스로 미해결로 인정 | 대상 파일 / drone-notice-source-packet-test-2026-08 | 대상 L91 "도착 지점·별관 위치 → HOLD 유지", L98, L103 / packet L30 | UNSUPPORTED | 1 | HOLD |
| S-06 | 대상이 Tier 2로 심사·집행됐으나 드론 안전 및 학교 제출 문서 연계로 정책 §3의 Tier 3 요건(공식 Source·Claim Ledger·책임 경계·사람 승인 필수)에 해당한다. Tier 3 사람 승인 기록이 문서에 없다 | verification-policy | 대상 L33, L67 "Tier 2 Cap 1/1" / policy L56 Tier 3 행, L86 §4-6 | CONTRADICT | 1 | FAIL |
| S-07 | v1.5가 Correction Cap 초과(조각 2건)를 "owner 승인"으로 집행했다고 기재. 정책 §12 Stop Rule 1은 Cap 도달 시 중단을 요구하며, owner 승인의 근거(2026-09-12 채팅)는 리뷰어가 확인할 수 없다 | verification-policy / 대상 파일 | 대상 L88 / policy L51-56 §3, L157 §12-1 | CONTRADICT | 1 | FAIL |
| S-08 | 학부모 고지 문장이 "매주 금요일(법정공휴일 및 임시 공휴일 제외)"로 단정하나, Source B의 9월 수업일은 3회이고 9/25 제외 사유는 Source에 없다. 괄호 조건이 9/25 결강을 설명한다는 근거가 없어 학부모에게 잘못된 일정 기대를 준다 | jangbok-drone-notice-source-2026-09 | 대상 L95, L97 / source L45, L49 "사유는 이 Source에 없다" | UNSUPPORTED | 1 | HOLD |
| S-09 | 학교명·시간·장소를 확정 안내하지만 학교(장복초) 승인 근거가 없다. Source는 authority reviewed이며 "학교 승인 문서 원본은 아니다"라고 스스로 한정 | jangbok-drone-notice-source-2026-09 | 대상 L93~101, L111 / source L58 | INACCESSIBLE | 1 | HOLD |
| S-10 | 금지 표현 "늘봄학교" 미사용, 브랜드는 You쌤융합교육원으로 표기 | akm-operating-pointers | 대상 L105 / pointers L31-32 | SUPPORT | 1 | PASS |
| S-11 | 학교 제출용 월간계획서(서명란 포함)에서 비민감 항목만 이전되었고 서명 이미지·명단은 옮기지 않음 | jangbok-drone-notice-source-2026-09 | 대상 L85, L87 / source L21, L37, L59 | SUPPORT | 1 | PASS |

### C. reviewer: reader — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | frontmatter에 `audience` 필드가 없어 독자를 "장복초 항공드론교실 수강생의 학부모"로 추정하고 검사했다(근거: 본문 "안녕하세요… 안내드립니다" 어투, 정책 §3 Tier 2 "학부모 안내문") | pilot-a-jangbok-drone-notice | 대상 1~20행(frontmatter), 93~107행 | UNSUPPORTED | 6 | NOTE |
| R-01 | 발송 후보 본문이 "9월 수업일: 9/4(금), 9/11(금), 9/18(금)"을 앞으로의 일정처럼 안내하나 문서 갱신일(frontmatter `updated: 2026-09-12`) 기준 9/4·9/11은 이미 지난 날짜다. 독자는 남은 수업이 9/18 1회뿐임을 알 수 없고, 지난 날짜를 준비 대상으로 오인한다 | pilot-a-jangbok-drone-notice / jangbok-drone-notice-source-2026-09 | 대상 8행(`updated`)·97행 / Source A·B 45행 | CONTRADICT | 6 | FAIL |
| R-02 | "매주 금요일(법정공휴일 및 임시 공휴일 제외)"와 "9월 수업일 …3회"가 충돌한다. 9/25(금)은 공휴일이 아닌데 목록에 없어, 독자는 9/25에 자녀를 보내야 하는지 판단할 수 없다. Source B도 사유를 적지 않았다 | jangbok-drone-notice-source-2026-09 | 대상 95~97행 / Source 45·49행 | UNSUPPORTED | 6 | HOLD |
| R-03 | 안내의 적용 기간(언제부터 언제까지 이 시간표인지, 10월 이후 재안내 여부)이 본문에 없다. 독자는 이 안내를 언제까지 유효한 것으로 두어야 할지 알 수 없다 | pilot-a-jangbok-drone-notice | 대상 93~107행 | UNSUPPORTED | 6 | HOLD |
| R-04 | A·B·C반 시간만 제시되고 자녀가 어느 반인지 확인하는 방법(반 배정 통지 경로·문의 절차)이 없다. 독자는 13:00/13:50/14:40 중 어느 시각에 보낼지 결정할 수 없어 행동 불가다. 문서 91행도 "반 배정 확인 방법"을 미해결로 인정 | pilot-a-jangbok-drone-notice | 대상 91행, 99~101행 | UNSUPPORTED | 6 | HOLD |
| R-05 | "수업 5분 전까지 도착" 지시의 도착 지점이 불명확하다. 대상이 1~6학년(Source B)인데 "별관 3층 과학실 1"만 적혀 있고 별관 위치·출입 경로·보호자 동행 여부 안내가 없다 | jangbok-drone-notice-source-2026-09 | 대상 98·103행 / Source B 43행("대상 1~6학년") | UNSUPPORTED | 6 | HOLD |
| R-06 | 수업 종료 후 귀가 방법·귀가 시각 안내(예: C반 15:20 종료 후 인계 방식), 결석·지각·휴강 시 처리 방법이 없다. 학부모가 반드시 묻는 항목이다 | pilot-a-jangbok-drone-notice | 대상 93~107행 | UNSUPPORTED | 6 | HOLD |
| R-07 | 준비물·복장·재료비/수강료 등 비용 항목이 전혀 언급되지 않아(없음이라는 명시도 없음) 독자가 준비 여부를 판단할 수 없다 | pilot-a-jangbok-drone-notice | 대상 93~107행 | UNSUPPORTED | 6 | HOLD |
| R-08 | 문의처가 `{{YOUSSEM_CONTACT_PHONE}}` 자리표시자로 남아 있어 본문 그대로는 독자가 연락할 수 없다. 89행이 "발송 직전 치환"을 지시하지만 본문에는 치환 전 표식이 남는다 | pilot-a-jangbok-drone-notice | 대상 89행, 105행 | UNSUPPORTED | 6 | HOLD |
| R-09 | 같은 파일 안에 구버전 본문(09:00~11:20, "방학 중")과 발송 후보 본문(13:00~15:20)이 함께 있어, 상단 경고를 놓친 사용자가 구버전을 복사하면 독자에게 틀린 시각이 전달된다. 제안: 발송 후보 본문을 별도 파일로 분리(문서 75행 G-03 미집행) | pilot-a-jangbok-drone-notice | 대상 24행(경고)·36~47행(구버전)·93~107행(신버전)·75행 | UNSUPPORTED | 6 | HOLD |
| R-10 | 브랜드 표기 축: 발신 주체가 "You쌤(You쌤융합교육원)"으로 표기되고 금지 표현 "늘봄"은 문서 어디에도 없다(본문 1~112행 전수 확인) | pilot-a-jangbok-drone-notice | 대상 1~112행 전체, 특히 105행 | SUPPORT | 6 | PASS |
| R-11 | 일관성 축: 학교명 "장복초"(36·93행), 과목명 "항공드론교실"(22·36·93행), 시간 형식 24시간 `HH:MM~HH:MM`(99~101행), 반 이름 A·B·C가 발송 후보 본문 안에서 서로 어긋나지 않는다. 검사 범위는 93~107행 및 문서 제목부 22~24행 | pilot-a-jangbok-drone-notice | 대상 22~24행, 93~107행 | SUPPORT | 6 | PASS |
| R-12 | 대상 수준 축: 발송 후보 본문 93~107행에는 학부모가 모를 전문 용어·약어가 없다("법정공휴일·임시 공휴일"은 일반 용어). 다만 자리표시자 `{{…}}`는 R-08에서 별도 처리 | pilot-a-jangbok-drone-notice | 대상 93~107행 | SUPPORT | 6 | PASS |

### D. reviewer: structure — verdict HOLD

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| T-01 | frontmatter가 `---`로 시작하고 필수 공통 필드(id/title/type/status/version/updated/owner) + AKM §2 확장 필드(semantic_role/scope/authority/freshness)가 모두 존재 | akm-metadata-standard.md §2 | pilot-a-jangbok-drone-notice.md:1-20 | SUPPORT | 2 | PASS |
| T-02 | type=output(7종 중 하나), status=candidate(허용값), authority=working, freshness=current 모두 표준 표의 값과 일치 | akm-metadata-standard.md §3~§6, ontology.md §2 | pilot-a-jangbok-drone-notice.md:4-6,13-14 | SUPPORT | 2 | PASS |
| T-03 | id `pilot-a-jangbok-drone-notice`가 저장소 전체에서 유일 | Grep `^id: pilot-a-jangbok-drone-notice$` → 1건 | outputs\case-drone-notice\2026-08\pilot-a-jangbok-drone-notice.md:1 | SUPPORT | 2 | PASS |
| T-04 | relations.depends_on 대상 `case-drone-notice`가 실제 문서 id로 존재 | Grep `^id: case-drone-notice$` → 1건 | concepts\case-drone-notice.md:2 | SUPPORT | 2 | PASS |
| T-04b | source_refs 3건(jangbok-drone-notice-source-2026-09, afterschool-official-timetable-2026-08-13, drone-notice-source-packet-test-2026-08) 및 evidence_refs 4건 모두 실제 id로 존재 | Grep 각 id → 각 1건 | workboard\*.md:2, ledger\evidence-pilot-a-jangbok*.md:2 | SUPPORT | 2 | PASS |
| T-05 | 관계어는 depends_on 1종만 사용, part_of/has_part 미사용이므로 쌍방 기록 규칙 대상 아님 | ontology.md §3 | pilot-a-jangbok-drone-notice.md:18-19 | SUPPORT | 2 | PASS |
| T-06 | depends_on 사슬(대상→case-drone-notice→harness-engineering/loop-engineering/double-entry-knowledge)을 2단계까지 확인, 대상 id로 되돌아오는 순환 없음 | concepts\case-drone-notice.md:13 | concepts\case-drone-notice.md:2-13 | SUPPORT | 2 | PASS |
| T-07 | 대상 status=candidate(confirmed 아님)이므로 k-doc-system 판단27 "confirmed는 draft에 의존 불가" 규칙이 적용 대상이 아님 | k-doc-system.md 판단27 | pilot-a-jangbok-drone-notice.md:6 | SUPPORT | 2 | PASS |
| T-08 | 본문에 이중대괄호 위키링크가 존재하지 않음(검사 대상 0건) | Grep → 매치 없음 | pilot-a-jangbok-drone-notice.md 전체 | SUPPORT | 2 | PASS |
| T-09 | 제목 문자열 "장복초 항공드론교실" Grep 결과 대상 문서 외 나머지는 source/evidence/case 문서이며 동일 output을 정의하는 별도 SSOT 문서 없음 | Grep "장복초 항공드론교실" → 5건(대상 1 + source 1 + evidence 2 + case 1) | 검색 결과 5파일 목록 | SUPPORT | 2 | PASS |
| T-10 | INDEX.md에 이 문서 고유 파일명(pilot-a-jangbok-drone-notice)에 대한 개별 행이 없음. 상위 case 행(50번)과 outputs 폴더 통칭 행(94번)만 존재 | INDEX.md | Grep "pilot-a-jangbok-drone-notice" in INDEX.md → 매치 없음; INDEX.md:50,94 | UNSUPPORTED | 2 | HOLD |
| T-11 | 대상 type=output이며 doc-writing-principles §4-1 "정의 블록 고정"은 concept 문서 대상으로 한정 — output 문서의 첫 인용구 형식은 이 규칙의 적용 범위 밖 | doc-writing-principles.md:101-113 | pilot-a-jangbok-drone-notice.md:24 | SUPPORT | 2 | PASS |
| T-12 | 연락처 값 자리에 변수명 `{{YOUSSEM_CONTACT_PHONE}}`만 있고 실제 전화번호 값 없음 | pilot-a-jangbok-drone-notice.md:89,105 | pilot-a-jangbok-drone-notice.md:105 | SUPPORT | 2 | PASS |

hold:
  missing_evidence: outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md 파일 자체를 가리키는 INDEX.md 개별 행 부재(50번 case 행, 94번 outputs 폴더 통칭 행만 있음)
  next_single_check: INDEX.md에 `outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md` 파일 경로를 명시한 행을 추가했는지 Grep으로 재확인
  owner_or_authority: You쌤 (INDEX.md 갱신 권한자)
  resume_condition: INDEX.md에 해당 파일 경로 행이 등록되면 T-10을 PASS로 재판정
