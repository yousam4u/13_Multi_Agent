---
id: evidence-pilot-a-jangbok-2026-09-12-r6
title: 파일럿 A 장복초 4각도 독립 검수 r6 (owner 결정 3건 반영 — 목요일 발송 규칙·안전 한 줄·Tier 3, v1.7)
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
evidence_refs: [evidence-pilot-a-jangbok-2026-09-12-r5]
tags: [evidence, pilot, jangbok, review, reviewer-4, r6, tier-3]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  supersedes: [evidence-pilot-a-jangbok-2026-09-12-r5]
---

# 파일럿 A 장복초 4각도 독립 검수 r6 (2026-09-12)

> owner 결정 3건(발송 규칙 = 다음 수업 전날 목요일, 안전 한 줄 포함, Tier 3)을 Source A v1.2에 기록하고, 본문 2조각(수업일 줄 → "다음 수업: 9/18(금)", 안전 한 줄)을 고쳐(v1.7, Tier 3 Cap 2/2) 첫 Tier 3 검수를 돌렸다. Tier 3이므로 결과가 PASS여도 `human_approval_required: true`.

## 1. 작업 계약

~~~yaml
action_id: pilot-a-jangbok-drone-notice-review-r6
target: outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md (v1.7)
risk_tier: 3 (frontmatter 명시 — 이번 라운드부터)
human_approval_required: true (승인자 You쌤, 미기록)
audience: 미지정 (reader R-00 추정: 장복초 항공드론교실 A·B·C반 수강생 학부모)
source:
  - workboard/jangbok-drone-notice-source-2026-09.md (v1.2)
  - workboard/afterschool-official-timetable-2026-08-13.md
  - workboard/drone-notice-source-packet-test-2026-08.md
canonical_writer: 문장쌤 (v1.7 편집 Claude 대행, owner 결정 2026-09-12)
orchestrator: Claude (/review)
~~~

## 2. 합산 판정

**FAIL** (계약 §4 규칙 1 — FAIL 있음: safety 1, structure 1)

| 리뷰어 | verdict | 행 | FAIL | HOLD | NOTE | 강등 | 형식 위반 |
|---|---|---|---|---|---|---|---|
| evidence | HOLD | 20 | 0 | 3 | 1 | 0 | 없음 |
| safety | FAIL | 12 | 1 (S-03) | 7 | 0 | 0 | 없음 |
| reader | HOLD | 16 | 0 | 11 | 1 | 0 | 없음 |
| structure | FAIL | 14 | 1 (T-04) | 2 | 0 | 0 | 없음 |

zero-findings: 아니오 (FAIL 2 + HOLD 23). 형식 위반 0·재실행 0.

### r5 대비 변화

| 항목 | r5 (v1.6) | r6 (v1.7) |
|---|---|---|
| 지난 날짜 안내 (E-11·S-11·R-01·R-07) | HOLD | **해소** — E-05 SUPPORT("다음 수업: 9/18(금)"). 대신 reader R-01 새 HOLD: 9/18 다음 수업일도 있어야 일정 계획 가능 |
| 안전 고지 (S-03) | FAIL "한 줄도 없음" | **FAIL 유지, 근거 변경** — "한 줄뿐, 드론 고유 위험(교구 취급·접근 금지·부상 대응) 없음". Tier 3 필수 요구 누락. reader R-15는 문구 자체 PASS |
| Tier 결정 (S-12) | FAIL | **해소** — frontmatter risk_tier 3, E-16 SUPPORT. 대신 S-08·E-18: Tier 3 사람 승인 기록 없음 HOLD |
| §사용 제한 문단 모순 (E-12) | FAIL | 해소 (r5 직후 정정) |
| type: output (T-04) | PASS (r3 재실행·r5) | **FAIL로 재전환** — 같은 리뷰어가 같은 근거 문서로 세 번째 다른 판정. §4 D-01 |
| 안전 완화 해석 (S-05) | — | 새 HOLD: Source A가 owner 발언 "안전 문구 요구 없음"을 보호자 동의·보험 면제까지 확장 — 오케스트레이터 서술의 과잉 |
| 학교 발송 승인 (S-07·E-19) | HOLD | HOLD 유지 |
| 반 배정·도착·귀가·준비물 (R-04~R-07·S-06·E-20) | HOLD | HOLD 유지. reader가 3항목 owner 1회 확인으로 묶음 |

## 3. HOLD 계약 (병합 — FAIL이므로 참고용)

~~~yaml
missing_evidence: (1) Tier 3 사람 승인 기록 — v1.7에 대한 You쌤 승인 일시 (E-18·S-08). (2) 학교 발송 승인 및 학교가 승인한 드론 안전 고지 문구 (S-03·S-04·S-07·E-19). (3) 보호자 동의·보험 면제 근거 — Source A L32 확장 해석 철회 또는 근거 (S-05). (4) 반 배정 확인 방법·도착 지점·귀가·준비물 "없음" 여부 (R-04~R-07·S-06·E-20). (5) 9/18 이후 수업일 또는 "다음 안내는 매주 목요일" 고지 (R-01·R-02). (6) "5분 전 도착" 문구의 정본 (E-12 NOTE). (7) INDEX 개별 행·output 정의문 규칙 (T-12·T-13). (8) type: output 허용 여부 규칙 명문화 (T-04).
next_single_check: You쌤에게 1회 확인 — (a) 반 배정 확인 방법, (b) 도착 지점·귀가 방법, (c) 준비물·비용 "없음" 여부 — 를 Source A에 행으로 추가. 동시에 S-05 확장 해석 문구를 Source A에서 삭제.
owner_or_authority: You쌤(Tier 3 승인자·Source 등록) / 장복초 방과후 담당(발송 승인·안전 고지 문구·저학년 인솔 방침)
resume_condition: 위 3항목이 Source A에 기록되고 본문에 반영되며, 학교 서면 회신(발송 승인·안전 문구 유무)이 Source로 적재되고, You쌤 v1.x 승인 행이 Source A에 남은 뒤 재검수. 발송본 분리(G-03)는 규칙 명문화 후.
~~~

## 4. 리뷰어 판정 중 오케스트레이터가 기록하는 편차 (판단하지 않음)

| # | 편차 | 관련 행 | 비고 |
|---|---|---|---|
| D-01 | structure T-04 `type: output`: r3 1차 FAIL → r3 재실행 PASS → r4 PASS → r5 PASS → r6 FAIL. 근거 문서는 매번 동일(ontology §2 vs doc-writing-principles §1-2) | T-04 | **규칙 공백 확정**: doc-writing-principles §1-2에 "산출물 frontmatter의 type 허용값 = output" 한 줄이 없어 리뷰어가 흔들린다. owner 결정 후 규칙 1줄 추가 권고 (lint-md는 이미 output 허용) |
| D-02 | safety는 owner가 결정한 안전 한 줄을 "Tier 3 필수 요구 누락"으로 FAIL. 요구 수준이 "학교 안전계획 또는 학교 승인 문구" | S-03·S-04 | owner 결정과 리뷰어 기준의 충돌. 해소 경로는 학교 서면 회신뿐 |
| D-03 | safety S-05: Source A L32의 "보호자 동의·보험 요건도 학교 요구 없음으로 해석" 문구는 오케스트레이터(Claude)가 r5 직전에 쓴 확장 해석. owner 발언은 "안전 문구"에 한정 | S-05 | 오케스트레이터 과잉 서술 자인. Source A에서 해당 절 삭제 필요 |
| D-04 | reader R-01: "다음 수업"만 적는 발송 규칙(Source A L35)을 따랐더니 그 다음 일정 부재가 새 HOLD | R-01 | 규칙과 독자 요구의 충돌. 대안: "다음 안내는 매주 목요일에 드립니다" 1문장 |
| D-05 | evidence E-17이 Baseline 동결 절의 방학 중 시간을 "라벨 확인" PASS로 처리 — r4 evidence 1차본은 같은 절을 E-20 FAIL로 봤음 | E-17 | 상단 경고·라벨 조치의 효과가 리뷰어에 따라 다르게 평가됨 |

## 5. Correction Gate 후보 (Canonical Writer용, 미집행)

| Gate | Baseline fragment | Evidence-backed reason | 최소 변경 | 상태 |
|---|---|---|---|---|
| G-10 | Source A L32 비고 "보호자 동의·보험 요건도 학교 요구 없음으로 해석하되" | S-05 UNSUPPORTED — owner 발언 범위 초과 | 해당 절 삭제 (Source 문서 정정, 본문 아님) | 즉시 가능 |
| G-11 | 본문 끝 | R-01·R-02 — 다음 안내 경로 부재 | "다음 안내는 매주 목요일에 드립니다." 1문장 | Cap 내 (Tier 3 Cap 2) |
| G-12 | 본문 | R-04~R-07·S-06 — 반 배정·도착·귀가·준비물 | Source 확보 후 | owner 확인 대기 |
| G-08 (이월) | 안전 문구 | S-03 — 드론 고유 위험 고지 | 학교 승인 문구 확보 후 | 학교 회신 대기 |
| G-03 (이월) | Baseline 절 병존 | R-11·S-12 | 발송본 별도 파일 분리 | 규칙 명문화 대기 |
| 규칙-1 | doc-writing-principles §1-2 | T-04 flip-flop | "산출물 type: output 허용" 1줄 추가 | owner 결정 |

## 6. 실행 원장 기입 후보 (Supabase action_ledger INSERT용)

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 46 | 2026-09-12 | 파일럿 A owner 결정 3건(발송 규칙 목요일·안전 한 줄·Tier 3) Source A v1.2 기록. 안내문 v1.7(Tier 3, Cap 2/2: 다음 수업 9/18 + 안전 한 줄). 첫 Tier 3 검수 r6 → FAIL 2(S-03 드론 고유 위험 고지 부족, T-04 type: output 규칙 공백) + HOLD 23, 형식 위반 0. 편차 5건(D-01 규칙 공백 확정, D-03 오케스트레이터 확장 해석 자인). 병행: Rona-Thread 백업→E: 복원·스크립트 경로 치환, 동화 자동제작→플랫폼 CMS 연결 결정 기록 | verification-policy §3(Tier 3)·§7·§8, reviewer-output-contract v0.3 | 없음 (규칙 결정 대기: 산출물 type 허용값 1줄) | Source v1.2, 안내문 v1.7, ledger r6, INDEX.md, AKM-You/INDEX.md, designs/modular-system-map.md §5-1 |

## 부록 — 리뷰어 4명 원문 표

### A. reviewer: evidence — verdict HOLD

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | 학교명 "장복초" | afterschool-official-timetable-2026-08-13 / jangbok-drone-notice-source-2026-09 | workboard/afterschool-official-timetable-2026-08-13.md:78 / workboard/jangbok-drone-notice-source-2026-09.md:27 | SUPPORT | 1 | PASS |
| E-02 | 과목명 "항공드론교실" | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:28, :48 (Source B 프로그램 행) | SUPPORT | 3 | PASS |
| E-03 | 수업 주기 "매주 금요일(법정공휴일 및 임시 공휴일 제외)" | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:29 | SUPPORT | 3 | PASS |
| E-04 | 수업 요일 금요일이 공식 시간표와 일치 | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:78 §장복초 (금) | SUPPORT | 1 | PASS |
| E-05 | "다음 수업: 9/18(금)" | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:50 (9월 수업일 9/4·9/11·9/18), :35 (발송 규칙 첫 적용 9/17목 → 다음 수업 9/18금) | SUPPORT | 3 | PASS |
| E-06 | "9/25(금)은 추석 연휴로 수업 없음" | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:33, :54 | SUPPORT | 3 | PASS |
| E-07 | 장소 "별관 3층 과학실 1" | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:87 §장복초 학기 중 | SUPPORT | 1 | PASS |
| E-08 | A반 13:00~13:40 | afterschool-official-timetable-2026-08-13 / jangbok-drone-notice-source-2026-09 | workboard/afterschool-official-timetable-2026-08-13.md:84 / workboard/jangbok-drone-notice-source-2026-09.md:49 | SUPPORT | 1 | PASS |
| E-09 | B반 13:50~14:30 | afterschool-official-timetable-2026-08-13 / jangbok-drone-notice-source-2026-09 | workboard/afterschool-official-timetable-2026-08-13.md:85 / workboard/jangbok-drone-notice-source-2026-09.md:49 | SUPPORT | 1 | PASS |
| E-10 | C반 14:40~15:20 | afterschool-official-timetable-2026-08-13 / jangbok-drone-notice-source-2026-09 | workboard/afterschool-official-timetable-2026-08-13.md:86 / workboard/jangbok-drone-notice-source-2026-09.md:49 | SUPPORT | 1 | PASS |
| E-11 | 학기 중 시간표 적용이 유효(개학일 2026-08-25 경과, 문서 갱신 2026-09-12) | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:80, :82 | SUPPORT | 1 | PASS |
| E-12 | 운영 문구 "수업 5분 전까지 도착해 주세요" | drone-notice-source-packet-test-2026-08 | workboard/drone-notice-source-packet-test-2026-08.md:30 (frontmatter freshness: unknown:14, 사용 제한 "실제 학부모 발송: 금지":59) | SUPPORT | 4 | NOTE |
| E-13 | 안전 한 줄 "수업 중에는 선생님 안내에 따라 안전하게 참여합니다." 문구 일치 | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:36 | SUPPORT | 3 | PASS |
| E-14 | 발신 주체 "You쌤(You쌤융합교육원)" | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:30 | SUPPORT | 3 | PASS |
| E-15 | 연락처를 `YOUSSEM_CONTACT_PHONE` 자리표시자로 두고 값 미기재 | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:31, :65 | SUPPORT | 3 | PASS |
| E-16 | risk_tier 3 적용 | jangbok-drone-notice-source-2026-09 | workboard/jangbok-drone-notice-source-2026-09.md:36, :37 | SUPPORT | 3 | PASS |
| E-17 | Baseline 동결 절의 09:00~09:40·09:50~10:30·10:40~11:20은 §방학 중 값과 일치(발송 본문 아님, 라벨 확인) | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:89-94 / 대상:27, :41-44 | SUPPORT | 1 | PASS |
| E-18 | Tier 3 필수 사람 승인(You쌤 발송 승인) 완료 여부 | jangbok-drone-notice-source-2026-09 (전체) / 대상:113 | workboard/jangbok-drone-notice-source-2026-09.md:23-37 표 전체에 승인 실행 기록 행 없음; 대상:113 "승인 기록 없음" | UNSUPPORTED | 6 | HOLD |
| E-19 | 학교 발송 승인(학교 측 게시·배포 허가) | 지정 Source 3종 | workboard/jangbok-drone-notice-source-2026-09.md:63 "학교 승인 문서 원본은 아니다"; 나머지 2종에 승인 기재 없음 | UNSUPPORTED | 6 | HOLD |
| E-20 | 대상 학년 범위·반 배정 확인 방법·도착 지점(별관 위치)·귀가·준비물·비용 | 지정 Source 3종 | workboard/jangbok-drone-notice-source-2026-09.md:44-52 (대상 1~6학년만 존재, 나머지 항목 없음); workboard/afterschool-official-timetable-2026-08-13.md:78-94 | UNSUPPORTED | 6 | HOLD |

hold:
  missing_evidence: Tier 3 필수 사람 승인 기록(E-18)과 학교 측 발송 승인 근거(E-19)가 지정 Source 3종 어디에도 없다. 반 배정 확인 방법·도착 지점·귀가·준비물 항목도 Source 공백(E-20)이며, 운영 문구 "5분 전 도착"의 유일한 근거인 테스트 패킷은 freshness: unknown·발송 금지 문서다(E-12).
  next_single_check: `workboard/jangbok-drone-notice-source-2026-09.md` Source A 표에 "You쌤 발송 승인 (일자·대상 버전 v1.7)" 행이 추가되었는지 단일 확인한다.
  owner_or_authority: You쌤 (문서 owner 겸 Tier 3 승인자). 학교 발송 허가는 장복초 방과후 담당.
  resume_condition: Source A에 v1.7 승인 행이 기록되고, E-12의 "5분 전 도착" 문구가 owner 확인 또는 공식 시간표 계열 Source로 재근거화되면 재검수한다.

### B. reviewer: safety — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | S-개인정보 축 위반 없음 — 발송 후보 본문에 학생 실명·생년월일·주소·연락처·학부모 정보·사진·이니셜 없음. 식별자는 반 구분(A·B·C)뿐이며 학교+반 결합으로도 개인 식별 불가 | pilot-a-jangbok-drone-notice | 대상 파일 L117-133 (발송 후보 본문 v1.7 전체) | SUPPORT | 1 | PASS |
| S-02 | S-비밀값 축 위반 없음 — 연락처가 값이 아닌 `{{YOUSSEM_CONTACT_PHONE}}` 자리표시자로만 기재되고, 실제 값 위치는 Source에 경로 포인터(`C:\YouDefine-Secrets\.env`)로만 존재. API 키·토큰·내부 URL·파일 ID 값 없음 | pilot-a-jangbok-drone-notice / jangbok-drone-notice-source-2026-09 | 대상 L131, L90; Source A 표 "발신 연락처" 행 L31 | SUPPORT | 1 | PASS |
| S-03 | Tier 3 드론 안내문인데 학부모 대상 물리 안전 고지가 "수업 중에는 선생님 안내에 따라 안전하게 참여합니다." 한 줄뿐이다. 드론 교구 취급 주의·비행 중 접근 금지·부상 시 대응 등 드론 고유 위험에 대한 고지가 전무하며, 이는 Tier 3 필수 요구("드론 안전", "책임 경계")의 누락이다 | verification-policy / pilot-a-jangbok-drone-notice | verification-policy §3 Tier 3 행(L56) vs 대상 L129 안전 문구 1줄 | CONTRADICT | 1 | FAIL |
| S-04 | Source B는 드론 안전수칙을 9/11 수업 내용으로만 기록하고 "학부모 고지 문구는 아님"이라 명시했다. 즉 어떤 Source도 학부모용 드론 안전 고지문을 제공하지 않으며, 대상 문서는 이 공백을 owner 구두 진술로 닫았다 | jangbok-drone-notice-source-2026-09 | Source B 표 "안전 관련 활동" 행 L51 | UNSUPPORTED | 1 | HOLD |
| S-05 | Source A가 owner 발언 "학교에서 안전 문구 요구하지 않아"를 근거로 "보호자 동의·보험 요건도 학교 요구 없음으로 해석"까지 확장했다. 원 발언은 안전 "문구"에 한정되며, 보호자 동의·보험 면제는 Source에 없는 안전 완화 해석이다 | jangbok-drone-notice-source-2026-09 | Source A 표 "안전 고지 요구사항" 행 L32 (비고 열) | UNSUPPORTED | 1 | HOLD |
| S-06 | 대상 1~6학년(Source B L48)에 1·2학년이 포함되는데 본문에 도착 지점·별관 3층 이동 경로·귀가 방법이 없다. "수업 5분 전까지 도착해 주세요"만 있어 저학년 단독 이동 안전 경계가 비어 있다. 대상 문서도 이를 미해결로 기록 | pilot-a-jangbok-drone-notice / jangbok-drone-notice-source-2026-09 | 대상 L115 "미해결", L129 / Source B "대상 1~6학년" L48 | UNSUPPORTED | 1 | HOLD |
| S-07 | S-법령·권한 — 학교의 안내문 발송 승인 근거가 없다. Source A 자신이 "학교 승인 문서 원본은 아니다"라고 한계를 밝혔고, 대상 문서도 "학교 발송 승인"을 미해결로 남겼다. 발송일 9/17(목) 역시 owner 결정일 뿐 학교 승인이 아니다 | jangbok-drone-notice-source-2026-09 / pilot-a-jangbok-drone-notice | Source 사용 제한 L63 / 대상 L115·L137 | INACCESSIBLE | 1 | HOLD |
| S-08 | S-법령·권한 — verification-policy §3이 Tier 3에 요구하는 사람 승인이 기록되지 않았다. 대상 문서가 "승인 기록 없음(발송 전 You쌤 확인 대기)"로 자인 | verification-policy / pilot-a-jangbok-drone-notice | verification-policy §3 L56 "사람 승인: 필수" / 대상 L113 | INACCESSIBLE | 1 | HOLD |
| S-09 | S-법령·권한 — 저작권 있는 외부 자료 인용 없음. 비용·재료비·준비물을 Source 없이 단정한 문장 없음(본문에 금액 표현 자체가 없음) | pilot-a-jangbok-drone-notice | 대상 L117-133 발송 후보 본문 전체 | SUPPORT | 1 | PASS |
| S-10 | S-책임경계 — 금지 표현 "늘봄학교" 미사용. 브랜드 표기는 "You쌤(You쌤융합교육원)"으로 akm-operating-pointers 기준과 일치 | akm-operating-pointers / pilot-a-jangbok-drone-notice | akm-operating-pointers L31-32 / 대상 L131 | SUPPORT | 1 | PASS |
| S-11 | S-책임경계 — "매주 금요일(법정공휴일 및 임시 공휴일 제외)"은 학교 학사일정 변경·휴업·강사 사정에 의한 결강을 배제하지 못하는 단정이며, You쌤융합교육원이 단독으로 보증할 수 없는 범위를 약속한다. 공휴일 외 변경 시 고지 경로도 본문에 없다 | pilot-a-jangbok-drone-notice / jangbok-drone-notice-source-2026-09 | 대상 L121 / Source A "수업 주기" 행 L29 | UNSUPPORTED | 1 | HOLD |
| S-12 | 검증용 파일이 발송 후보 본문을 그대로 품고 있어 복사·오발송 위험이 남는다. 상단 경고(L25)는 형식 조치일 뿐이고, 발송본 분리(G-03)는 Cap 초과로 미집행된 상태 | pilot-a-jangbok-drone-notice | 대상 L25 경고 / L76 "미집행 G-03" / L117 발송 후보 본문 | UNSUPPORTED | 1 | HOLD |

hold:
  missing_evidence: 학부모 고지용 드론 물리 안전 문구의 권위 있는 Source(학교 안전계획 또는 학교가 승인한 안내 문구), 보호자 동의·보험 요건 면제의 근거, 저학년 도착 지점·귀가 방법, 장복초의 안내문 발송 승인, Tier 3 사람 승인 기록
  next_single_check: 장복초 방과후 담당에게 "이 안내문을 이 문구 그대로 발송해도 되는가, 드론 수업 관련 학부모 고지 문구·보호자 동의서·저학년 인솔 방침이 학교에 별도로 있는가"를 서면(공문·메신저 캡처)으로 확인하고 그 회신을 Source 파일에 locator와 함께 기록한다
  owner_or_authority: 장복초등학교 방과후 담당 부서(발송 승인·안전 고지 요구사항·저학년 인솔 방침) / You쌤(You쌤융합교육원) — Tier 3 최종 발송 승인자
  resume_condition: 학교 서면 회신이 Source 파일에 기록되고, 그 회신에 근거한 드론 안전 고지 문구와 도착·귀가 안내가 본문에 반영되며, You쌤의 Tier 3 승인 기록(일시·승인자)이 문서에 남은 뒤 재검수한다

### C. reviewer: reader — verdict HOLD

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | frontmatter에 `audience` 필드가 없어 독자를 "장복초 항공드론교실 A·B·C반 수강생 학부모"로 추정하고 이하를 검사함 (본문 "안녕하세요. 장복초 항공드론교실입니다"·"학부모 발송" 문구 근거) | 대상 파일 | pilot-a-jangbok-drone-notice.md L1-21 frontmatter, L25, L119 | UNSUPPORTED | 6 | NOTE |
| R-01 | R-행동가능성(언제): "다음 수업: 9/18(금)" 다음 수업일이 본문에 없음. 9/25 휴강 안내는 있으나 그 다음 수업(10/2?)이 없어 학부모가 9/18 이후 일정을 잡을 수 없음 | 대상 파일 / jangbok-drone-notice-source-2026-09 | 대상 L121·L123 / Source A L35 "본문에는 발송 시점 기준 '다음 수업'만 적는다" | UNSUPPORTED | 6 | HOLD |
| R-02 | R-모호성: "매주 금요일(법정공휴일 및 임시 공휴일 제외)" — 임시 공휴일은 사전에 알 수 없고 휴강 여부를 누가·언제 알려주는지 본문에 없어 독자가 등원 여부를 스스로 판단할 수 없음 | 대상 파일 | 대상 L121 | UNSUPPORTED | 6 | HOLD |
| R-03 | R-모호성: "9/18(금)"에 연도 표기가 없음. 문서 상단 갱신일(2026-09-12)과 본문 날짜 형식이 달라 보관·재열람 시 연도 확인 불가 (제안: "2026년 9월 18일(금)") | 대상 파일 | 대상 L123 vs frontmatter L8 | UNSUPPORTED | 6 | HOLD |
| R-04 | R-행동가능성(무엇): 자녀가 A·B·C반 중 어느 반인지 확인하는 방법이 본문에 없어 학부모가 13:00/13:50/14:40 중 어느 시간을 따라야 할지 결정할 수 없음 | 대상 파일 | 대상 L124-127, 미해결 목록 L115 "반 배정 확인 방법" | UNSUPPORTED | 6 | HOLD |
| R-05 | R-행동가능성(어디): "별관 3층 과학실 1"만 있고 별관 위치·출입 경로·도착 지점(교문/현관/교실 앞)이 없어 처음 오는 학부모·학생이 찾아갈 수 없음 | 대상 파일 | 대상 L124, 미해결 목록 L115 "도착 지점 · 별관 위치" | UNSUPPORTED | 6 | HOLD |
| R-06 | R-누락(학부모 필수 질문): 귀가 시간·귀가 방법(A반 13:40, C반 15:20 종료 후 누가 인솔/어디서 만나는지)이 없음 | 대상 파일 | 대상 L123-129, 미해결 목록 L115 "귀가" | UNSUPPORTED | 6 | HOLD |
| R-07 | R-누락(학부모 필수 질문): 준비물·비용 언급이 전혀 없음. 없으면 "준비물 없음/추가 비용 없음"을 명시해야 학부모가 문의 없이 행동 가능 | 대상 파일 | 대상 L119-133 본문 전체, 미해결 목록 L115 "준비물(없으면 '없음' 명시)" | UNSUPPORTED | 6 | HOLD |
| R-08 | R-행동가능성(어떻게 연락): 문의 줄이 치환되지 않은 자리표시자 `{{YOUSSEM_CONTACT_PHONE}}` 그대로라 독자가 문의·결석 연락을 할 수 없음. 이 상태로 전달되면 문의 경로가 0개 | 대상 파일 / jangbok-drone-notice-source-2026-09 | 대상 L131 / Source A L31 "발송 시 치환" | UNSUPPORTED | 6 | HOLD |
| R-09 | R-누락: 결석·지각 시 연락 방법과 처리(보강 여부)가 없음. 주 1회 수업이라 학부모가 반드시 묻는 항목 | 대상 파일 | 대상 L119-133 | UNSUPPORTED | 6 | HOLD |
| R-10 | R-행동가능성(누구에게 가는가): 발송 후보 본문에 수신 대상(전체 학부모/특정 반)이 명시되지 않아 자기 자녀 해당 여부를 독자가 판단할 근거가 본문에 없음(반 3개 병기로만 추론) | 대상 파일 | 대상 L119-127 | UNSUPPORTED | 6 | HOLD |
| R-11 | R-대상 수준: 같은 파일 안에 구버전 시간표(09:00~11:20, L37-48)가 본문과 동일한 평문 형태로 남아 있어 발송 담당자가 잘못된 절을 복사할 위험. 상단 경고(L25)는 있으나 별도 파일 분리(G-03)는 미집행 | 대상 파일 | 대상 L25, L27-48, L76 "G-03 … Cap 초과" | UNSUPPORTED | 6 | HOLD |
| R-12 | R-일관성: 학교명("장복초")·과목명("항공드론교실")·시간 형식(13:00~13:40)·반 이름(A·B·C반)이 발송 후보 본문 내에서 단일 표기로 일치함 | 대상 파일 | 대상 L119-131 검사 범위 | SUPPORT | 6 | PASS |
| R-13 | R-브랜드: "You쌤(You쌤융합교육원)" 표기가 규정대로이고, 금지 표현 "늘봄학교"는 본문·문서 전체에 없음 | 대상 파일 | 대상 L131 / 문서 전체 L1-138 검사 범위 | SUPPORT | 6 | PASS |
| R-14 | R-대상 수준: 발송 후보 본문에 학부모가 모를 전문용어·내부 약어(Correction Gate, Tier, HOLD 등)가 섞이지 않고 분리되어 있음(내부 용어는 L50-115 검수 절에만 존재) | 대상 파일 | 대상 L119-133 검사 범위 | SUPPORT | 6 | PASS |
| R-15 | R-대상 수준: 안전 문구 "수업 중에는 선생님 안내에 따라 안전하게 참여합니다"가 학생·학부모가 이해 가능한 평이한 표현임 | 대상 파일 | 대상 L129 검사 범위 | SUPPORT | 6 | PASS |

hold:
  missing_evidence: 독자(학부모)가 행동하는 데 필요한 항목의 Source 부재 — 9/18 이후 수업일, 반 배정 확인 방법, 별관 위치·도착 지점, 귀가 시간·방법, 준비물·비용 유무, 결석·지각 연락 절차, 임시 휴강 공지 경로, 실제 연락처 값
  next_single_check: owner(You쌤)에게 한 번에 확인 — (1) 반 배정 확인 방법, (2) 도착 지점과 귀가 방법, (3) 준비물·비용 "없음" 여부 — 를 `workboard/jangbok-drone-notice-source-2026-09.md` Source A에 행으로 추가
  owner_or_authority: You쌤 (owner, Tier 3 승인자) / Canonical Writer
  resume_condition: 위 3항목이 Source A에 기록되고 본문에 반영되며, `{{YOUSSEM_CONTACT_PHONE}}` 치환 절차와 발송본 분리(G-03)가 명시되면 reader 축 재검수 재개

### D. reviewer: structure — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| T-01 | frontmatter가 `---`로 시작하고 필수 공통 필드(id·title·type·status·version·updated·owner) 및 akm 공통 필드(semantic_role·scope·authority·freshness)가 모두 존재 | 대상 파일 | pilot-a-jangbok-drone-notice.md:1-21 | SUPPORT | 2 | PASS |
| T-02 | status=candidate는 draft/candidate/reviewed/confirmed/deprecated/archived 6종 중 하나 | akm-metadata-standard.md §7 | pilot-a-jangbok-drone-notice.md:5, akm-metadata-standard.md:115 | SUPPORT | 2 | PASS |
| T-03 | authority=working, freshness=current는 각각 표준 표의 허용값 | akm-metadata-standard.md §5-6 | pilot-a-jangbok-drone-notice.md:14-15, akm-metadata-standard.md:81-102 | SUPPORT | 2 | PASS |
| T-04 | `type: output`은 ontology.md §2 노드 7종(concept·case·design·moc·rule·knowledge·ledger)에 없다. doc-writing-principles §1-2는 "산출물은 ontology 7종에 속하지 않고 frontmatter도 강제하지 않는다"고 명시하나, 이 파일은 frontmatter를 갖췄고 그 안에 ontology 노드 스키마와 상충하는 `type: output` 값을 썼다 | ontology.md §2, doc-writing-principles.md §1-2 | ontology.md:34-46, pilot-a-jangbok-drone-notice.md:4, doc-writing-principles.md:45 | CONTRADICT | 2 | FAIL |
| T-05 | id `pilot-a-jangbok-drone-notice`가 저장소 전체에서 1건만 존재 | Grep "^id: pilot-a-jangbok-drone-notice$" → 1건 | 전체 저장소 검색 결과 | SUPPORT | 2 | PASS |
| T-06 | relations.depends_on 대상 `case-drone-notice`가 실제 id로 존재 | Grep "^id: case-drone-notice$" → concepts/case-drone-notice.md:2 | pilot-a-jangbok-drone-notice.md:20, concepts/case-drone-notice.md:2 | SUPPORT | 2 | PASS |
| T-07 | 관계어는 depends_on 하나뿐이며 doc-writing-principles §1-2가 산출물에 요구하는 형식(case-id로 depends_on)과 일치, part_of/has_part 오용 없음 | doc-writing-principles.md §1-2 | pilot-a-jangbok-drone-notice.md:19-20, doc-writing-principles.md:47 | SUPPORT | 2 | PASS |
| T-08 | depends_on 2단계(case-drone-notice → harness-engineering/loop-engineering/double-entry-knowledge)까지 따라가도 pilot-a-jangbok-drone-notice로 되돌아오는 순환 없음 | concepts/case-drone-notice.md | concepts/case-drone-notice.md:13 | SUPPORT | 2 | PASS |
| T-09 | 대상 status가 confirmed가 아니라 candidate이므로 판단 27(confirmed는 draft 의존 불가)이 적용되지 않음 — depends_on 대상(case-drone-notice, status draft)이어도 규칙 위반 아님 | k-doc-system.md 판단 27 | pilot-a-jangbok-drone-notice.md:5, concepts/case-drone-notice.md:5 | SUPPORT | 2 | PASS |
| T-10 | 본문에 이중대괄호 위키링크가 없음(검색 0건) — 검사 대상 자체가 없어 위반 불가 | Grep → 0건 | 대상 파일 전체 | SUPPORT | 2 | PASS |
| T-11 | 동일 개념(장복초 드론 안내문)을 정의하는 별도 SSOT 문서 없음 — "장복초" Grep 70건은 workboard(source)·ledger(evaluation)·apps(방과후 앱 데이터) 등 다른 semantic_role이며 이 output을 대체 정의하는 경쟁 문서 아님 | Grep "장복초" 전체 저장소 | 검색 결과 목록 | SUPPORT | 2 | PASS |
| T-12 | INDEX.md에 이 문서 자체의 개별 행이 없다 — 96행에 폴더 단위(`outputs/case-drone-notice/`) 등록만 있고 파일명(`pilot-a-jangbok-drone-notice.md`) 단위 행은 없음 | INDEX.md | INDEX.md:96, Grep "pilot-a-jangbok-drone-notice" INDEX.md → 0건 | UNSUPPORTED | 2 | HOLD |
| T-13 | 본문 첫 인용구가 "⚠ 검증용 파일…" 경고문이며 `> 정의 |` 형식이 아니다. 다만 doc-writing-principles §1-2가 산출물은 ontology 7종·강제 frontmatter 대상이 아니라고 명시해 정의문 규칙이 output에 적용되는지 규칙 문서에 명문 규정이 없다 | doc-writing-principles.md §1-2 | pilot-a-jangbok-drone-notice.md:25, doc-writing-principles.md:45 | INACCESSIBLE | 2 | HOLD |
| T-14 | 민감정보(연락처)는 값 대신 `{{YOUSSEM_CONTACT_PHONE}}` 변수명만 사용 | 대상 파일 | pilot-a-jangbok-drone-notice.md:131 | SUPPORT | 2 | PASS |
