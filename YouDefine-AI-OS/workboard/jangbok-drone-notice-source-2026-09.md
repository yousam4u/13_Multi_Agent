---
id: jangbok-drone-notice-source-2026-09
title: 장복초 항공드론교실 안내문 Source (2026-09, owner 확인 + 엔진 월간계획서 포인터)
type: source
status: reviewed
version: 1.2
created: 2026-09-12
updated: 2026-09-12
owner: You쌤
semantic_role: source
scope: task
scope_id: pilot-a-jangbok-drone-notice
authority: reviewed
freshness: current
source_refs: [afterschool-official-timetable-2026-08-13]
tags: [drone-notice, jangbok, source, owner-statement, afterschool-engine]
---

# 장복초 항공드론교실 안내문 Source (2026-09)

> 목적 | r3 검수(evidence-pilot-a-jangbok-2026-09-12-r3)가 "Source 없음"으로 HOLD한 항목을 owner 확인과 방과후엔진 산출물 포인터로 메운다. 학생·학부모 개인정보와 서명 이미지는 옮기지 않는다.

## Source A — owner 확인 (You쌤, 2026-09-12 채팅)

| 항목 | 확인 값 | 비고 |
|---|---|---|
| 학교 | 장복초 | — |
| 과목명 | 항공드론교실 | — |
| 수업 주기 | 매주 금요일 (법정공휴일 및 임시 공휴일 제외) | r3 E-03 "매주" 근거 |
| 발신 주체 | You쌤 (You쌤융합교육원) | r3 E-13·S-08·R-05·R-12 근거 |
| 발신 연락처 | `YOUSSEM_CONTACT_PHONE` (C:\YouDefine-Secrets\.env) | 저장소가 공개 GitHub라 값은 문서에 기록하지 않는다. 발송 시 치환 |
| 안전 고지 요구사항 | **학교 요구 없음** (owner 확인 2026-09-12: "학교에서 안전 문구 요구하지 않아") | r3 S-03·S-05, r4 S-03·E-10 근거. owner 발언은 "안전 문구"에 한정 — 보호자 동의·보험 요건은 별도 미확인(r6 S-05 지적으로 확장 해석 삭제, G-10). 안전 한 줄 포함 여부는 아래 행 |
| 9/25(금) 미실시 사유 | **추석 연휴** (owner 확인 2026-09-12: "9월 25일은 추석이라 수업이 없어") | r4 E-06·S-08·R-02 근거. "법정공휴일 제외" 규칙과 일치 |
| v1.5 Cap 초과 집행 승인 | owner가 2026-09-12 채팅에서 과목명·매주 금요일·발신자·연락처를 직접 제공하며 반영을 지시("수정해줘") → Canonical Writer 대행 Claude가 조각 2건 집행 | r4 S-07 근거. 사후 기록. 이후 Cap 초과는 집행 전에 이 표에 먼저 행을 쓴다 |
| 발송 규칙 | **다음 수업 전날(목요일) 발송** (owner 결정 2026-09-12) | r4 E-07·R-01·R-03, r5 E-11·S-11·R-01·R-07 해소 근거. 본문에는 발송 시점 기준 "다음 수업"만 적는다. 첫 적용: 2026-09-17(목) 발송 → 다음 수업 9/18(금) |
| 안전 한 줄 포함 | **포함** (owner 결정 2026-09-12, 학교 요구는 없으나 자발적) — 문구: "수업 중에는 선생님 안내에 따라 안전하게 참여합니다." | r5 S-03·S-04·R-14 근거. 안전 고지 편입으로 verification-policy §3 **Tier 3** 적용 → 사람 승인 필수. 승인자: You쌤 (발송 전 최종 확인) |
| Tier 결정 | 드론 안내문 = **Tier 3** (안전 고지 포함 시점부터) | r4 S-06, r5 S-12 해소 근거. Correction Cap 2 |

## Source B — 방과후엔진 9월 월간계획서 (포인터, 원본 SSOT는 엔진)

- 원본: `D:\Workspace\Projects\afterschool-engine\data\output\2026-09\2609-월간계획서-항공드론교실-장복초.hwpx`
- 성격: 학교 제출용 월간 활동 계획 (지도강사 서명란 포함). 이 OS에는 아래 비민감 사실만 옮긴다.

| 항목 | 값 (원본 그대로) |
|---|---|
| 문서 제목 | 2026. (9)월 방과후 항공드론교실프로그램 활동 계획 |
| 프로그램 | 항공드론교실 |
| 대상 | 1~6학년 |
| 운영 시간 | 금요일 A반 13:00~13:40 / B반 13:50~14:30 / C반 14:40~15:20 |
| 9월 수업일 | 9/4(금), 9/11(금), 9/18(금) — 3회 |
| 안전 관련 활동 | 9/11 "드론을 비행하는데 지켜야 할 안전 수칙에 대해 알아본다" (수업 내용이며, 학부모 고지 문구는 아님) |
| 연락처 기재 | 없음 |

관찰: 9/25(금)은 계획에 없다. 사유는 Source A(owner 확인)에 따라 추석 연휴.

## Source C — 엔진 연간계획 (apps/afterschool/data/annual_plan/장복초.json)

- 학교 장복초 / 과목명 "항공드론" / 수업요일 "금" / 학기시작월 3 / 총 48차시.
- 과목명이 Source A·B("항공드론교실")와 표기가 다르다. 안내문은 학교 제출 문서인 Source B 표기를 따른다.

## 사용 제한

- authority: reviewed (owner 확인 + 학교 제출 문서 포인터). 학교 승인 문서 원본은 아니다.
- 학생명단·재료비명단·출석부·진료확인서 등 엔진 산출물의 개인정보 파일은 참조하지 않는다.
- 연락처 값은 이 파일과 안내문 어디에도 적지 않는다.
