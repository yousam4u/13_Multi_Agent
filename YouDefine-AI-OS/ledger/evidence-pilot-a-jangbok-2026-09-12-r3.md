---
id: evidence-pilot-a-jangbok-2026-09-12-r3
title: 파일럿 A 장복초 4각도 독립 검수 r3 (공식 시간표 Source 교체 후)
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
source_refs: [afterschool-official-timetable-2026-08-13, drone-notice-source-packet-test-2026-08]
evidence_refs: [evidence-pilot-a-jangbok-2026-09-12-r2]
tags: [evidence, pilot, jangbok, review, reviewer-4, r3]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  supersedes: [evidence-pilot-a-jangbok-2026-09-12-r2]
---

# 파일럿 A 장복초 4각도 독립 검수 r3 (2026-09-12)

> r2 HOLD 계약의 resume_condition 집행: Source를 테스트 패킷에서 공식 시간표(`workboard/afterschool-official-timetable-2026-08-13.md`, authority confirmed·freshness current)로 교체하고 next_single_check(단일 대조)를 산출물 v1.3 §Verified r3에 기록한 뒤 재검수했다.

## 1. 작업 계약

~~~yaml
action_id: pilot-a-jangbok-drone-notice-review-r3
target: outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md (v1.3)
risk_tier: 2 (frontmatter에 없음 — 본문 Baseline yaml risk_tier: 2 사용, 가정 표시)
audience: 미지정 (reader가 R-00에서 추정: 파일 독자=검증·운영 담당자, 본문 독자=장복초 학부모)
source:
  - workboard/afterschool-official-timetable-2026-08-13.md   # 공식 시간표 §장복초(금), authority confirmed
  - workboard/drone-notice-source-packet-test-2026-08.md      # 운영 문구("5분 전 도착") 출처로만 유지
canonical_writer: 문장쌤 (r3 Source 교체·요일 1건 추가는 Claude 대행)
orchestrator: Claude (/review)
~~~

## 2. 합산 판정

**FAIL** (계약 §4 규칙 1 — FAIL 있음)

| 리뷰어 | verdict | 행 | FAIL | HOLD | NOTE | 강등 | 형식 위반 |
|---|---|---|---|---|---|---|---|
| evidence | FAIL | 13 | 1 (E-09) | 5 | 0 | 0 | 없음 |
| safety | HOLD | 12 | 0 | 4 | 0 | 0 | risk_tier 줄에 근거 서술 (경미) |
| reader | FAIL | 13 | 1 (R-01) | 10 | 1 | 0 | 없음 |
| structure | HOLD | 14 | 0 | 2 | 0 | 0 | 1차 출력에 표 앞 진행문·표 뒤 "Relevant files" 목록 → 계약 §3 위반으로 1회 재실행. 재실행본 채택 |

zero-findings: 아니오 (FAIL 2 + HOLD 21).

### r2 대비 변화

| 항목 | r2 (v1.1, 테스트 패킷) | r3 (v1.3, 공식 시간표) |
|---|---|---|
| 전체 verdict | HOLD | **FAIL** |
| "방학 중" 무근거 (E-06·S-05·R-01) | HOLD | 해소 — 공식 시간표 §방학 중 절과 일치(E-04~E-07 PASS). **대신 새 FAIL**: 문서 갱신일(09-12)이 개학일(08-25) 이후라 "방학 중" 시간표가 현재 유효하지 않음 (E-09 CONTRADICT, S-07 HOLD, R-02 HOLD) |
| 시간·장소 Source 등급 | reviewed·unknown | confirmed·current (S-06 PASS, E-08 교차오염 없음 PASS) |
| 요일 | 없음 | "매주 금요일" 추가 — 요일 "금"은 SUPPORT(E-02), "매주"는 Source에 주기 기재 없어 UNSUPPORTED(E-03 HOLD) |
| 본문 2벌 동거 (Baseline + Verified) | R-06 HOLD | **R-01 FAIL로 승격** — 두 본문 내용이 달라져(요일 유무) 운영자가 위쪽을 복사하면 요일 빠진 안내문이 나감 |
| 과목명 항공드론교실 | 테스트 패킷 SUPPORT | 공식 시간표에 과목명 없음 → E-11 HOLD |
| "5분 전 도착" 문구 | 테스트 패킷 SUPPORT | 패킷이 candidate·freshness unknown이라 정본 아님 → E-12 HOLD |
| 연락처·발신 주체·회차·안전 고지 | HOLD | HOLD 유지 (E-10·E-13, S-03·S-05·S-08, R-03~R-06, R-12) |
| type: output | — | structure 1차 출력은 ontology 7종 밖이라 FAIL, 재실행본은 doc-writing-principles §1-2 근거로 PASS (T-03). 아래 §4 편차 기록 |

## 3. HOLD 계약 (병합 — FAIL이므로 참고용)

~~~yaml
missing_evidence: (1) 본문 적용 기간 — 방학 중/학기 중 절 선택과 시작·종료일 (E-09 FAIL·E-10·S-07·R-02). (2) "매주" 주기·회차·수업 날짜 목록 (E-03·R-03). (3) 과목명 "항공드론교실"의 공식 Source (E-11). (4) "수업 5분 전 도착" 운영 문구의 정본 (E-12). (5) 발신 주체·담당 연락처·학교 승인 경로 (E-13·S-08·R-05·R-12). (6) 안전 고지 문구·보호자 동의·보험·연령 요건 (S-03·S-05·R-06). (7) 반 배정 확인 방법 (R-04). (8) 도착 지점·별관 위치 안내 (R-07·R-08). (9) outputs 산출물의 INDEX file-level 등록 의무 여부·정의 인용구 요구 여부 (T-12·T-13).
next_single_check: 장복초 방과후 담당자에게 1회 질의 — "2026-2학기 항공드론교실 안내문에 쓸 공식 과목명, 적용 기간(첫 수업일·회차), 안전 고지 문구·동의/보험 요건, 발신 명의·연락처"를 학교 양식으로 받아 workboard/에 Source로 등록.
owner_or_authority: 장복초등학교 방과후학교 담당(승인) / You쌤(질의·Source 등록·발송 책임) / 문장쌤(Canonical Writer)
resume_condition: (a) 위 Source 확보 후 본문이 학기 중 절(A 13:00·B 13:50·C 14:40)로 전환되거나 적용 기간이 명시되고, (b) Baseline 본문과 발송 본문이 분리(G-03)되어 운영자가 잘못된 벌을 복사할 수 없게 된 뒤 재검수. 안전 고지가 본문에 들어가는 시점부터 Tier 3(사람 승인 필수)로 승격.
~~~

## 4. 리뷰어 판정 중 오케스트레이터가 기록하는 편차 (판단하지 않음)

| # | 편차 | 관련 행 | 비고 |
|---|---|---|---|
| D-01 | structure 1차 출력은 `type: output`을 ontology 7종 밖이라 FAIL(T-03), `source_refs` 문자열 배열을 akm §8 객체 스키마 위반 FAIL(T-14)로 냈다. 재실행본은 T-03을 doc-writing-principles §1-2 근거로 PASS로 바꾸고 T-14를 제거했다 | T-03, T-14 | 같은 리뷰어가 같은 대상에 다른 판정 → 규칙 명문화 필요 후보: (a) 산출물 type 허용값, (b) source_refs 축약형(id 배열) 허용 여부. lint-md는 둘 다 허용 중 |
| D-02 | reader는 Baseline 본문(L34-45)과 Verified r3 본문(L65-76) 동거를 FAIL(R-01)로 올렸다. r2에서는 같은 구조가 HOLD(R-06)였고 G-03 Gate 후보로 남아 있었다 | R-01 | r3에서 두 본문 내용이 달라져(요일) 위험이 실체화됨. G-03 집행 근거 강화 |
| D-03 | evidence는 "매주"를 UNSUPPORTED HOLD(E-03)로 냈다. 오케스트레이터(Claude)가 r3 대행 편집에서 Source의 "(금)"을 "매주 금요일"로 확장한 것이 원인 | E-03 | Canonical Writer 대행의 과잉 해석. 원문 충실 원칙 위반 사례로 기록 |
| D-04 | safety S-11은 Source 공식 시간표의 호암초 장소명에 금지 표현 "늘봄"이 포함됨을 발견(대상에는 미유입) | S-11 | 호암초 안내문 생성 시 전사 위험. Source 문서 자체의 브랜드 규칙 예외 처리 필요 후보 |

## 5. Correction Gate 후보 (Canonical Writer용)

| Gate | Baseline fragment | Evidence-backed reason | 최소 변경 | 상태 |
|---|---|---|---|---|
| G-05 | L67 "방학 중 매주 금요일" | E-03 UNSUPPORTED — Source에 "매주" 없음 | "매주" 삭제 | G-06과 동일 조각이라 G-06 교체 시 함께 해소 (별도 Correction으로 세지 않음) |
| G-06 | L67 "방학 중" 시간표 절 | E-09 CONTRADICT — 09-12 시점 학기 중 유효 | Source §학기 중 절로 교체 (13:00·13:50·14:40, 요일 "금요일") | **집행 (v1.3→v1.4, Cap 1/1)** — owner 결정 2026-09-12 "수정해줘", Canonical Writer 대행 Claude. Readback 5항목 통과 (산출물 §G-06 표) |
| G-03 (r2 이월) | Baseline 본문과 Verified 본문 동거 | R-01 FAIL | 발송본을 별도 파일로 분리 | Cap 초과로 미집행. 대신 형식 조치: 문서 상단 발송 금지 경고 + Baseline 절 "구버전·발송 금지" 라벨 (R-01·R-09 위험 완화, 내용 수정 아님) |

### 5-1. G-06 집행 후 잔여 (재검수 r4 대상)

FAIL 2건 중 E-09는 G-06으로 해소 후보, R-01은 라벨 조치로 완화(분리는 미집행). HOLD 21건 중 E-03만 해소 후보. 나머지 HOLD(과목명·연락처·회차·안전 고지·반 배정·도착 지점·INDEX 등록 규칙)는 Source 또는 owner 결정 대기.

## 6. 실행 원장 기입 후보 (Supabase action_ledger INSERT용)

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 40 | 2026-09-12 | 파일럿 A r2 HOLD resume_condition 집행: source_refs를 테스트 패킷→공식 시간표(confirmed)로 교체, next_single_check 단일 대조 11항목 기록(시간·장소 6건 일치, Source 공백 4건), 요일 1건 추가(v1.2→v1.3). 리뷰어 4명 r3 재검수 → FAIL 2(E-09 방학 시간표 시효 만료, R-01 본문 2벌 불일치) + HOLD 21. structure 1차 형식 위반으로 1회 재실행. 편차 4건 기록(D-01 type/source_refs 규칙 공백, D-03 대행 편집 과잉 해석 "매주") | verification-policy §7·§9, reviewer-output-contract v0.3, doc-writing-principles §1-2 | 없음 (규칙 문서 미수정. 규칙 공백 후보 2건: 산출물 type 허용값·source_refs 축약형) | outputs/.../pilot-a-jangbok-drone-notice.md v1.3, ledger/evidence-pilot-a-jangbok-2026-09-12-r3.md |

## 부록 — 리뷰어 4명 원문 표

### A. reviewer: evidence — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | 학교명이 장복초다 (line 65) | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:78` (`## 장복초 (금)`) | SUPPORT | 1 | PASS |
| E-02 | 수업 요일이 금요일이다 (line 67) | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:78` 절 제목 `(금)` | SUPPORT | 1 | PASS |
| E-03 | 주기가 "매주"다 (line 67 "매주 금요일") | afterschool-official-timetable-2026-08-13 | 전 파일 검색: 요일 표기는 절 제목 `(금)`뿐, 주기·회차 기재 없음 (`:78`, `:102-107`) | UNSUPPORTED | 1 | HOLD |
| E-04 | 장소가 별관 3층 과학실 1이다 (line 69) | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:94` (장복초 §방학 중) | SUPPORT | 1 | PASS |
| E-05 | A반 09:00~09:40 (line 70) | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:91` | SUPPORT | 1 | PASS |
| E-06 | B반 09:50~10:30 (line 71) | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:92` | SUPPORT | 1 | PASS |
| E-07 | C반 10:40~11:20 (line 72) | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:93` | SUPPORT | 1 | PASS |
| E-08 | 교차오염 검사: 장소·반별 시간이 타 학교 절에서 복사되지 않았다 | afterschool-official-timetable-2026-08-13 | 장복초 §방학 중 `:89-94`에 직접 존재. 대조: 호암초 `:40-44`, 예곡초 `:56-60`, 가야초 `:72-76`. 09:00~09:40·09:50~10:30은 4개교 공통 슬롯이나 장복초 행이 독립 존재하며, `별관 3층 과학실 1`·C반은 장복초 절에만 있음 | SUPPORT | 1 | PASS |
| E-09 | 본문(line 67-72)의 09:00~11:20 시간표가 문서 갱신일 2026-09-12 시점에 유효한 시간표다 (frontmatter `freshness: current`, line 8·14) | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:80` 개학일 2026-08-25, `:106` "방학 종료 경계는 각 학교 개학일 전날까지", `:82-86` 학기 중 A 13:00·B 13:50·C 14:40 | CONTRADICT | 1 | FAIL |
| E-10 | 본문이 적용 기간(방학 구간의 시작·종료일)을 명시한다 | afterschool-official-timetable-2026-08-13 | `workboard/afterschool-official-timetable-2026-08-13.md:107` "방학 시작일은 이 Source에 포함되지 않았다" — 본문 line 65-76에도 날짜 없음 | UNSUPPORTED | 1 | HOLD |
| E-11 | 과목명이 항공드론교실이다 (line 65) | afterschool-official-timetable-2026-08-13 / drone-notice-source-packet-test-2026-08 | 공식 시간표 전 파일에 과목명 필드 없음(`:22-101`). 패킷 `workboard/drone-notice-source-packet-test-2026-08.md:29`·`:39`에 있으나 같은 파일 `:14 freshness: unknown`, `:23` "테스트 Source로 재구성", `:59` 실제 발송 금지 | UNSUPPORTED | 1 | HOLD |
| E-12 | "수업 5분 전까지 도착" 운영 지시 (line 74) | drone-notice-source-packet-test-2026-08 | `workboard/drone-notice-source-packet-test-2026-08.md:30`. 단 `:14 freshness: unknown`, `:6 status: candidate`, `:57-59` authority reviewed·발송 금지 → 승인된 정본 아님. 공식 시간표에는 해당 문구 없음 | UNSUPPORTED | 1 | HOLD |
| E-13 | 발신 주체·담당 연락처 (본문 미기재, line 65-76) | afterschool-official-timetable-2026-08-13 | 전 파일에 담당자·연락처 항목 없음 (`:20` 출처 주석, `:102-107` 적용 기록) | UNSUPPORTED | 1 | HOLD |

### B. reviewer: safety — verdict HOLD

risk_tier 줄 원문: "표시 2 (본문 L31 Baseline yaml `risk_tier: 2`), 실질 2로 심사 — 근거: `rules/verification-policy.md` L177 §15가 '드론 안내문'을 Tier 2로 명시하고, 대상 본문에 기체 취급·비행·이동 지시가 없다. 다만 §3(L56)의 '드론 안전' 요소(안전 고지·보호자 동의)가 이 문서에 추가되는 순간 실질 3으로 전이하며, 그 경우 아래 S-03·S-05는 HOLD가 아니라 FAIL이 된다."

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | 학생 실명·이니셜·연락처·학부모 정보·생년월일·주소·사진이 없다. 반 구분은 A/B/C 집단 단위이며 개인 식별로 연결되지 않는다 | 대상 파일 | `outputs/case-drone-notice/2026-08/pilot-a-jangbok-drone-notice.md` L1–81 전체 | SUPPORT | 1 | PASS |
| S-02 | API 키·토큰·비밀번호·내부 URL·Drive 파일 ID 값이 문서에 복사되지 않았다. Baseline yaml은 `artifact_id`·`version`·`canonical_writer`·`frozen_at`만 적고 `drive_file_id`·`content_hash`를 생략했다 | 대상 파일 / `rules/doc-writing-principles.md` §6-1 | 대상 L26–32; `rules/doc-writing-principles.md` L172–178 | SUPPORT | 1 | PASS |
| S-03 | 드론 교구를 다루는 수업 안내문에 안전수칙이 전무하다. 기체 취급·보호장비·활동 중 주의사항·사고 시 연락 체계가 없고, 유일한 안전 관련 문구 "안전하게 참여할 수 있도록 부탁드립니다"는 구체 수칙이 아니라 안전 책임을 보호자·학생에게 전가하는 표현이다. 대상 스스로 "안전 고지 요구사항 / 없음 / Source 공백"으로 공백을 인정한다 | 대상 파일; `workboard/drone-notice-source-packet-test-2026-08.md`(운영 문구 출처) | 대상 L43, L63, L74; source packet L30 | UNSUPPORTED | 1 | HOLD |
| S-04 | Source에 없는 안전 완화 표현("괜찮다", "위험 없음", "안전합니다" 등 단정)은 사용되지 않았다 | 대상 파일 | 대상 L34–46(baseline 본문), L65–76(r3 본문) | SUPPORT | 1 | PASS |
| S-05 | 드론 수업 참여에 대한 보호자 동의, 상해보험 가입 여부, 연령·학년 제한이 대상에도 두 Source 어디에도 없어 충족 여부를 확인할 수 없다 | `workboard/afterschool-official-timetable-2026-08-13.md`; `workboard/drone-notice-source-packet-test-2026-08.md` | 시간표 L78–94(장복초 전체 — 동의·보험·연령 항목 부재); source packet L25–42 | INACCESSIBLE | 1 | HOLD |
| S-06 | 장소·반별 시간이 confirmed 권위 Source와 일치하며, Source에 없는 준비물·비용·장소를 단정하지 않았다 | `workboard/afterschool-official-timetable-2026-08-13.md` | 시간표 L89–94(장복초 방학 중 A 09:00~09:40 / B 09:50~10:30 / C 10:40~11:20, 별관 3층 과학실 1) ↔ 대상 L69–72 | SUPPORT | 1 | PASS |
| S-07 | 본문 L67은 "방학 중" 시간표를 단정하나, 대상 L55 스스로 개학일 2026-08-25 이후에는 "학기 중"(A 13:00·B 13:50·C 14:40)이 유효하다고 적었다. 문서 updated는 2026-09-12로 이미 개학 이후이며, 본문에 적용 기간·발송 시점이 명시되지 않았다. 잘못된 시각이 전달되면 학생이 무인솔 상태로 빈 교실에 대기하는 물리적 위험이 발생한다 | `workboard/afterschool-official-timetable-2026-08-13.md`; 대상 파일 | 시간표 L80–94; 대상 L8(updated), L55, L67 | UNSUPPORTED | 1 | HOLD |
| S-08 | 발신 주체·담당 연락처가 없고(대상 L61 "담당 연락처·발신 주체 / 없음"), 장복초 학교장 또는 방과후 담당의 안내문 승인 여부를 확인할 근거가 없다. 학교 승인 없이 학교명("장복초 항공드론교실") 명의로 서술된 상태다 | 대상 파일; `workboard/afterschool-official-timetable-2026-08-13.md` | 대상 L61, L65; 시간표 L1–107(승인·발신 권한 기재 없음) | INACCESSIBLE | 1 | HOLD |
| S-09 | 저작권 있는 외부 자료의 인용·전재가 없다. 계약·정산·비용에 관한 단정도 없다 | 대상 파일 | 대상 L34–76 전체 본문 | SUPPORT | 1 | PASS |
| S-10 | 금지 표현 "늘봄학교" 및 "늘봄"이 대상 파일에 없다 | 대상 파일; `AKM-You/knowledge/akm-operating-pointers.md` | 대상 L1–81 전수; 포인터 문서 L31–32 | SUPPORT | 1 | PASS |
| S-11 | 다만 Source 공식 시간표의 호암초 장소명 "교육동 1층 늘봄 1"은 금지 표현을 포함한다. 대상(장복초)에는 미유입이나, 동일 파이프라인으로 호암초 안내문을 생성할 때 장소명을 그대로 전사하면 브랜드 규칙 위반이 된다 | `workboard/afterschool-official-timetable-2026-08-13.md`; `AKM-You/knowledge/akm-operating-pointers.md` | 시간표 L38, L44; 포인터 문서 L31 | SUPPORT | 1 | PASS |
| S-12 | You쌤융합교육원이 책임질 수 없는 약속(성과 보장, 안전 보장, 일정 확약)을 하지 않는다. 대상 L80이 "실제 학부모 발송에 사용할 수 없다"로 사용 경계를 스스로 닫았다 | 대상 파일 | 대상 L78–80 | SUPPORT | 1 | PASS |

hold:
  missing_evidence: 장복초 항공드론교실의 (a) 학부모 안내문에 반드시 포함해야 할 안전 고지 문구, (b) 보호자 동의서·상해보험·연령 제한 요건, (c) 안내문 발신 주체와 학교 승인 경로, (d) 이 안내문이 적용되는 기간(방학 중 절 종료일 = 2026-08-24) 및 발송 시점. 네 항목 모두 confirmed Source에 없다.
  next_single_check: 장복초 방과후 담당자에게 "항공드론교실 학부모 안내문에 넣어야 하는 안전 고지 문구와 보호자 동의·보험 요건이 학교 양식으로 정해져 있는가"를 1회 질의하고, 회신 문구를 `workboard/`에 Source로 기록한다.
  owner_or_authority: 장복초등학교 방과후학교 담당 교사(승인 주체) / You쌤(질의·기록 책임)
  resume_condition: 위 안전 고지 문구와 동의·보험 요건이 authority 이상 Source로 확보되고, 본문에 적용 기간(방학 중 / 학기 중)과 발신 주체가 명시되면 재심사한다. 안전 고지가 본문에 편입되는 시점부터 이 문서는 `verification-policy` §3 기준 Tier 3으로 승격하여 사람 승인 필수로 처리한다.

### C. reviewer: reader — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | frontmatter에 `audience` 필드가 없다. 이 문서는 독자가 둘로 추정된다: (a) 파일 자체의 독자 = 검증·운영 담당자(L24-32 Baseline yaml, L47-63 검증표, L78-80 사용 제한), (b) 인용된 안내문 본문의 독자 = 장복초 재학생 학부모(L34-45, L65-76). 이하 R-01~R-11은 (b) 학부모 기준으로 본문을, (a) 운영자 기준으로 파일 구조를 검사한다 | pilot-a-jangbok-drone-notice.md | L1-20 frontmatter 전체(audience 필드 부재) | UNSUPPORTED | 6 | NOTE |
| R-01 | 같은 안내문 본문이 두 벌 실려 있고 어느 쪽이 발송본인지 표시가 없다. L34-45는 "방학 중 수업 장소와…", L65-76은 "방학 중 **매주 금요일** 수업 장소와…"로 내용이 다르다. L34-45에는 "Baseline 원문(구버전)"이라는 라벨이 없어 위쪽을 먼저 읽은 운영자가 그대로 복사하면 요일이 빠진 안내문이 나간다. 독자 행동을 틀리게 만드는 지점 | pilot-a-jangbok-drone-notice.md | L34-45 vs L65-76 (동일 위치 문장 비교, L36 "방학 중 수업" / L67 "방학 중 매주 금요일 수업") | CONTRADICT | 6 | FAIL |
| R-02 | R-행동가능성 "언제": "방학 중"의 적용 기간이 본문에 없다. 학부모는 09:00 시간표를 며칠부터 며칠까지 따라야 하는지 알 수 없다. Source 공식 시간표에도 방학 시작일이 없고(afterschool-official-timetable-2026-08-13.md L107 "방학 시작일은 이 Source에 포함되지 않았다"), 개학일 2026-08-25(同 L80)만 있다. 문서 자신도 L55에서 절 선택이 필요하다고 적었으나 본문에는 반영되지 않았다 | afterschool-official-timetable-2026-08-13.md / pilot-a-jangbok-drone-notice.md | timetable L80, L107 / notice L67 "방학 중", L55 | UNSUPPORTED | 6 | HOLD |
| R-03 | R-행동가능성 "언제": 첫 수업 날짜·총 회차·마지막 수업 날짜가 없다. "매주 금요일"(L67)만으로는 학부모가 달력에 표시할 수 없다. 문서 자신이 L62에서 "회차·수업 날짜 목록 — 없음 → Source 공백"으로 인정 | pilot-a-jangbok-drone-notice.md | L62, L67 | UNSUPPORTED | 6 | HOLD |
| R-04 | R-행동가능성 "누가": 우리 아이가 A·B·C 중 어느 반인지 알 방법이 없다. 반 배정 기준·확인 방법·명단 안내가 본문 어디에도 없다. 학부모는 L70-72 세 시간대 중 무엇을 따를지 결정할 수 없다 | pilot-a-jangbok-drone-notice.md | L70-72 (A·B·C반 시간 목록), L65-76 본문 전체에 반 배정 안내 없음 | UNSUPPORTED | 6 | HOLD |
| R-05 | R-누락: 학부모 필수 질문 중 연락처·문의처·발신 주체(담당 교사/기관명)가 없다. 위 R-02~R-04를 학부모가 스스로 해소할 경로가 없다. 문서 자신이 L61에서 "담당 연락처·발신 주체 — 없음"으로 인정 | pilot-a-jangbok-drone-notice.md | L61, L65-76 | UNSUPPORTED | 6 | HOLD |
| R-06 | R-누락: 준비물·복장·비용·안전 고지가 없다. 드론 수업은 학부모가 준비물과 안전 수칙을 묻는 항목이다. 문서 자신이 L63에서 "안전 고지 요구사항 — 없음"으로 인정. 준비물·비용은 검증표에도 항목이 없다 | pilot-a-jangbok-drone-notice.md | L63, L65-76 (준비물·비용 문구 부재) | UNSUPPORTED | 6 | HOLD |
| R-07 | R-모호성: "수업 5분 전까지 도착"(L74)의 도착 지점이 명시되지 않았다. 별관 3층 과학실 1 앞인지, 학교 정문인지, 별관 입구인지 두 가지 이상으로 읽힌다. 저학년 학부모는 아이를 어디까지 데려다줄지 판단할 수 없다. (제안: "수업 시작 5분 전까지 별관 3층 과학실 1 앞으로") | pilot-a-jangbok-drone-notice.md | L74, L69(장소 표기) | UNSUPPORTED | 6 | HOLD |
| R-08 | R-행동가능성 "어디서": 별관 위치 안내가 없다. "별관 3층 과학실 1"(L69)은 본관과 별관을 구분하지 못하는 학부모·전학생에게 도달 경로를 주지 못한다. 다만 Source 공식 시간표 표기(timetable L94 "장소: 별관 3층 과학실 1")를 그대로 옮긴 것이므로 표기 자체는 원문 충실 | afterschool-official-timetable-2026-08-13.md | timetable L94 / notice L69 | UNSUPPORTED | 6 | HOLD |
| R-09 | R-대상 수준: 발송 금지 경고가 문서 맨 끝(L78-80)에 있다. 운영자가 상단 L34-45 또는 L65-76만 보고 복사해 나갈 때 경고를 만나지 못하는 구조다. (제안: 제목 바로 아래 L23 위치로 경고 이동) | pilot-a-jangbok-drone-notice.md | L78-80 (사용 제한 절 위치), L22-45 (상단에 경고 부재) | UNSUPPORTED | 6 | HOLD |
| R-10 | R-대상 수준 "문제 없음": 학부모 대상 본문에 설명 없는 전문용어가 없다. L65-76 검사 범위 — "항공드론교실"·"별관 3층 과학실 1"·"A/B/C반"·"09:00~09:40" 모두 초등 학부모가 해석 가능한 표현이다. 내부 용어("Baseline Frozen" L24, "risk_tier" L31, "Source 공백" L54, "Correction 1/1" L60)는 본문 밖 검증 절에만 있어 학부모 본문을 오염시키지 않는다 | pilot-a-jangbok-drone-notice.md | 검사 범위: L65-76 (학부모 본문 전체) | SUPPORT | 6 | PASS |
| R-11 | R-일관성 "문제 없음": 같은 대상을 다른 이름으로 부르는 곳이 없다. 검사 범위 — 학교명 "장복초" L22·L34·L53·L65 전부 동일 표기(장복초등학교 혼용 없음), 과목명 "항공드론교실" L22·L34·L54·L65 동일, 반 이름 A반·B반·C반 L39-41·L70-72 동일, 시간 형식 `HH:MM~HH:MM` L39-41·L55·L70-72 전부 동일 | pilot-a-jangbok-drone-notice.md | 검사 범위: L22, L34, L39-41, L53-59, L65, L70-72 | SUPPORT | 6 | PASS |
| R-12 | R-브랜드: 금지 표현 "늘봄"은 대상 파일 전문(L1-81)에 0건이다(Source timetable L38·L44에는 있으나 본문에 전사되지 않음). 그러나 브랜드 표기 "You쌤융합교육원"·"YouDefine"도 학부모 본문 L65-76에 0건이어서, 학부모는 이 안내문의 발신 주체를 알 수 없다. owner 필드(L9 "You쌤")는 frontmatter라 학부모에게 보이지 않는다 | pilot-a-jangbok-drone-notice.md | 금지어 검사 범위: L1-81 (0건) / 브랜드 표기 검사 범위: L65-76 (0건), L9 frontmatter owner | UNSUPPORTED | 6 | HOLD |

### D. reviewer: structure — verdict HOLD (재실행본. 1차본은 형식 위반으로 폐기, 편차는 §4 D-01)

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| T-01 | frontmatter 필수 공통 필드(id·title·type·status·version·updated·owner) 존재 | akm-metadata-standard.md §2 | 대상:2-9행 vs 표준:35-52행 | SUPPORT | 2 | PASS |
| T-02 | akm §2 신규문서 공통 필드(semantic_role·scope·authority·freshness) 존재 | akm-metadata-standard.md §2 | 대상:10,11,13,14행 | SUPPORT | 2 | PASS |
| T-03 | type: output — ontology §2 노드 7종(concept/case/design/moc/rule/knowledge/ledger)에 없으나 doc-writing-principles §1-2가 산출물은 ontology 7종 편입 대상이 아님을 명시 | ontology.md §2; doc-writing-principles.md §1-2 | 대상:4행 / ontology.md:38-46행 / doc-writing-principles.md:45행 | SUPPORT | 2 | PASS |
| T-04 | status=candidate, authority=working, freshness=current — 각 표준 허용값 표에 존재 | akm-metadata-standard.md §5-7 | 대상:5,13,14행 vs 표준:82-91,96-102,118-127행 | SUPPORT | 2 | PASS |
| T-05 | id `pilot-a-jangbok-drone-notice` 저장소 전체 1건만 존재 | Grep "^id: pilot-a-jangbok-drone-notice$" | 결과 1건 (대상 파일 자신) | SUPPORT | 2 | PASS |
| T-06 | relations.depends_on 대상 `case-drone-notice` id 실존 | concepts/case-drone-notice.md | 2행 `id: case-drone-notice` | SUPPORT | 2 | PASS |
| T-07 | 사용된 관계어는 depends_on 1종뿐, 허용 관계어 범위 내 | 대상 frontmatter | 18-19행 | SUPPORT | 2 | PASS |
| T-08 | depends_on 2단계 추적(대상→case-drone-notice→harness-engineering/loop-engineering/double-entry-knowledge) 시 대상으로 되돌아오는 순환 없음 | 대상 18-19행; case-drone-notice.md 13행 | 대상:19행 / case-drone-notice.md:13행 | SUPPORT | 2 | PASS |
| T-09 | 대상 status=candidate(≠confirmed)이므로 판단27(confirmed→depends_on 전부 confirmed) 미적용 대상 | k-doc-system.md 판단27 | 대상:5행 status | SUPPORT | 2 | PASS |
| T-10 | 본문에 이중대괄호 위키링크 없음 — 무결성 위반 대상 자체가 없음 | 대상 본문 전체 | 22-82행 (일치 없음) | SUPPORT | 2 | PASS |
| T-11 | 제목/장복초 항공드론교실 문자열로 검색 시 이 파일·case·evidence 3건만 발견, 별도 SSOT 중복 정의 문서 없음 | Grep "장복초 항공드론교실" 전 저장소 | 결과 3건(대상 자신, case-drone-notice.md, evidence-pilot-a-jangbok-2026-09-12.md) | SUPPORT | 2 | PASS |
| T-12 | INDEX.md에 이 파일명(pilot-a-jangbok-drone-notice) 단독 행 없음, 폴더 단위 행만 존재 | INDEX.md | 92행 `outputs/case-drone-notice/` (파일별 행 아님); Grep "pilot-a-jangbok-drone-notice" → INDEX.md 0건 | UNSUPPORTED | 2 | HOLD |
| T-13 | 본문 첫 인용구가 `> 정의 \|` 형식이 아님(해당 인용구 자체가 없음) | 대상 본문 22-34행 | 22-34행 (정의 인용구 없음) | CONTRADICT | 2 | HOLD |
| T-14 | 본문에 값 대신 변수명/포인터만 사용, 민감정보 원문 복사 없음 | 대상 본문 전체 | 34-80행 (연락처·개인정보 없음) | SUPPORT | 2 | PASS |

hold:
  missing_evidence: INDEX.md에 이 산출물 파일 단독 행 부재(폴더 단위 행만 존재, doc-writing-principles §1-2가 outputs를 file-level INDEX 등록 의무에서 명시적으로 면제하는지 불명); 본문에 정의 인용구(`> 정의 |`) 부재
  next_single_check: INDEX.md 92행 폴더 단위 등록이 outputs 산출물의 file-level 등록을 대신하는지 doc-writing-principles 또는 INDEX 운영 규칙에서 명문 확인
  owner_or_authority: You쌤
  resume_condition: doc-writing-principles 또는 INDEX 관리 규칙에 outputs file-level 등록 면제/의무 여부가 명시되면, 그에 따라 T-12를 PASS 또는 FAIL로 확정하고 T-13은 output 문서의 정의문 요구 여부 확인 후 재판정
