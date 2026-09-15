---
id: evidence-ledger-<action-id>
title: <작업명> Evidence Ledger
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
source_refs: []
relations:
  governed_by: [verification-policy]
---

# <작업명> Evidence Ledger

## 1. 작업 계약

~~~yaml
action_id:
risk_tier:
goal:
audience:
canonical_writer:
acceptance_checks: []
forbidden_scope: []
~~~

## 2. Baseline

~~~yaml
baseline:
  artifact_id:
  drive_file_id:
  version:
  modified_time:
  content_hash:
  frozen_at:
~~~

## 3. 고영향 주장

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| C-01 | | | | SUPPORT | direct_source | |

relation 값은 SUPPORT, CONTRADICT, UNSUPPORTED, INACCESSIBLE 중 하나다.

## 4. Correction Gate

| change_id | baseline fragment | Evidence-backed reason | 최소 변경 | Gate |
|---|---|---|---|---|
| | | | | PASS/REJECT |

## 5. No-degradation Readback

- [ ] 목적 적합성 유지
- [ ] 맞던 정보 유지
- [ ] 필수 항목 유지
- [ ] 새 unsupported claim 없음
- [ ] 형식·안전·범위 유지

## 6. 최종 판정

~~~yaml
quality_verdict:
correction_count:
correction_cap:
stop_condition_reached:
reason:
unresolved_items: []
~~~

## 7. HOLD

~~~yaml
hold:
  missing_evidence:
  next_single_check:
  owner_or_authority:
  resume_condition:
~~~

HOLD가 아니면 NONE으로 표시한다.

