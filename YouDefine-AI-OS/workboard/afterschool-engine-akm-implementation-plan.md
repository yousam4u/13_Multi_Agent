---
id: workboard-afterschool-engine-akm-implementation
title: 방과후 엔진 AKM 적용 실행계획
type: workboard
status: active
version: 1.0
created: 2026-08-12
updated: 2026-08-13
owner: You쌤
semantic_role: procedure
scope: project
scope_id: afterschool-engine
authority: confirmed
freshness: current
source_refs:
  - rule-afterschool-engine-storage-sync
  - drone-notice-akm-pilot-plan
tags: [afterschool-engine, akm, implementation]
---

# 방과후 엔진 AKM 적용 실행계획

## 목표

`D:\Workspace\Projects\afterschool-engine`의 실행 안정성을 유지하면서 `YouDefine-AI-OS`의 Source·Knowledge·Evidence·Knowledge Delta 체계를 연결한다.

## 변경 경계

- 실행 코드 변경 대상: `D:\Workspace\Projects\afterschool-engine`
- 정본·정책·기록 대상: `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS`
- 기존 Supabase 정본과 G 템플릿 재배선은 유지한다.
- `action-ledger.md`는 수정하지 않는다. 실행 기록 SSOT는 Supabase `public.action_ledger`다.
- `AKM-You`는 전역 레이어로 유지하고 프로젝트 지식을 자동 병합하지 않는다.

## 단계별 실행

| 단계 | 작업 | 완료 조건 | 상태 |
|---|---|---|---|
| 0 | 엔진 파일·Git·실행 환경 읽기 전용 진단 | 구조·의존성·변경 파일·테스트 명령 확인 | PASS_WITH_NOTE |
| 1 | `runtime/template-cache`, `work`, `quarantine` 경계 적용 | 실행 중 G 정본 직접 수정 없음 | PASS_WITH_NOTE |
| 2 | Source Packet 모델과 로더 구현 | 학교별 Source가 한 객체로 고정됨 | PASS_WITH_NOTE |
| 3 | 템플릿 동기화 검증 강화 | 존재·크기·수정시각·해시 검증 | PASS |
| 4 | Risk Tier와 Evidence Ledger 연결 | Tier별 검증 기록 생성 | PASS |
| 5 | Correction Gate·Read-back·HOLD 구현 | 실패 산출물 게시 차단 | PASS |
| 6 | Knowledge Delta 기록 연결 | 작업 종료 시 프로젝트 Delta 생성 | PASS |
| 7 | 회귀 테스트 | 기존 월간 생성·스케줄러·헬스체크 정상 | PASS |
| 8 | 제한적 파일럿 | 장복초·가야초 테스트 `PASS_WITH_NOTE` 이상 | PASS |
| 9 | 운영 전환 | 최신 공식 Source + 사람 승인으로 Tier 3 통과 | PASS |

## D 경로 연결 후 첫 진단 목록

1. `AGENTS.md`, `README.md`, `pyproject.toml` 또는 requirements 파일을 읽는다.
2. `git status`, 현재 브랜치, 최근 커밋과 원격 저장소를 확인한다.
3. `core/sync_templates.py`, `core/monthly.py`, 스케줄러, API와 dashboard 경계를 확인한다.
4. `.env`는 키 이름만 확인하고 값은 출력하지 않는다.
5. Supabase 연결과 `public.action_ledger` 쓰기 경로를 확인한다.
6. 현재 테스트와 `/health` 실행 방법을 확인한다.
7. 변경 전 Baseline 결과를 동결한다.

## 완료 판정

- 기존 기능 회귀 없음
- 학교 간 Context 교차오염 0건
- 미치환 태그 0건
- G 정본 직접 덮어쓰기 0건
- 외부 게시 전 Evidence와 Verdict 존재
- Tier 3 결과는 사람 승인 없이는 게시 불가
- 실패 시 네 필드 HOLD 반환

## 현재 다음 행동

단계 0~9 완료. Supabase 중앙 정본 감사 결과는 PASS, 불일치 0건이다. 최종 Evidence는 `ledger/afterschool-engine-akm-phase9-pass-2026-08-13.md`를 참조한다. 실제 Tier 3 외부 제출은 건별 사람 승인을 계속 요구한다.












