---
id: afterschool-engine-akm-phase4-20260813
title: 방과후 엔진 AKM 단계 4 Risk Tier Evidence 기록
type: ledger
status: confirmed
version: 1.0
created: 2026-08-13
updated: 2026-08-13
owner: You쌤
semantic_role: evaluation
scope: project
scope_id: afterschool-engine
authority: verified
freshness: current
source_refs:
  - verification-policy
  - evidence-ledger-template
tags: [afterschool-engine, akm, risk-tier, evidence, phase4]
---

# 방과후 엔진 AKM 단계 4 Risk Tier·Evidence Ledger 기록

## 결과

월간 서류 유형별 Risk Tier를 고정하고 Source Packet·템플릿 검증 Evidence를
작업별 로컬 Evidence Ledger로 연결했다.

## Evidence

- 구현: `D:\afterschool-engine\core\evidence_ledger.py`
- 연결: `D:\afterschool-engine\core\monthly.py`
- 로컬 보고서: `D:\afterschool-engine\docs\AKM_PHASE4_RISK_EVIDENCE.md`
- 실제 가야초 비민감 샘플: Tier 2, Claim 2건
- 전체 테스트: 16건 통과
- `/health`: 정상

## 판정

```yaml
verdict: PASS
tier_2: [월간계획서, 활동일지]
tier_3: [출석부, 강사료청구서, 수강생명단, 재료비명단]
output_gate_status: pending_phase_5
next_action: Correction Gate Read-back HOLD 구현
```

Supabase `public.action_ledger` 쓰기 경로가 아직 없으므로 이 문서를 대체 기록으로 사용한다.
`ledger/action-ledger.md`는 수정하지 않았다.

