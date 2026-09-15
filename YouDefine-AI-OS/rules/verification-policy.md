---
id: verification-policy
title: 증거 기반 검증 정책
type: rule
status: confirmed
version: 1.0
created: 2026-08-12
updated: 2026-08-12
owner: You쌤
semantic_role: procedure
scope: youdefine-ai-os
authority: canonical
freshness: current
tags: [AKM, verification, quality, evidence]
relations:
  governed_by: [doc-writing-principles, akm-metadata-standard]
  applies_to: [workboard, ledger, knowledge, outputs]
---

# 증거 기반 검증 정책

> 정의 | AI 초안과 산출물을 무조건 다시 쓰지 않고, 직접 근거가 있을 때만 정본 변경을 허용하며 유한한 검증으로 종료하기 위한 정책이다.

## 1. 검증 원칙

1. 사실 검증과 편집 검토를 분리한다.
2. 정본 수정 전에 Baseline을 식별한다.
3. 초안이 아닌 Source와 결정적 검사로 주요 주장을 확인한다.
4. 직접 근거가 있는 부분만 최소 수정한다.
5. 수정 후 No-degradation Readback을 한 번 수행한다.
6. Risk Tier별 Correction Cap에 도달하면 종료한다.
7. 불충분한 근거는 추측으로 메우지 않고 HOLD로 남긴다.
8. 검증 결과를 자동으로 전역 Knowledge에 승격하지 않는다.

## 2. 검토 종류

### Editorial Review

- 문체·가독성·구성·브랜드 일관성
- 더 나은 표현 제안
- 사실 변경 권한 없음

### Evidence Verification

- 날짜·시간·수치·주체·범위·안전·권한
- Source와의 일치 여부
- Correction Gate와 품질 판정

## 3. Risk Tier

| Tier | 업무 예시 | 필수 검증 | Correction Cap | 사람 승인 |
|---|---|---|---:|---|
| 0 Quick | 비저장 아이디어·짧은 질의 | 필요한 조회만 | 0 | 없음 |
| 1 Durable | 내부 노트·SNS 초안·일반 요약 | Source·형식 확인 | 1 | 선택 |
| 2 Deep | 학부모 안내문·강의안·보고서·공개 콘텐츠 | 고영향 주장 3~5개, Evidence, Readback | 1 | 조건부 |
| 3 High-stakes | 드론 안전·계약·법률·공식 제출 | 공식 Source, Claim Ledger, 책임 경계 | 2 | 필수 |

높은 Tier는 모델 호출을 늘리는 등급이 아니라 더 직접적이고 권위 있는 Evidence를 요구하는 등급이다.

## 4. Baseline Freeze

Tier 1 이상의 Durable Output은 수정 전에 다음을 기록한다.

~~~yaml
baseline:
  artifact_id:
  drive_file_id:
  version:
  modified_time:
  content_hash:
  canonical_writer:
  frozen_at:
~~~

Drive가 hash를 제공하지 않으면 빈 값으로 두고 file ID·modified time·version을 사용한다.

## 5. Evidence 우선순위

1. 직접 읽은 공식 Source와 정확한 locator
2. 도구·환경·테스트의 결정적 출력
3. 승인된 내부 정본
4. 독립된 외부 권위 자료
5. 교차 모델·샘플 합의
6. 동일 모델의 자기비평

하위 Evidence가 상위 Evidence를 임의로 뒤집을 수 없다.

## 6. Evidence Ledger 최소 형식

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|

relation 값:

- SUPPORT
- CONTRADICT
- UNSUPPORTED
- INACCESSIBLE

## 7. Correction Gate

다음 중 하나를 직접 입증할 때만 사실·조건·수치 내용을 수정한다.

- 공식 Source와 구체적으로 충돌
- 필수 요구사항 누락
- 안전·법률·권한 경계 위반
- 결정적 테스트·파서·형식 검사 실패

다음은 내용 수정 근거가 아니다.

- 더 자연스러워 보임
- 다른 모델이 다른 표현을 제안함
- 검수자의 취향
- Source 없는 추측
- 단순 최신 파일이라는 이유

## 8. 최소 수정

Correction Gate를 통과한 조각만 수정한다. 맞는 내용·요구사항·안전 경계를 불필요하게 다시 쓰지 않는다.

## 9. No-degradation Readback

- [ ] 기존의 맞는 정보가 유지되었는가?
- [ ] 필수 항목이 사라지지 않았는가?
- [ ] 새 unsupported claim이 생기지 않았는가?
- [ ] 형식·범위·안전 경계가 유지되었는가?
- [ ] Source와 Output 사이에 새 모순이 생기지 않았는가?

새로운 중대 문제가 생기면 무한 재작성하지 않고 Cap·HOLD 정책을 적용한다.

## 10. 품질 판정

| Verdict | 의미 |
|---|---|
| PASS | 필수 기준과 Evidence를 충족 |
| PASS_WITH_NOTE | 사용 가능하지만 제한·불확실성이 남음 |
| HOLD | 결정 근거가 부족하여 승인·사용을 중단 |
| FAIL | 필수 요구·안전·형식이 중대하게 실패 |

## 11. HOLD 필수 계약

~~~yaml
quality_verdict: hold
hold:
  missing_evidence:
  next_single_check:
  owner_or_authority:
  resume_condition:
~~~

네 필드가 없는 HOLD는 허용하지 않는다.

## 12. Stop Rule

다음 중 하나면 추가 비평과 rewrite를 중단한다.

1. Correction Cap 도달
2. 필요한 직접·결정적 근거 부재
3. 수정본이 Baseline의 맞는 내용을 중대하게 악화
4. 검수자 불일치를 해소할 더 강한 Evidence 부재
5. Readback 후 새로운 중대 모순 발생
6. 검증 비용이 위험과 재사용 가치에 비해 과도

## 13. Canonical Writer

1. 한 작업에는 정본 작성자 한 명을 지정한다.
2. Reviewer·Checker·Sampler는 Evidence와 의견을 제공한다.
3. 검수 Agent가 정본을 무단으로 덮어쓰지 않는다.
4. Canonical Writer가 Gate를 통과한 최소 변경을 반영한다.

## 14. Learn Back과 승격

Action Ledger → Evaluation → Knowledge Delta → candidate → reviewed → confirmed

동일 패턴 3회는 Promotion Review 시작 조건이며 confirmed 자동 승격 조건이 아니다.

## 15. 드론 안내문 Tier 2 기본 질문

- 학교명이 모든 위치에서 일치하는가?
- 날짜·요일·시간이 공식 일정과 일치하는가?
- 해당 학교에 실제로 해당 반이 존재하는가?
- 장소가 다른 학교 자료에서 복사되지 않았는가?
- Source에 없는 준비물·비용·승인을 단정하지 않았는가?

---

Document Version: 1.0  
Review Status: confirmed  
Next Review: 드론 안내문 2건 파일럿 종료 후

