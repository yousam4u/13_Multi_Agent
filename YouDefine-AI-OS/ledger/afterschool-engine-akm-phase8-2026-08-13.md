---
id: afterschool-engine-akm-phase8-2026-08-13
title: 방과후 엔진 AKM 단계 8 제한적 파일럿
type: evidence
status: reviewed
version: 1.0
created: 2026-08-13
updated: 2026-08-13
owner: You쌤
semantic_role: evaluation
scope: project
scope_id: afterschool-engine
authority: reviewed
freshness: current
source_refs: [drone-notice-source-packet-test-2026-08]
tags: [afterschool-engine, akm, pilot, jangbok, gaya]
---

# 방과후 엔진 AKM 단계 8 제한적 파일럿

## 최종 판정

**PASS_WITH_NOTE**

## 학교별 판정

| 학교 | Context 분리 | Read-back | Evidence | Delta | 판정 |
|---|---|---|---|---|---|
| 장복초 | 교차오염 없음 | PASS | 외부 발송 금지 | candidate | PASS_WITH_NOTE |
| 가야초 | 장복초·C반 정보 제거 | PASS | 외부 발송 금지 | candidate | PASS_WITH_NOTE |

## 검증 Evidence

- `D:\afterschool-engine\tests\test_phase8_pilot.py`: 4개 PASS
- 전체 회귀 테스트: 30개 PASS
- 장복초 최종 본문: 장복초·항공드론교실·A/B/C반 유지
- 가야초 최종 본문: 가야초·드론교실·A/B반 유지
- 가야초 금지 항목: 장복초, 항공드론교실, 장복초 장소, C반, 태블릿 문구 없음
- Knowledge Delta: 두 건 모두 candidate, `AKM-You` 반영 없음

## 제한 사항

- Source Packet의 freshness가 unknown이다.
- 최신 공식 시간표와 장소를 확인하기 전에는 실제 발송·외부 제출할 수 없다.
- 이 단계에서는 학생 개인정보를 읽거나 기록하지 않았다.

## 다음 행동

단계 9 운영 전환은 최신 공식 Source와 사람 승인을 확보한 뒤 Tier 3 게이트를 통과해야 한다.
