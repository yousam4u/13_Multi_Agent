---
id: afterschool-engine-akm-phase7-2026-08-13
title: 방과후 엔진 AKM 단계 7 회귀 테스트
type: evidence
status: confirmed
version: 1.0
created: 2026-08-13
updated: 2026-08-13
owner: You쌤
semantic_role: evaluation
scope: project
scope_id: afterschool-engine
authority: confirmed
freshness: current
---

# 방과후 엔진 AKM 단계 7 회귀 테스트

## 판정

PASS

## 실행 범위

- 월간 생성 및 단계 1~6 AKM 안전 경계
- FastAPI 헬스 계약과 필수 경로 등록
- APScheduler 7개 작업 및 KST 시간대
- Python 문법 검사
- 실행 중 엔진 헬스체크

## Evidence

- `python -m unittest discover -s tests -v`: 26개 PASS
- `python -m py_compile api.py scheduler.py core\monthly.py tests\test_phase7_regression.py`: PASS
- `curl.exe http://127.0.0.1:8000/health`: `{"ok":true}`
- 회귀 테스트: `D:\afterschool-engine\tests\test_phase7_regression.py`
- 실행 문서: `D:\afterschool-engine\docs\AKM_PHASE7_REGRESSION.md`

## 안전 경계

- 외부 알림 발송 없음
- 실학생 데이터 출력 없음
- 실제 백업 생성·삭제 없음
- G 템플릿 정본 수정 없음

## 다음 행동

단계 8 제한적 파일럿에서 장복초·가야초를 분리 실행하고 각각 `PASS_WITH_NOTE` 이상인지 판정한다.
