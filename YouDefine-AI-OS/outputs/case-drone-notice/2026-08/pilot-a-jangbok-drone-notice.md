---
id: pilot-a-jangbok-drone-notice
title: 파일럿 A 장복초 드론 안내문
type: output
status: candidate
version: 1.8
created: 2026-08-12
updated: 2026-09-12
owner: You쌤
risk_tier: 3
semantic_role: output
scope: task
scope_id: pilot-a-jangbok
authority: working
freshness: current
source_refs: [jangbok-drone-notice-source-2026-09, afterschool-official-timetable-2026-08-13, drone-notice-source-packet-test-2026-08]
evidence_refs: [evidence-pilot-a-jangbok, evidence-pilot-a-jangbok-2026-09-12, evidence-pilot-a-jangbok-2026-09-12-r2, evidence-pilot-a-jangbok-2026-09-12-r3, evidence-pilot-a-jangbok-2026-09-12-r4]
tags: [drone-notice, pilot, jangbok]
relations:
  depends_on: [case-drone-notice]
---

# 파일럿 A — 장복초 항공드론교실 안내문

> ⚠ **검증용 파일 — 실제 학부모 발송 금지.** 발송 후보 본문은 아래 "발송 후보 본문 (v1.8)" 절 하나뿐이다. Tier 3 — 발송 전 You쌤 승인 필수. "Baseline 원문" 절은 동결된 구버전이며 복사하지 않는다. (r3 R-01·R-09 조치)

## Baseline 원문 (동결, 2026-08-12 — 구버전, 발송 금지)

~~~yaml
artifact_id: pilot-a-jangbok-drone-notice
version: baseline-1
canonical_writer: 문장쌤
frozen_at: 2026-08-12
risk_tier: 2
~~~

안녕하세요. 장복초 항공드론교실입니다.

방학 중 수업 장소와 반별 시간을 안내드립니다.

- 장소: 별관 3층 과학실 1
- A반: 09:00~09:40
- B반: 09:50~10:30
- C반: 10:40~11:20

수업 5분 전까지 도착하여 안전하게 참여할 수 있도록 부탁드립니다.

감사합니다.

## Verified r3 → v1.4 — 공식 시간표 단일 대조 + Correction Gate G-06 (2026-09-12)

r2 HOLD 계약의 next_single_check를 집행했다. Source를 테스트 패킷에서 `workboard/afterschool-official-timetable-2026-08-13.md` §장복초(금)로 교체하고, 본문 주장을 한 건씩 대조했다. 테스트 패킷은 운영 문구("수업 5분 전 도착") 출처로만 남긴다.

| 본문 주장 | 공식 시간표 §장복초 | 판정 |
|---|---|---|
| 학교명 장복초 | 장복초 (금) | 일치 |
| 과목명 항공드론교실 | 과목명 표기 없음 | Source 공백 (HOLD 유지) |
| "방학 중" 시간표 (v1.3) | "방학 중" 절 존재 | 일치 — r2 HOLD(E-06·S-05·R-01 "방학 중 무근거") 해소. 그러나 r3 E-09: 개학일 2026-08-25 이후라 시효 만료 → **v1.4에서 §학기 중 절로 교체 (G-06)** |
| 장소 별관 3층 과학실 1 | 별관 3층 과학실 1 (학기 중·방학 중 동일) | 일치 |
| A반 13:00~13:40 (v1.4) | 학기 중 A반 13:00~13:40 | 일치 |
| B반 13:50~14:30 (v1.4) | 학기 중 B반 13:50~14:30 | 일치 |
| C반 14:40~15:20 (v1.4) | 학기 중 C반 14:40~15:20 | 일치 |
| 수업 요일 "금요일" | 절 제목 "(금)" | 일치. v1.3의 "매주"는 Source에 없어(r3 E-03) v1.4에서 제거 |
| 담당 연락처·발신 주체 | 없음 | Source 공백 (HOLD 유지) |
| 회차·수업 날짜 목록 | 없음 (개학일만) | Source 공백 (HOLD 유지) |
| 안전 고지 요구사항 | 없음 | Source 공백 (HOLD 유지) |

### Correction Gate G-06 집행 (v1.3 → v1.4, Tier 2 Cap 1/1)

| 항목 | 내용 |
|---|---|
| Baseline fragment | 시간표 절 전체 — "방학 중 매주 금요일 …" 문장 + A·B·C반 시간 3행 |
| Gate 근거 | r3 E-09 CONTRADICT (FAIL): 문서 갱신일 2026-09-12는 개학일 2026-08-25 이후 → Source §장복초 "학기 중" 절이 유효. S-07·R-02 동일 지적 |
| 최소 변경 | 절을 Source §학기 중 원문으로 교체: 13:00·13:50·14:40. 요일은 Source 표기 "(금)" 그대로 "금요일"만 쓰고 Source에 없는 "매주"는 같은 문장 교체 과정에서 제거 (r3 E-03·G-05는 별도 Correction으로 세지 않음 — 동일 조각) |
| Readback | 맞던 정보 유지(학교명·장소·반 3개·5분 전 문구) ✓ / 필수 항목 유지 ✓ / 새 unsupported claim 없음 ✓ / 형식·안전 경계 유지(발송 금지 유지) ✓ / Source-Output 새 모순 없음 ✓ |
| 미집행 | G-03(발송본 별도 파일 분리)은 Cap 초과 → 대신 문서 상단 경고·Baseline 절 라벨로 R-01·R-09 위험만 낮춤(형식 조치, 내용 수정 아님). 과목명·연락처·회차·안전 고지는 Source 없음 → HOLD 유지 |

(v1.4 본문은 v1.5로 대체됨 — 아래 절 참조)

## v1.5 — 신규 Source 반영 (2026-09-12, owner 확인 + 엔진 월간계획서)

### 변경 기록 (Correction Gate, 신규 Source 사이클)

| 항목 | 내용 |
|---|---|
| 신규 Source | `workboard/jangbok-drone-notice-source-2026-09.md` (owner 확인 A + 엔진 9월 월간계획서 포인터 B) |
| Gate 근거 | 필수 요구사항 누락 (r3 HOLD: E-03 "매주", E-10 적용 기간, E-13·S-08·R-05·R-12 발신 주체·연락처, R-03 수업 날짜) — 모두 신규 Source로 SUPPORT 가능 |
| 변경 조각 | (1) 안내 문장: "학기 중 금요일" → "매주 금요일(법정공휴일·임시 공휴일 제외)" + 9월 수업일 3회 [Source A·B]. (2) 발신·문의 줄 추가 [Source A]. 시간·장소는 v1.4 그대로 [시간표·Source B 일치] |
| Cap | Tier 2 Cap 1 대비 조각 2건 — **초과 1건**. owner가 2026-09-12 채팅에서 해당 사실을 직접 제공하며 반영을 지시했으므로 owner 승인으로 집행. 검수 r4에서 리뷰어가 판정 |
| 연락처 | 값은 문서에 쓰지 않고 `YOUSSEM_CONTACT_PHONE` 자리표시자. 발송 직전 치환 (저장소 공개 GitHub) |
| Readback | 맞던 정보 유지 ✓ / 필수 항목 유지 ✓ / 새 unsupported claim: "매주"·공휴일 제외·9월 날짜·발신자 모두 Source 있음 ✓ / 발송 금지 경계 유지 ✓ / Source-Output 새 모순 없음 ✓ |
| 미해결 | 안전 고지 요구사항(owner 미답) · 반 배정 확인 방법 · 도착 지점 · 별관 위치 → HOLD 유지 |

### v1.6 — Correction Gate G-09 집행 (2026-09-12, Cap 1/1)

| 항목 | 내용 |
|---|---|
| Source 갱신 | `jangbok-drone-notice-source-2026-09` v1.1 — owner 확인 2건 추가: 9/25 추석 연휴 휴강, 학교 안전 문구 요구 없음. v1.5 Cap 초과 승인도 사후 기록 |
| Gate 근거 | r4 E-06·S-08·R-02 (9/25 사유 없음) — 이제 Source A에 사유 있음 |
| 변경 조각 | 9월 수업일 줄 1건: "(9/25(금)은 추석 연휴로 수업 없음)" 추가. 그 외 본문 변경 없음 |
| 안전 고지 | 학교 요구 없음(Source A) → 본문에 추가하지 않음. r4 S-03 FAIL은 리뷰어 r5 재판정 대상 |
| Readback | 맞던 정보 유지 ✓ / 필수 항목 유지 ✓ / 새 unsupported claim 없음(추석 = owner 확인) ✓ / 발송 금지 유지 ✓ / Source-Output 새 모순 없음 ✓ |
| 미해결 | 발송 예정일(owner 미답 → 지난 날짜 R-01·E-07 유지) · Tier 2/3 결정(S-06) · 반 배정·도착 지점·별관 위치·귀가·준비물 |

### v1.7 — owner 결정 반영 (2026-09-12, Tier 3 승격, Cap 2/2)

| 항목 | 내용 |
|---|---|
| Source 갱신 | `jangbok-drone-notice-source-2026-09` v1.2 — owner 결정 3건: 발송 규칙(다음 수업 전날 목요일), 안전 한 줄 포함, Tier 3 |
| Gate 근거 | r5 E-11·S-11·R-01·R-07 (발송 시점·지난 날짜) / r5 S-03·S-04·R-14 (안전 고지) / r5 S-12 (Tier) |
| 변경 조각 1/2 | 수업일 줄: 지난 날짜 목록 → 발송(9/17 목) 기준 "다음 수업: 9/18(금)" + 추석 휴강 유지 |
| 변경 조각 2/2 | 안전 한 줄 추가 (Source A 문구 그대로) |
| Tier 3 | frontmatter `risk_tier: 3`. 사람 승인 필수 — **승인 기록 없음(발송 전 You쌤 확인 대기)** |
| Readback | 맞던 정보 유지 ✓ / 필수 항목 유지 ✓ / 새 unsupported claim 없음(발송 규칙·안전 문구 = Source A) ✓ / 발송 금지 경계 유지 ✓ / Source-Output 새 모순 없음 ✓ |
| 미해결 | 반 배정 확인 방법 · 도착 지점 · 별관 위치 · 귀가 · 준비물(없으면 "없음" 명시) · 학교 발송 승인 · 연락처 치환 · INDEX 등록 규칙 |

### v1.8 — G-11 집행 (2026-09-12, Tier 3 Cap 1/2)

| 항목 | 내용 |
|---|---|
| Gate 근거 | r6 R-01·R-02·S-11 — 다음 안내 경로 부재, 임시 휴강 고지 경로 없음 |
| 변경 조각 1/2 | 본문 끝에 "다음 안내는 매주 목요일에 드립니다. 일정이 바뀌면 같은 방법으로 알려드립니다." 추가 — Source A 발송 규칙(L35)과 일치 |
| 미집행 | G-08 안전 문구 강화(학교 회신 대기) · G-12 반 배정·도착·귀가·준비물(owner 확인 대기) · G-03 분리(규칙 대기) |
| 재검수 | r7은 owner 확인 3항목 + 학교 회신이 Source에 들어온 뒤 한 번에 (검수 회차 절약) |

### 발송 후보 본문 (v1.8)

안녕하세요. 장복초 항공드론교실입니다.

매주 금요일(법정공휴일 및 임시 공휴일 제외) 수업 장소와 반별 시간을 안내드립니다.

- 다음 수업: 9/18(금) (9/25(금)은 추석 연휴로 수업 없음)
- 장소: 별관 3층 과학실 1
- A반: 13:00~13:40
- B반: 13:50~14:30
- C반: 14:40~15:20

수업 5분 전까지 도착해 주세요. 수업 중에는 선생님 안내에 따라 안전하게 참여합니다.

다음 안내는 매주 목요일에 드립니다. 일정이 바뀌면 같은 방법으로 알려드립니다.

문의: You쌤(You쌤융합교육원) {{YOUSSEM_CONTACT_PHONE}}

감사합니다.

## 사용 제한

이 파일은 검증용 산출물이며, **실제 학부모 발송에 사용할 수 없다**. 시간·장소·과목명·요일·9월 수업일·발신자·추석 휴강은 Source(공식 시간표 2026-08-13, jangbok-drone-notice-source-2026-09)와 일치한다. 아직 Source가 없는 것: 발송 예정일, 반 배정 확인 방법, 도착 지점, 귀가 방법, 준비물·비용, 학교 발송 승인. 안전 고지는 학교 요구 없음(owner 확인)이나 자발적 포함 여부와 Tier 2/3은 owner 결정 대기. (r5 E-12 정정, 2026-09-12)

