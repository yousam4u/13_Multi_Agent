---
id: decision-afterschool-engine-location-20260812
title: 방과후 엔진 실행 위치 결정
type: ledger
status: confirmed
version: 1.0
created: 2026-08-12
updated: 2026-08-12
owner: You쌤
semantic_role: evaluation
scope: project
scope_id: afterschool-engine
authority: confirmed
freshness: current
source_refs:
  - ledger-afterschool-consolidation-20260731
  - rule-afterschool-engine-storage-sync
tags: [decision, afterschool-engine, location]
---

# 방과후 엔진 실행 위치 결정

## 결정

`D:\afterschool-engine`을 현행 공식 실행 위치로 유지한다. 엔진 전체를 G드라이브로 이동하지 않는다.

## 이유

- 실행 중 동기화 충돌과 파일 잠금 위험을 줄인다.
- `.venv`, 캐시, 로그와 임시파일의 불필요한 클라우드 동기화를 막는다.
- 비밀정보와 학생 개인정보의 저장 경계를 명확히 한다.
- 코드 버전 관리는 Git, 템플릿·지식·결과 관리는 YouDefine-AI-OS가 담당한다.

## 적용 방식

- G 템플릿 정본은 로컬 캐시로 복사 후 사용한다.
- 생성과 검증은 D 로컬 작업공간에서 수행한다.
- 통과 결과와 Evidence만 G에 기록한다.
- 동기화 또는 근거 확인 실패 시 `HOLD`한다.

## 영향

- 기존 경로 재배선은 유지한다.
- 엔진 이동에 따른 서비스·스케줄러 재등록은 필요 없다.
- 향후 D 드라이브 교체 시 Git·설정 백업·G 정본으로 복구한다.

## 현재 상태

- 정책·결정 기록: 완료
- D 엔진 코드 변경: 미실행
- 사유: 현재 Codex 작업공간에 `D:\afterschool-engine`이 연결되지 않음
