---
id: knowledge-delta-<action-id>
title: <작업명> Knowledge Delta
type: ledger
status: candidate
version: 1.0
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: You쌤
semantic_role: evaluation
scope: task
scope_id: <action-id>
authority: working
freshness: current
relations:
  depends_on: [action-ledger]
  governed_by: [akm-metadata-standard, verification-policy]
---

# <작업명> Knowledge Delta

## 1. 연결 정보

~~~yaml
action_id:
output_ref:
evidence_ledger_ref:
used_knowledge: []
target_knowledge:
~~~

## 2. 변화 요약

~~~yaml
new_findings: []
changed_assumptions: []
project_only_conditions: []
reusable_candidates: []
unresolved_items: []
rejected_candidates: []
~~~

## 3. 범위 분류

| 항목 | semantic role | scope | 권장 위치 | 이유 |
|---|---|---|---|---|
| | knowledge/context/procedure | task/project/domain/global | knowledge 또는 AKM-You | |

## 4. 승격 후보

~~~yaml
promotion_candidate:
  rule:
  trigger_count:
  applies_when: []
  does_not_apply_when: []
  evidence: []
  falsifier:
  cross_project_reuse:
  status: candidate
~~~

## 5. 반영 판정

| 후보 | 조치 | 대상 | 판정 근거 |
|---|---|---|---|
| | reuse/modify/add/hold/reject | | |

## 6. 주의

- 이 문서가 생성됐다는 이유만으로 Knowledge가 자동 갱신되지 않는다.
- 프로젝트 한정 조건은 Context로 남긴다.
- 동일 패턴 3회는 Promotion Review를 시작할 뿐 confirmed를 보장하지 않는다.
- Evidence와 반례 검토 후 Canonical Writer 또는 승인자가 반영한다.

