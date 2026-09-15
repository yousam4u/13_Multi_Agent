---
id: afterschool-output-lifecycle
title: 방과후 엔진 산출물 생명주기 규칙
type: rule
status: confirmed
version: 1.0
created: 2026-08-13
updated: 2026-08-13
owner: You쌤
semantic_role: policy
scope: project
scope_id: afterschool-engine
authority: confirmed
freshness: current
tags: [afterschool-engine, output, readback, quarantine]
---

# 방과후 엔진 산출물 생명주기 규칙

## 고정 흐름

~~~text
runtime/work에서 생성
→ XLSX/HWPX Read-back
→ 통과: data/output 게시
→ 실패·미승인: runtime/quarantine 격리
~~~

## 불변 조건

1. 생성기는 `data/output`에 직접 쓰지 않는다.
2. 게시 대상은 반드시 `runtime/work` 아래에서 생성된 파일이어야 한다.
3. XLSX는 셀 값을 다시 읽고 HWPX는 내부 XML/TXT를 다시 읽는다.
4. 미치환 태그, 파일 손상, 학교 Context 누락, 작업경로 위반은 HOLD다.
5. Tier 3 산출물은 Read-back에 통과해도 사람 미승인이면 격리한다.
6. PASS 파일만 `data/output/YYYY-MM`으로 이동한다.
7. HOLD 파일은 `runtime/quarantine/YYYY-MM/학교명`으로 이동한다.

## 구현 참조

- `D:\Workspace\Projects\afterschool-engine\core\monthly.py`
- `D:\Workspace\Projects\afterschool-engine\core\output_gate.py`
- `D:\Workspace\Projects\afterschool-engine\tests\test_output_gate.py`
