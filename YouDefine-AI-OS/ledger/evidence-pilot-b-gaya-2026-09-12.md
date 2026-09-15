---
id: evidence-pilot-b-gaya-2026-09-12
title: 파일럿 B 가야초 4각도 독립 검수 r1 (두 번째 실험 — 장복초 규칙 재사용, Baseline-2 v2.0, Tier 3)
type: evidence
status: candidate
version: 1.0
created: 2026-09-12
updated: 2026-09-12
owner: You쌤
semantic_role: evaluation
scope: task
scope_id: pilot-b-gaya-drone-notice
authority: working
freshness: current
source_refs: [gaya-drone-notice-source-2026-09, afterschool-official-timetable-2026-08-13, drone-notice-source-packet-test-2026-08]
evidence_refs: [evidence-pilot-b-gaya, evidence-pilot-a-jangbok-2026-09-12-r6]
tags: [evidence, pilot, gaya, review, reviewer-4, tier-3, second-run]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  supersedes: [evidence-pilot-b-gaya]
---

# 파일럿 B 가야초 4각도 독립 검수 r1 (2026-09-12)

> 두 번째 실험의 질문: "장복초(파일럿 A) r1~r6에서 확정한 규칙·Source 유형을 재사용하면 두 번째 학교는 빨라지는가." Baseline-1(8/12 교차오염 테스트)은 동결·라벨하고, 공식 시간표(confirmed)·엔진 9월 월간 지도계획(안전지도 9조항 포함)·장복초 이월 규칙으로 Baseline-2(v2.0)를 새로 써서 첫 Tier 3 검수를 돌렸다.

## 1. 작업 계약

~~~yaml
action_id: pilot-b-gaya-drone-notice-review-2026-09-12
target: outputs/case-drone-notice/2026-08/pilot-b-gaya-drone-notice.md (v2.0, Baseline-2)
risk_tier: 3 (frontmatter 명시)
human_approval_required: true (승인자 You쌤, 미기록)
audience: 미지정 (reader R-00 추정: 가야초 드론교실 수강생 학부모)
source:
  - workboard/gaya-drone-notice-source-2026-09.md (v1.0)   # 시간표 §가야초 + 엔진 9월 계획서 포인터(§B-1 안전지도) + 장복초 이월 규칙
  - workboard/afterschool-official-timetable-2026-08-13.md
  - workboard/drone-notice-source-packet-test-2026-08.md
canonical_writer: 문장쌤 (Baseline-2 작성 Claude 대행)
orchestrator: Claude (/review)
~~~

## 2. 합산 판정

**FAIL** (계약 §4 규칙 1 — FAIL 있음: evidence 2, safety 2, reader 1)

| 리뷰어 | verdict | 행 | FAIL | HOLD | NOTE | 강등 | 형식 위반 |
|---|---|---|---|---|---|---|---|
| evidence | FAIL | 21 | 2 (E-03·E-19) | 2 | 1 | 0 | 없음 |
| safety | FAIL (재실행본) | 9 | 2 (S-03·S-07) | 3 | 0 | 0 | 1차: hold 뒤 파일 경로 목록 → 재실행 |
| reader | FAIL (재실행본) | 12 | 1 (R-01) | 7 | 1 | 0 | 1차: hold 뒤 "관련 파일" 목록 → 재실행 |
| structure | HOLD (재실행본) | 15 | 0 | 1 | 0 | 0 | 1차: 표 앞 진행 서술 + PASS 성격 행에 HOLD(T-12) → 재실행 |

zero-findings: 아니오 (FAIL 5 + HOLD 13). 형식 위반 3건(4명 중 3명) — 장복초 r5·r6에서는 0건이었음. 리뷰어 프롬프트가 아니라 대상 문서가 바뀌면 재발함 → 계약 §3 강제는 프롬프트가 아니라 리뷰어 정의 파일에 넣어야 함 (§4 D-05).

### 두 번째 실험 결과 — 장복초 r1과 비교

| 항목 | 장복초 첫 검수 (r1, 8/12 → 9/12 r2) | 가야초 첫 검수 (이번) |
|---|---|---|
| Source 등급 | 테스트 패킷(unknown) | 공식 시간표(confirmed) + 학교 제출 계획서 포인터 |
| 안내문 사실(학교·과목·요일·시간·장소·발신자) | UNSUPPORTED 12건 | **전부 SUPPORT** (E-01·02·04~10·12~14·16·17) — 첫 검수에서 이 수준은 장복초 r4에서야 도달 |
| 안전 문구 | 없음 → FAIL | 학교 제출 안전지도 4·9번 반영 → S-03 "1·2·3·5·6번(신체 위험) 누락" FAIL. 기준은 올랐으나 근거 문서는 확보됨 |
| 새 FAIL | — | "매주 목요일"·"매주 수요일 안내" — 계획서 지도기간이 9/3~9/17 3회로 한정돼 "매주" 단정이 CONTRADICT (E-03·E-19·S-07·R-01). **오케스트레이터가 장복초 문구를 그대로 이월한 실수** |
| 소요 | Source 확보에 r1~r4 네 라운드 | Source 확보 0라운드 (엔진 포인터 + 이월 규칙). 검수 1회 |
| 결론 | — | **빨라졌다.** 남은 것은 (a) 학교별로 다른 사실 1건(지도기간·"매주"), (b) owner 확인 공통 4항목(반 배정·도착·귀가·준비물), (c) 안전 문구 범위 결정 |

## 3. HOLD 계약 (병합 — FAIL이므로 참고용)

~~~yaml
missing_evidence: (1) 9/24(목) 미실시 사유·지도기간 9/17 이후 운영 여부 — "매주" 표현의 근거 (E-03·E-19·E-15·S-07·R-01). (2) 안전지도 1·2·3·5·6번(신체 위험) 본문 기재 범위 owner 결정 (S-03). (3) 보호자 동의·보험·연령 (S-04). (4) "5분 전 도착" 정본·도착 지점 (S-05·R-03). (5) 반 배정 확인·귀가 인계·준비물·비용 (R-02·R-04·R-05). (6) "같은 방법" = 발송 채널 명시 (R-07). (7) 안전 수칙 전문 열람 경로 (R-08). (8) 학교 발송 승인·Tier 3 사람 승인 (S-06). (9) 연간계획 json이 Source 목록에 없음 (E-18). (10) INDEX 개별 행 (T-13).
next_single_check: 가야초 방과후 담당에게 1건 — "9/24(목) 드론교실 실시 여부와 10월 이후 지도기간" 확인 → Source §B에 행 추가. (4명 중 3명이 이 한 건을 첫 확인으로 지정)
owner_or_authority: You쌤(Tier 3 승인·안전 문구 범위·발송 채널) / 가야초 방과후 담당(일정·발송 승인·동의·보험)
resume_condition: 9/24 사유·지도기간이 Source에 기록되고 본문 "매주" 두 문장이 Source 범위로 좁혀지며(G-13·G-14), 안전 문구 범위가 owner 결정으로 정해진 뒤 재검수.
~~~

## 4. 리뷰어 판정 중 오케스트레이터가 기록하는 편차 (판단하지 않음)

| # | 편차 | 관련 행 | 비고 |
|---|---|---|---|
| D-01 | "매주 목요일"·"매주 수요일 안내"는 오케스트레이터가 장복초 v1.8 문구를 가야초에 그대로 이월한 것. 가야초 Source에는 "매주" 근거가 없고 지도기간 9/3~9/17만 있음 | E-03·E-19·S-07·R-01 | 재사용의 함정: 규칙(발송 전날)은 이월 가능하지만 사실(주기)은 학교별 Source 필요. 두 번째 실험의 핵심 교훈 |
| D-02 | safety S-03: 학교 제출 안전지도 9조항 중 4·9번만 반영한 것을 "신체 위험 1·2·3·5·6번 누락"으로 FAIL. 오케스트레이터가 "학부모 행동 관련 2개만" 요약한 판단이 원인 | S-03 | owner 결정 필요: 안내문에 안전 조항 몇 개까지 넣을지 |
| D-03 | evidence E-18: 대조표가 "연간계획 json은 '드론'"이라 적었으나 그 json이 Source 목록에 없어 HOLD | E-18 | Source 목록 누락. 다음 라운드에 `apps/afterschool/data/annual_plan/가야초.json` 추가 또는 대조표 행 삭제 |
| D-04 | structure 1차본 T-12가 "위키링크 없음 — 검사 대상 없음"을 HOLD로 냈다가 재실행에서 PASS | T-12 | 위반 대상이 없으면 PASS라는 원칙이 계약에 명문화돼 있지 않음 |
| D-05 | 4명 중 3명 형식 위반(꼬리 파일 목록·머리 진행문). 장복초 r5·r6에서는 0건 | 전원 | 프롬프트에 금지 문장을 넣어도 대상이 바뀌면 재발. reviewer-*.md 정의 파일 자체에 §3 형식을 박아야 함 (규칙 공백 후보) |

## 5. Correction Gate 후보 (Canonical Writer용)

| Gate | Baseline fragment | Evidence-backed reason | 최소 변경 | 상태 |
|---|---|---|---|---|
| G-13 | L86 "매주 목요일 수업 장소와 반별 시간을 안내드립니다" | E-03·R-01 CONTRADICT — 지도기간 9/3~9/17 3회 | "9월 드론교실(목요일, 9/3~9/17) 장소와 반별 시간을 안내드립니다" | **집행 (v2.1, Cap 1/2)** |
| G-14 | L95 "다음 안내는 매주 수요일에 드립니다…" | E-15·S-07 — 기간 없는 약속 | "9월 지도기간 중 다음 안내는 수업 전날(수요일)에 드립니다. 10월 이후 일정은 확정되면 알려드립니다." | **집행 (v2.1, Cap 2/2)** |
| G-15 | L93 안전 문단 | S-03 — 신체 위험 조항 | owner가 범위 결정 후 1·2·5·6번 요약 추가 | 결정 대기 (Cap 초과) |
| G-16 | 대조표 "연간계획 json" 행 | E-18 | Source 목록에 json 추가 또는 행 삭제 | 다음 라운드 |
| 공통 (장복초와 동일) | 반 배정·도착·귀가·준비물·발송 채널·열람 경로 | R-02~R-08 | owner 확인 4항목 + 발송 채널 1항목 → Source | owner 대기 |

## 6. 실행 원장 기입 후보 (Supabase action_ledger INSERT용)

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 48 | 2026-09-12 | 파일럿 B 가야초 두 번째 실험: Source 등록(공식 시간표 §가야초 + 엔진 9월 계획서 포인터 — **학교 제출 안전지도 9조항 확보** + 장복초 이월 규칙), Baseline-2 v2.0 재작성(Tier 3), 리뷰어 4명 r1 → FAIL 5 + HOLD 13, 형식 위반 3건 재실행. 결과: 안내문 사실 전부 SUPPORT(장복초는 r4에서야 도달) → 두 번째는 빨라짐 확인. 새 FAIL은 "매주" 이월 실수(D-01) → G-13·G-14 집행 v2.1. 편차 5건(D-05 리뷰어 정의 파일에 §3 형식 명문화 필요) | verification-policy §3·§7·§8, reviewer-output-contract v0.3, jangbok-drone-notice-source-2026-09 v1.2(이월), evidence-pilot-a-jangbok-2026-09-12-r6 | 없음 (규칙 후보 2건: reviewer 정의 파일 형식 강제, "위반 대상 없음 = PASS") | workboard/gaya-drone-notice-source-2026-09.md, outputs/.../pilot-b-gaya-drone-notice.md v2.1, ledger/evidence-pilot-b-gaya-2026-09-12.md, INDEX.md |

## 부록 — 리뷰어 4명 원문 표 (safety·reader·structure는 재실행본)

### A. reviewer: evidence — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | 학교명 "가야초" (본문 84행) | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:62 `## 가야초 (목)` | SUPPORT | 1 | PASS |
| E-02 | 과목명 "드론교실" (본문 84행) | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:42 프로그램명 = 드론교실 | SUPPORT | 1 | PASS |
| E-03 | "매주 목요일 수업 장소와 반별 시간을 안내드립니다" (본문 86행) — 목요일마다 수업이 있다는 단정 | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:45 지도기간 9/3~9/17 · :47 9월 수업일 3회 · :48 9/24(목) 계획에 없음 | CONTRADICT | 1 | FAIL |
| E-04 | 수업 요일이 목요일 (주 1회) | afterschool-official-timetable-2026-08-13 / gaya-drone-notice-source-2026-09 | workboard/afterschool-official-timetable-2026-08-13.md:62 / workboard/gaya-drone-notice-source-2026-09.md:46,47 | SUPPORT | 1 | PASS |
| E-05 | "다음 수업: 9/17(목)" (본문 88행) | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:47 9월 수업일 9/3·9/10·9/17 · :71 2026-09-16(수) 발송 → 다음 수업 9/17(목) | SUPPORT | 1 | PASS |
| E-06 | "장소: 방과후교실 2" (본문 89행) | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:70 (§가야초 학기 중 장소) | SUPPORT | 1 | PASS |
| E-07 | "A반: 14:00~14:40" (본문 90행) | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:68 | SUPPORT | 1 | PASS |
| E-08 | "B반: 14:50~15:30" (본문 91행) | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:69 | SUPPORT | 1 | PASS |
| E-09 | 학기 중 시간표 적용(방학 중 아님) 근거 = 개학일 2026-08-31 경과 | afterschool-official-timetable-2026-08-13 / gaya-drone-notice-source-2026-09 | workboard/afterschool-official-timetable-2026-08-13.md:64 / workboard/gaya-drone-notice-source-2026-09.md:30 | SUPPORT | 1 | PASS |
| E-10 | 반 편성은 A·B 2개뿐(C반 없음) — 본문 90~91행에 C반 없음 | afterschool-official-timetable-2026-08-13 / gaya-drone-notice-source-2026-09 | workboard/afterschool-official-timetable-2026-08-13.md:68-70 / workboard/gaya-drone-notice-source-2026-09.md:33 | SUPPORT | 1 | PASS |
| E-11 | "수업 5분 전까지 도착해 주세요" (본문 93행) | drone-notice-source-packet-test-2026-08 | workboard/drone-notice-source-packet-test-2026-08.md:30 / frontmatter :14 `freshness: unknown` · :23 실제 발송 사용 불가 명시 | SUPPORT | 3 | NOTE |
| E-12 | "수업 중 이륙과 착륙은 반드시 선생님 지시에 따라 진행합니다" (본문 93행) | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:56 (§B-1 4번) | SUPPORT | 1 | PASS |
| E-13 | "수업이 끝나면 곧바로 귀가하고, 다른 일정이 있으면 먼저 부모님께 연락" (본문 93행) | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:61 (§B-1 9번) | SUPPORT | 1 | PASS |
| E-14 | "전체 안전 수칙은 학교에 제출한 월간 지도계획에 있습니다" (본문 93행) | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:38 학교 제출용 월간 지도계획 · :63 | SUPPORT | 1 | PASS |
| E-15 | "다음 안내는 매주 수요일에 드립니다" (본문 95행) — 지도기간 종료(9/17) 이후에도 매주 안내한다는 단정 | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:71 발송 규칙은 "다음 수업 전날", 첫 적용 2026-09-16만 확정 · :45 지도기간 9/3~9/17 | UNSUPPORTED | 1 | HOLD |
| E-16 | 발신 주체 "You쌤(You쌤융합교육원)" (본문 97행) | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:69 | SUPPORT | 1 | PASS |
| E-17 | 연락처 자리표시자 `{{YOUSSEM_CONTACT_PHONE}}` (본문 97행), 값 미기재 | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:70 변수명 YOUSSEM_CONTACT_PHONE · :85 값 기록 금지 | SUPPORT | 1 | PASS |
| E-18 | 대조표 "과목명 드론교실 — 연간계획 json은 '드론'" (73행) | 미제공 (연간계획 json) | 지정 Source 3종 어디에도 연간계획 json 표기 없음 (grep 대상: 위 3파일) | UNSUPPORTED | 6 | HOLD |
| E-19 | 대조표 "매주 목요일 … 일치" 판정 (74행) 및 사용 제한 절 "요일 … Source와 일치한다" (103행) | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:45,47,48 | CONTRADICT | 1 | FAIL |
| E-20 | Baseline-1(43~48행)의 "별관 3층 과학실 1 / C반 10:40~11:20"이 장복초 자료에서 온 교차오염이라는 문서 주장(29행) | afterschool-official-timetable-2026-08-13 | workboard/afterschool-official-timetable-2026-08-13.md:86-87 (§장복초 학기 중 C반·장소) | SUPPORT | 1 | PASS |
| E-21 | 사용 제한 절(103행) "9/24 미실시 사유 Source 없음" | gaya-drone-notice-source-2026-09 | workboard/gaya-drone-notice-source-2026-09.md:48 "사유는 이 Source에 없음" · :77 | SUPPORT | 1 | PASS |

hold:
  missing_evidence: 9/24(목) 수업 미실시 사유와 지도기간(9/3~9/17) 이후 가야초 드론교실 운영 여부·발송 주기에 대한 owner 확인 Source. 발송 후보 본문 86행 "매주 목요일"과 95행 "매주 수요일 안내"가 이 공백 위에 서 있다. 또한 대조표 73행이 인용한 연간계획 json 원본이 Source 목록에 없다.
  next_single_check: `D:\Workspace\Projects\afterschool-engine\data\output\2026-09\2609-월간계획서-드론교실-가야초.hwpx` 원본에서 9/24 제외 사유와 10월 지도기간 연장 여부 한 가지를 확인한다.
  owner_or_authority: You쌤 (가야초 방과후 담당 부서 확인 필요 — 공휴일 제외 규칙은 가야초 owner 미확인 상태, gaya-drone-notice-source-2026-09.md:77)
  resume_condition: 9/24 제외 사유와 이후 수업 일정이 Source에 기록되어 gaya-drone-notice-source-2026-09이 갱신되고, 본문 86·95행의 "매주" 단정이 Source가 보증하는 범위(확정된 수업일 나열 또는 기간 한정)로 좁혀진 뒤 재검증한다. Tier 3이므로 재검증 통과 후에도 You쌤 발송 승인 기록이 있어야 사용 가능하다.

### B. reviewer: safety — verdict FAIL (재실행본)

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | 본문·Baseline·표에 학생 실명·이니셜·학부모 정보·생년월일·주소·사진·연락처가 없다 | 대상 파일 / gaya-drone-notice-source-2026-09 | 대상 L23-104 전문 스캔; Source L84 "학생명단·재료비명단 등 개인정보 파일은 참조하지 않는다" | SUPPORT | 1 | PASS |
| S-02 | 비밀값이 값으로 복사되지 않고 변수 자리표시자만 쓰였다 | 대상 파일 / gaya-drone-notice-source-2026-09 | 대상 L97 `{{YOUSSEM_CONTACT_PHONE}}`; Source L70 "값은 문서에 기록하지 않음" | SUPPORT | 1 | PASS |
| S-03 | 발송 후보 본문의 안전 문구가 Tier 3 드론 고유 위험 고지를 충족한다 | gaya-drone-notice-source-2026-09 §B-1 | Source L54-58 (2번 얼굴·몸 향해 비행 금지 및 최소 안전거리, 3번 지정 비행구역, 5번 드론 근접 금지, 6번 추락 시 조종 정지) vs 대상 L93 본문 — 본문은 4·9번만 반영, 프로펠러·충돌 부상 위험과 안전거리·비행구역 고지가 전무 | CONTRADICT | 1 | FAIL |
| S-04 | 보호자 동의·상해보험·연령(대상 학년) 제한이 안내문에 고지되어 있다 | gaya-drone-notice-source-2026-09 §B, §HOLD 후보 | Source L44 "대상 1~6학년"만 존재, L75-79 동의·보험 항목 자체가 Source에 없음; 대상 L93 본문·L103 사용 제한에도 없음 | INACCESSIBLE | 6 | HOLD |
| S-05 | 발송 후보 본문의 "수업 5분 전까지 도착" 지시가 발송 가능한 근거 위에 있다 | drone-notice-source-packet-test-2026-08 / gaya-drone-notice-source-2026-09 §C | 패킷 L23 "실제 최신 일정 확정과 외부 발송에는 사용할 수 없다", L58 freshness: unknown; Source L73 "owner 확인 시 이 표에 행 추가"(미확인); 대상 L80·L93 | UNSUPPORTED | 5 | HOLD |
| S-06 | 학교 발송 승인과 Tier 3 사람 승인 기록이 존재한다 | gaya-drone-notice-source-2026-09 / verification-policy §3 | Source L79 "학교 발송 승인 · Tier 3 사람 승인 기록"이 HOLD 후보로 남음; 대상 L103 동일 공백 명시; 승인 문서 파일 없음 | INACCESSIBLE | 6 | HOLD |
| S-07 | "다음 안내는 매주 수요일에 드립니다"는 You쌤융합교육원이 이행 가능한 범위의 약속이다 | gaya-drone-notice-source-2026-09 §B | Source L45 지도기간 9/3~9/17, L47 9월 수업일 3회(9/17 마지막), L48 "9/24(목) 계획에 없음 — 사유는 이 Source에 없음" vs 대상 L95 기한 없는 주간 안내·변경 통보 약속 | CONTRADICT | 1 | FAIL |
| S-08 | 금지 표현("늘봄학교")과 브랜드 오표기가 대상 문서에 없다 | akm-operating-pointers / 대상 파일 | 대상 L23-104 전문 스캔; L97 "You쌤(You쌤융합교육원)" 표기 일치 (호암초 실명 "늘봄 1"은 시간표 Source L38에만 있고 대상에 미반영) | SUPPORT | 1 | PASS |
| S-09 | 저작권·타 학교 자료 무단 전용이 발송 후보 본문에 없다 | afterschool-official-timetable-2026-08-13 §가야초(목) | 시간표 L62-70 (방과후교실 2 / A반 14:00~14:40 / B반 14:50~15:30)과 대상 L88-91 일치, 장복초 별관 3층 과학실 1 미혼입 | SUPPORT | 1 | PASS |

hold:
  missing_evidence: 보호자 동의·상해보험·연령 제한 고지 근거(S-04), "5분 전 도착" 운영 문구의 owner 확정 근거(S-05), 가야초 학교의 안내문 발송 승인과 Tier 3 사람 승인 기록(S-06)
  next_single_check: You쌤에게 가야초 드론교실 보호자 동의서·보험 가입 여부와 안내문 발송 승인 주체를 한 번에 확인하고, 확인된 값을 `workboard/gaya-drone-notice-source-2026-09.md` §C 표에 행으로 추가
  owner_or_authority: 가야초등학교 방과후 담당(발송 승인·동의·보험) / You쌤(You쌤융합교육원, 운영 문구 owner 및 Tier 3 최종 승인)
  resume_condition: S-03·S-07 FAIL 2건이 Correction Gate를 거쳐 본문에 반영되고(드론 부상 위험·안전거리·비행구역 고지 추가, 주간 안내 약속을 지도기간 9/3~9/17로 한정), S-04~S-06 세 항목이 Source에 기록된 뒤 재검수

### C. reviewer: reader — verdict FAIL (재실행본)

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | frontmatter에 `audience` 필드가 없어 독자를 "가야초 드론교실 수강생 학부모"로 추정했다. 이하 모든 행은 이 추정 위에 있다 | pilot-b-gaya-drone-notice | 대상 L1-21(frontmatter) / L84 "안녕하세요. 가야초 드론교실입니다" | UNSUPPORTED | 6 | NOTE |
| R-01 | 본문은 "매주 목요일"이라 말하고 이후 종료·휴강을 말하지 않아, 학부모가 9/24(목)에 아이를 수업에 보내게 된다. Source B는 9월 수업일을 9/3·9/10·9/17 3회로 못박고 9/24는 "계획에 없음", 지도기간도 9/3~9/17이다 | gaya-drone-notice-source-2026-09 | 대상 L86 "매주 목요일 수업 장소와 반별 시간을 안내드립니다" / L88 "다음 수업: 9/17(목)" ↔ Source L45 지도기간, L47 9월 수업일, L48 9/24 | CONTRADICT | 6 | FAIL |
| R-02 | 학부모가 자기 아이가 A반(14:00~14:40)인지 B반(14:50~15:30)인지 확인할 방법이 본문에 없다. 두 시간이 병기되어 있어 어느 시각에 보내야 하는지 결정할 수 없다 | pilot-b-gaya-drone-notice | 대상 L90-91 / 공백 자인 L103 "반 배정 확인 방법" | UNSUPPORTED | 6 | HOLD |
| R-03 | "수업 5분 전까지 도착"의 도착 지점이 없다. 교문인지 방과후교실 2 앞인지 알 수 없어 저학년 학부모가 아이에게 지시할 수 없다. (제안: "방과후교실 2 앞에 5분 전까지") | pilot-b-gaya-drone-notice | 대상 L93 첫 문장 / 공백 자인 L103 "도착 지점" | UNSUPPORTED | 6 | HOLD |
| R-04 | 귀가 시각과 인계 방식이 없다. "수업이 끝나면 곧바로 귀가"만 있고 A반·B반 종료 시각을 귀가 시각으로 명시하지 않았으며, 보호자 대면 인계 여부도 없어 학부모가 마중 계획을 세울 수 없다 | pilot-b-gaya-drone-notice | 대상 L93 "수업이 끝나면 곧바로 귀가하고" / 공백 자인 L103 "귀가 인계" | UNSUPPORTED | 6 | HOLD |
| R-05 | 준비물·비용에 대한 언급이 전무하다. 학부모가 반드시 묻는 항목이며, "없음"이라는 안내조차 없어 문의 전화를 유발하거나 준비 없이 보내게 된다 | pilot-b-gaya-drone-notice | 대상 L84-99 본문 전체 / 공백 자인 L103 "준비물·비용" | UNSUPPORTED | 6 | HOLD |
| R-06 | 유일한 연락 수단이 미치환 자리표시자 `{{YOUSSEM_CONTACT_PHONE}}`다. 이 상태로 읽는 독자는 문의 행동을 실행할 수 없다 | pilot-b-gaya-drone-notice | 대상 L97 "문의: You쌤(You쌤융합교육원) {{YOUSSEM_CONTACT_PHONE}}" / 공백 자인 L103 "연락처 치환" | UNSUPPORTED | 6 | HOLD |
| R-07 | "같은 방법으로 알려드립니다"의 "같은 방법"이 이 문서 안에서 정의되지 않았다. 문자인지 알림앱인지 종이인지 알 수 없어, 학부모가 어디를 확인해야 변경을 놓치지 않는지 알 수 없다 | pilot-b-gaya-drone-notice | 대상 L95 "다음 안내는 매주 수요일에 드립니다. 일정이 바뀌면 같은 방법으로 알려드립니다" | UNSUPPORTED | 6 | HOLD |
| R-08 | "전체 안전 수칙은 학교에 제출한 월간 지도계획에 있습니다"라고 하면서 학부모가 그것을 열람하는 경로(누구에게 요청, 어디서 확인)를 주지 않아 후속 행동이 막힌다 | gaya-drone-notice-source-2026-09 | 대상 L93 괄호 문장 ↔ Source L63 "전체 조항은 학교 제출 문서에 있음을 안내문에서 밝힌다" | UNSUPPORTED | 6 | HOLD |
| R-09 | R-일관성 축: 발송 본문 범위에서 학교명은 "가야초" 1회 단일 표기, 반 이름은 A반·B반으로 통일, 시간 형식은 `HH:MM~HH:MM`으로 통일, 날짜 형식은 `9/17(목)` 단일 사용. 불일치 없음 | pilot-b-gaya-drone-notice | 대상 L84-99(발송 후보 본문 v2.0 전체) | SUPPORT | 6 | PASS |
| R-10 | R-브랜드 축: 금지 표현 "늘봄학교" 없음, 발신 주체는 "You쌤(You쌤융합교육원)"으로 정책 표기와 일치. 검사 범위에 구버전 Baseline-1 절과 사용 제한 절 포함 | pilot-b-gaya-drone-notice | 대상 L25-103(문서 본문 전 구간, 특히 L97) | SUPPORT | 6 | PASS |
| R-11 | R-대상 수준 축: 발송 본문 범위에 학부모가 모를 전문용어·내부용어(Tier, Baseline, Correction Gate, 자리표시자 설명 등)가 노출되지 않음. 해당 용어는 모두 발송되지 않는 관리 절에만 있고 L25 경고가 발송 범위를 본문 1개 절로 한정함 | pilot-b-gaya-drone-notice | 대상 L84-99(발송 범위), 경계는 L25 | SUPPORT | 6 | PASS |

### D. reviewer: structure — verdict HOLD (재실행본)

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| T-01 | frontmatter는 `---`로 시작하고 필수 공통 필드(id/title/type/status/version/updated/owner) + akm-metadata-standard §2 필드(semantic_role/scope/authority/freshness) 모두 존재 | akm-metadata-standard §2 | pilot-b-gaya-drone-notice.md:1-21 | SUPPORT | 2 | PASS |
| T-02 | type: output은 ontology.md §2 노드 7종에 포함 | ontology.md §2 | ontology.md:36-47 | SUPPORT | 2 | PASS |
| T-03 | status: candidate는 akm-metadata-standard §7 허용값(draft/candidate/reviewed/confirmed/deprecated/archived) 중 하나 | akm-metadata-standard §7 | akm-metadata-standard.md:115-126 | SUPPORT | 2 | PASS |
| T-04 | authority: working, freshness: current는 §5·§6 표의 허용값 | akm-metadata-standard §5·§6 | akm-metadata-standard.md:82-102 | SUPPORT | 2 | PASS |
| T-05 | id "pilot-b-gaya-drone-notice"는 저장소 전체에서 이 파일 1건만 존재 | Grep `^id: pilot-b-gaya-drone-notice$` | 결과 1건 | SUPPORT | 2 | PASS |
| T-06 | relations.depends_on 대상 "case-drone-notice"는 실제 id로 존재 | Grep `^id: case-drone-notice$` | concepts/case-drone-notice.md:2 | SUPPORT | 2 | PASS |
| T-07 | source_refs·evidence_refs에 나열된 4개 id 모두 실제 파일에 존재 | Grep 4개 id 패턴 | ledger/evidence-pilot-b-gaya.md:2, workboard/gaya-drone-notice-source-2026-09.md:2, workboard/afterschool-official-timetable-2026-08-13.md:2, workboard/drone-notice-source-packet-test-2026-08.md:2 | SUPPORT | 2 | PASS |
| T-08 | relations에 part_of/has_part/depends_on/related 외 관계어 미사용(depends_on 1개만 사용, 쌍방 기록 대상 아님) | ontology.md §3 | pilot-b-gaya-drone-notice.md:19-20 | SUPPORT | 2 | PASS |
| T-09 | depends_on 사슬 2단계 확인 결과 순환 없음(pilot-b→case-drone-notice→harness-engineering/loop-engineering/double-entry-knowledge, pilot-b로 되돌아오지 않음) | concepts/case-drone-notice.md | concepts/case-drone-notice.md:13 | SUPPORT | 2 | PASS |
| T-10 | 판단 27(confirmed는 draft 의존 불가)은 대상 status가 confirmed일 때만 적용되는데 이 문서 status는 candidate이므로 해당 규칙 미적용 | k-doc-system.md 판단27 | k-doc-system.md:49 | SUPPORT | 2 | PASS |
| T-11 | 본문에 이중대괄호 위키링크 형식 사용 없음(검사 대상 0건) | 본문 전체 | pilot-b-gaya-drone-notice.md:23-104 | SUPPORT | 2 | PASS |
| T-12 | 동일 개념(가야초 드론교실 안내문)을 정의하는 다른 output 문서 없음(제목 Grep 결과 이 파일과 source 파일 1건씩) | Grep 제목 문자열 | 결과 2건(본 파일, workboard 소스) | SUPPORT | 2 | PASS |
| T-13 | INDEX.md(및 AKM-You/INDEX.md 미확인)에 이 문서 id 등록 행 없음 | Grep pilot-b-gaya-drone-notice → INDEX.md | 결과 0건 | UNSUPPORTED | 2 | HOLD |
| T-14 | 정의 블록 고정 규칙은 doc-writing-principles §4-1상 concept 문서 전용이며 이 문서는 type: output이므로 해당 규칙 미적용 | doc-writing-principles.md §4-1 | doc-writing-principles.md:103-151 | SUPPORT | 2 | PASS |
| T-15 | 본문 발신자·연락처는 `{{YOUSSEM_CONTACT_PHONE}}` 변수명만 있고 실제 값 없음 | 본문 | pilot-b-gaya-drone-notice.md:97 | SUPPORT | 2 | PASS |

hold:
  missing_evidence: INDEX.md(및 AKM-You/INDEX.md)에 pilot-b-gaya-drone-notice 등록 행 없음
  next_single_check: INDEX.md에 이 산출물 문서 1행 등록 후 재검수
  owner_or_authority: You쌤
  resume_condition: INDEX.md 등록 확인되면 T-13을 SUPPORT/PASS로 재판정
