---
id: action-ledger-entry-standard
title: Action Ledger 입력 계약
type: rule
status: candidate
version: 1.0
created: 2026-08-12
updated: 2026-08-12
owner: You쌤
semantic_role: procedure
scope: youdefine-ai-os
authority: reviewed
freshness: current
tags: [ledger, supabase, AKM, contract]
relations:
  governed_by: [verification-policy, akm-metadata-standard]
  applies_to: [action-ledger]
---

# Action Ledger 입력 계약

> 정의 | Supabase public.action_ledger에 신규 작업을 append-only로 기록할 때 AKM 검증·학습 정보를 함께 남기기 위한 입력 규격이다.

## 1. SSOT 원칙

1. 실행 원장의 정본은 Supabase public.action_ledger다.
2. ledger/action-ledger.md는 읽기용 동결 아카이브·미러다.
3. 신규 기록은 Supabase INSERT로만 추가한다.
4. 기존 행은 UPDATE·DELETE하지 않는다.
5. 이 문서는 입력 계약이며 실제 DB 스키마 변경 완료를 의미하지 않는다.

## 2. 기존 필수 값

- action_id 또는 행 식별자
- date
- action
- referenced_knowledge
- delta
- output_ref

## 3. AKM 확장 값

~~~yaml
akm:
  risk_tier: 0
  canonical_writer:

  used_sources: []
  used_knowledge: []
  used_context: []

  baseline:
    artifact_id:
    drive_file_id:
    version:
    modified_time:
    content_hash:
    frozen_at:

  verification:
    evidence_ledger_ref:
    correction_count: 0
    correction_cap: 0
    no_degradation: not_required
    quality_verdict:

  hold:
    missing_evidence:
    next_single_check:
    owner_or_authority:
    resume_condition:

  knowledge_delta_ref:
  learn_back_candidate:
~~~

## 4. 최소 기입 수준

| Tier | 최소 AKM 기입 |
|---|---|
| 0 | risk_tier, output_ref |
| 1 | used_knowledge, baseline, verdict |
| 2 | Source, Context, Evidence ref, correction count, verdict, Delta ref |
| 3 | Tier 2 전체 + 사람 승인 + HOLD/책임 경계 |

## 5. 하위 호환

DB 스키마를 즉시 확장할 수 없으면 기존 행 구조는 유지하고, 상세 AKM 데이터는 JSON 또는 연결 문서 참조로 저장한다.

권장 우선순위:

1. 별도 akm_payload JSONB 컬럼
2. evidence_ledger_ref와 knowledge_delta_ref 컬럼
3. DB 변경 전에는 산출물/메모 열에 참조 ID만 기록

## 6. 정합성 규칙

- used_knowledge가 있으면 해당 k-문서에 action_id를 연결한다.
- knowledge_delta_ref가 있으면 Delta 문서가 실제로 존재해야 한다.
- HOLD verdict에는 HOLD 4필드가 모두 있어야 한다.
- correction_count는 해당 Tier cap을 초과할 수 없다.
- confirmed 지식 승격은 별도 Promotion Review 기록을 요구한다.

## 7. 구현 상태

~~~yaml
architecture_status: approved
implementation_status: not_started
database_migration_required: true
~~~

DB 변경은 Supabase 스키마 확인과 마이그레이션 검토 후 별도 단계에서 수행한다.

