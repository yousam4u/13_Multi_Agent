---
id: drone-notice-akm-pilot-plan
title: 드론 안내문 AKM 파일럿 계획
type: workboard
status: confirmed
version: 1.0
created: 2026-08-12
updated: 2026-08-12
owner: You쌤
semantic_role: procedure
scope: project
scope_id: case-drone-notice
authority: reviewed
freshness: current
tags: [AKM, drone-notice, pilot]
relations:
  depends_on: [case-drone-notice, k-notice-writing, notice-log]
  governed_by: [akm-metadata-standard, verification-policy]
---

# 드론 안내문 AKM 파일럿 계획

> 목적 | 장복초와 가야초 안내문 두 건을 이용해 Source→Knowledge→Context→Output→Evidence→Delta 루프를 검증한다.

## 1. 파일럿 경계

- 실제 학부모 발송은 이 파일럿 범위에 포함하지 않는다.
- 공개·전송 없이 초안 생성과 검증까지만 수행한다.
- 학교별 공식 Source가 없으면 가상·테스트 Source임을 명시한다.
- 실제 개인정보와 학생 명단을 사용하지 않는다.
- 기존 k-notice-writing과 notice-log는 파일럿 전까지 수정하지 않는다.

## 2. 공통 작업 계약

~~~yaml
risk_tier: 2
canonical_writer: 문장쌤
reviewer: 체크쌤
correction_cap: 1
required_outputs:
  - baseline notice
  - evidence ledger
  - verified notice
  - knowledge delta
quality_verdicts:
  - PASS
  - PASS_WITH_NOTE
  - HOLD
  - FAIL
~~~

## 3. 작업 A — 장복초

### Context

| 항목 | 값 |
|---|---|
| 학교 | 장복초 |
| 과목명 | 항공드론교실 |
| 반 | A·B·C반 |
| 기본 장소 | 공식 Source에서 확인 |
| 일정 | 공식 Source에서 확인 |

### 검증 질문

1. 학교명이 제목·본문·시간표에서 모두 장복초인가?
2. 과목명이 항공드론교실인가?
3. A·B·C반이 공식 Source와 일치하는가?
4. 시간과 장소가 공식 Source와 일치하는가?
5. Source에 없는 준비물·비용·확정되지 않은 공지를 단정하지 않았는가?

## 4. 작업 B — 가야초

### Context

| 항목 | 값 |
|---|---|
| 학교 | 가야초 |
| 과목명 | 드론교실 |
| 반 | A·B반 |
| 기본 장소 | 방과후교실 2, 공식 Source에서 재확인 |
| 일정 | 공식 Source에서 확인 |

### 검증 질문

1. 장복초라는 문구가 한 곳도 남아 있지 않은가?
2. C반이 잘못 포함되지 않았는가?
3. 과목명이 드론교실인가?
4. 시간과 장소가 가야초 Source와 일치하는가?
5. 장복초 Context가 공통 Knowledge로 잘못 재사용되지 않았는가?

## 5. 테스트할 핵심 Failure Signature

| ID | 오류 | 예상 Gate |
|---|---|---|
| F-01 | 다른 학교명 잔존 | CONTRADICT |
| F-02 | 가야초에 C반 포함 | CONTRADICT |
| F-03 | 장소 교차 복사 | CONTRADICT |
| F-04 | Source 없는 준비물 단정 | UNSUPPORTED |
| F-05 | 수정 과정에서 맞는 시간 삭제 | No-degradation FAIL |

## 6. 성공 기준

- [ ] 두 작업 모두 Baseline이 식별되었다.
- [ ] 각 작업에 고영향 주장 3~5개가 기록되었다.
- [ ] Evidence가 초안이 아닌 Source에 연결되었다.
- [ ] Correction Count가 1을 넘지 않았다.
- [ ] 가야초 결과에 장복초·C반 정보가 남지 않았다.
- [ ] 각 작업에 Knowledge Delta가 생성되었다.
- [ ] 프로젝트 한정 조건은 Context로 분류되었다.
- [ ] 재사용 후보는 candidate로만 남았다.
- [ ] 실제 발송·외부 공개는 수행하지 않았다.

## 7. 필요한 입력

파일럿 실행 전 다음 Source 중 하나가 필요하다.

- 각 학교의 현재 공식 시간표·안내
- 사용자가 확인한 비민감 테스트용 일정
- 실제 자료가 없다면 명확하게 가상임을 표시한 Source Packet

## 8. 다음 실행

1. Source Packet 확정
2. 작업 A Baseline 생성
3. Evidence Ledger 작성
4. 1회 Correction과 Readback
5. Knowledge Delta 작성
6. 작업 B에서 기존 Knowledge 선조회
7. 같은 검증 루프 실행
8. 두 Delta 비교 후 Promotion Candidate 판정

