---
id: k-<topic-slug>
title: <주제> 판단 노트
type: knowledge
status: candidate
version: 2.0-candidate
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: You쌤

semantic_role: knowledge
scope: domain
scope_id:
authority: working
freshness: unknown
freshness_checked_at:
next_review:

source_refs: []
evidence_refs: []
applies_when: []
does_not_apply_when: []
supersedes: []
superseded_by: []

relations:
  part_of: [youdefine-ai-os]
  related: [double-entry-knowledge, akm-metadata-standard, verification-policy]

ledger: action-ledger
---

# <주제> 판단 노트

> 정의 | 이 문서는 <주제> 작업에서 Source를 근거로 확인·합성한 판단을 버전으로 축적하는 지식 원장이다.

## 1. 이번 노트가 답할 질문

- 이 지식을 다시 찾는 이유는 무엇인가?
- 누구의 어떤 업무에 적용하는가?

## 2. Source와 권위

| source_ref | Source | authority | scope | effective date | freshness | 직접 확인 위치 |
|---|---|---|---|---|---|---|
| | | | | | | |

## 3. 확인된 사실

Source에서 직접 확인한 사실만 작성한다.

1. 

## 4. 현재 유효한 판단

사실과 구분하여 재사용 가능한 합성 판단을 작성한다.

1. 

## 5. 적용 범위

### 적용되는 경우

- 

### 적용되지 않는 경우

- 

## 6. 충돌·불확실성·반례

| 항목 | 상태 | 영향 | 다음 확인 |
|---|---|---|---|
| | | | |

## 7. HOLD

HOLD가 없으면 NONE으로 쓴다.

~~~yaml
hold:
  missing_evidence:
  next_single_check:
  owner_or_authority:
  resume_condition:
~~~

## 8. Promotion Review

~~~yaml
promotion:
  trigger_count:
  cross_project_reuse:
  evidence:
  falsifier:
  reviewer:
  verdict: candidate
~~~

동일 패턴 3회는 자동 승격이 아니라 Promotion Review 개시 조건이다.

## 9. Knowledge Delta 이력

### v<이전> → v<현재> (YYYY-MM-DD, action_id)

| 분류 | 내용 | 근거·Evidence | 적용 범위 |
|---|---|---|---|
| reused | | | |
| modified | | | |
| added | | | |
| held | | | |
| rejected | | | |

## 10. 검수 체크리스트

- [ ] Source와 합성 판단을 구분했는가?
- [ ] authority와 freshness를 확인했는가?
- [ ] 프로젝트 Context를 공통 규칙으로 일반화하지 않았는가?
- [ ] applies_when과 does_not_apply_when을 기록했는가?
- [ ] HOLD에 4개 필드가 있는가?
- [ ] 단일 사례를 confirmed로 승격하지 않았는가?

