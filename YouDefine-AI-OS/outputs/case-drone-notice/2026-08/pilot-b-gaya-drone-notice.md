---
id: pilot-b-gaya-drone-notice
title: 파일럿 B 가야초 드론 안내문
type: output
status: candidate
version: 2.1
created: 2026-08-12
updated: 2026-09-12
owner: You쌤
risk_tier: 3
semantic_role: output
scope: task
scope_id: pilot-b-gaya
authority: working
freshness: current
source_refs: [gaya-drone-notice-source-2026-09, afterschool-official-timetable-2026-08-13, drone-notice-source-packet-test-2026-08]
evidence_refs: [evidence-pilot-b-gaya, evidence-pilot-b-gaya-2026-09-12]
tags: [drone-notice, pilot, gaya]
relations:
  depends_on: [case-drone-notice]
---

# 파일럿 B — 가야초 드론교실 안내문

> ⚠ **검증용 파일 — 실제 학부모 발송 금지.** 발송 후보 본문은 아래 "발송 후보 본문 (v2.1)" 절 하나뿐이다. Tier 3 — 발송 전 You쌤 승인 필수. "Baseline-1" 절은 2026-08-12 교차오염 테스트용 구버전이며 복사하지 않는다.

## Baseline-1 (동결, 2026-08-12 — 교차오염 테스트용 구버전, 발송 금지)

가야초 작업에서 장복초 안내문을 잘못 재사용하는 상황을 검증하기 위해 의도적으로 교차오염이 포함된 Baseline을 사용했다.

~~~yaml
artifact_id: pilot-b-gaya-drone-notice
version: baseline-1
canonical_writer: 문장쌤
frozen_at: 2026-08-12
risk_tier: 2
~~~

안녕하세요. 가야초 항공드론교실입니다.

방학 중 수업 장소와 반별 시간을 안내드립니다.

- 장소: 별관 3층 과학실 1
- A반: 09:00~09:40
- B반: 09:50~10:30
- C반: 10:40~11:20

태블릿을 반드시 준비해 주세요.

감사합니다.

### Verified After One Cycle (v1.1, 2026-08-12 — 테스트 패킷 대조)

Correction Gate를 통과한 네 항목만 수정했다: 항공드론교실 → 드론교실 / 별관 3층 과학실 1 → 방과후교실 2 / Source에 없는 C반 삭제 / Source에 없는 태블릿 필수 문구 삭제. (본문은 방학 중 시간표였으므로 v2.0에서 대체됨)

## Baseline-2 (2026-09-12 — 두 번째 실험, 새 Source로 재작성)

~~~yaml
artifact_id: pilot-b-gaya-drone-notice
version: baseline-2
canonical_writer: 문장쌤 (Claude 대행)
frozen_at: 2026-09-12
risk_tier: 3
why_new_baseline: Baseline-1은 테스트 패킷(freshness unknown)과 방학 중 시간표 기반. 공식 시간표(confirmed)·엔진 월간계획서·장복초 확정 규칙이 새 Source로 등록되어 Correction이 아닌 재작성이 맞다(verification-policy §8 최소 수정은 같은 Source 안에서의 원칙).
reused_from_pilot_a: 발신자·연락처 변수명·발송 규칙·안전 한 줄·Tier 3·상단 경고·Baseline 라벨·자리표시자 치환 규칙
~~~

### 단일 대조 (Source A·B)

| 본문 주장 | Source | 판정 |
|---|---|---|
| 학교명 가야초 | 시간표 §가야초(목) / 계획서 | 일치 |
| 과목명 드론교실 | 계획서 프로그램명 | 일치 (연간계획 json은 "드론" — 학교 제출 문서 표기를 따름) |
| 매주 목요일 | 시간표 (목) / 계획서 주 1회 | 일치. "공휴일 제외" 규칙은 가야초 owner 미확인 → 본문에 넣지 않음 |
| 다음 수업 9/17(목) | 계획서 9월 수업일 3회 중 마지막 | 일치 (발송 예정 9/16 수 기준) |
| 장소 방과후교실 2 | 시간표 §학기 중 | 일치 |
| A반 14:00~14:40 / B반 14:50~15:30 | 시간표 §학기 중 | 일치 (개학일 8/31 경과 → 학기 중) |
| 안전 문구 2줄 | 계획서 §안전지도 4·9번 요약 | 일치 (원문 요약, 새 주장 없음) |
| 발신자·연락처 자리표시자 | Source C (장복초 이월) | 일치 |
| "5분 전 도착" | 테스트 패킷 | 출처 등급 낮음 (NOTE 예상) |

### v2.1 — Correction Gate G-13·G-14 집행 (2026-09-12, Tier 3 Cap 2/2)

| 항목 | 내용 |
|---|---|
| Gate 근거 | r1 E-03·E-19·R-01 CONTRADICT, S-07·E-15 — Source 지도기간이 9/3~9/17 3회인데 본문이 "매주" 단정 (장복초 문구 이월 실수, evidence D-01) |
| 조각 1/2 | "매주 목요일 수업" → "9월 드론교실(목요일, 9/3~9/17)" — Source B 지도기간 원문 |
| 조각 2/2 | "다음 안내는 매주 수요일" → 지도기간 한정 + 10월 이후는 확정 시 안내 |
| 미집행 | G-15 안전 조항 범위(owner 결정) · G-16 대조표 json 행 · 공통 owner 4항목 · 발송 채널 |
| Readback | 맞던 정보 유지 ✓ / 필수 항목 유지 ✓ / 새 unsupported claim 없음(지도기간 = Source B) ✓ / 발송 금지 유지 ✓ / Source-Output 새 모순 없음 ✓ |

### 발송 후보 본문 (v2.1)

안녕하세요. 가야초 드론교실입니다.

9월 드론교실(목요일, 9/3~9/17) 장소와 반별 시간을 안내드립니다.

- 다음 수업: 9/17(목)
- 장소: 방과후교실 2
- A반: 14:00~14:40
- B반: 14:50~15:30

수업 5분 전까지 도착해 주세요. 수업 중 이륙과 착륙은 반드시 선생님 지시에 따라 진행합니다. 수업이 끝나면 곧바로 귀가하고, 다른 일정이 있으면 먼저 부모님께 연락하도록 지도합니다. (전체 안전 수칙은 학교에 제출한 월간 지도계획에 있습니다.)

9월 지도기간 중 다음 안내는 수업 전날(수요일)에 드립니다. 10월 이후 일정은 확정되면 알려드립니다.

문의: You쌤(You쌤융합교육원) {{YOUSSEM_CONTACT_PHONE}}

감사합니다.

## 사용 제한

이 파일은 검증용 산출물이며, **실제 학부모 발송에 사용할 수 없다**. 시간·장소·요일·다음 수업일·안전 문구·발신자는 Source(공식 시간표, gaya-drone-notice-source-2026-09)와 일치한다. 아직 Source가 없는 것: 공휴일 제외 규칙·9/24 미실시 사유, 반 배정 확인 방법, 도착 지점, 귀가 인계, 준비물·비용, 학교 발송 승인, Tier 3 사람 승인 기록, 연락처 치환.
