---
id: akm-baseline-2026-08-12
title: AKM 적용 전 핵심 문서 Baseline
type: ledger
status: confirmed
version: 1.0
created: 2026-08-12
updated: 2026-08-12
owner: You쌤
semantic_role: evaluation
scope: youdefine-ai-os
authority: reviewed
freshness: current
tags: [AKM, baseline, ledger]
relations:
  evaluates: [index, doc-writing-principles, k-notice-writing, action-ledger, notice-log, case-drone-notice]
---

# AKM 적용 전 핵심 문서 Baseline

> 목적 | 1~3주차 AKM 규칙을 적용하기 전 관련 정본과 파일 상태를 보존하여 이후 변경·회귀·검증의 기준으로 사용한다.

## 1. 기준 경로

G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS

이 경로를 YouDefine-AI-OS의 프로젝트 SSOT로 사용한다.

## 2. 동결 방식

Google Drive에서 확인 가능한 다음 값을 Baseline Evidence로 사용한다.

- Drive file ID
- 수정 시각
- 파일 크기
- 문서 내부 status/version
- 루트 INDEX 등록 상태

Google Drive가 content hash를 제공하지 않는 파일은 hash를 임의 생성했다고 주장하지 않는다.

## 3. 핵심 문서 Baseline

| 문서 | Drive file ID | 수정 시각 UTC | 크기 | INDEX 상태 | 판정 |
|---|---|---|---:|---|---|
| INDEX.md | 1LAOFFqnVNhLX7MPdGNMbKzs8Vgiq3V2I | 2026-08-08T11:52:08.838Z | 9,172 | confirmed | FROZEN |
| rules/doc-writing-principles.md | 1GM0cpVVl6Vtv6Nn4LaLlgB3Skhqc6oEJ | 2026-08-03T09:03:59.941Z | 10,278 | confirmed | FROZEN |
| knowledge/_template.md | 1GQKY5dEL4yeB1et0GEz7pP3W-JiOrphx | 2026-07-30T17:14:33.467Z | 1,407 | confirmed | FROZEN |
| knowledge/k-notice-writing.md | 1biBokeqEvwtH-y4GCw4jJHX7fmX09qLC | 2026-08-03T07:56:25.622Z | 2,314 | draft | FROZEN |
| ledger/action-ledger.md | 1sYKI_xEHLBrI8LiGc3Ey_SfmzWQxPrYW | 2026-08-06T12:17:55.021Z | 14,528 | confirmed | FROZEN |
| ledger/notice-log.md | 1mYnvT3BAHfgTH54x-MWtqSh8ab4xvGlx | 2026-08-11T14:53:40.328Z | 1,710 | confirmed | FROZEN |
| concepts/case-drone-notice.md | 1E8Z5P8-6GWBlNOux2q8J9zHDDA_kohVj | 2026-08-03T08:53:19.870Z | 6,760 | draft | FROZEN |

## 4. 관련 폴더 Baseline

| 폴더 | Drive folder ID | 역할 | 판정 |
|---|---|---|---|
| rules | 1lJoIL8fFRv5Q9GNwNr9sMndKs3bbARKo | 전역 규칙 | 유지 |
| knowledge | 1rbewXzSaHBUbEYEGNb8_bN2q3WGS6XbQ | 프로젝트·도메인 지식 | 유지 |
| ledger | 1uhUPC4KebRwtk5EgbaaiW1vq_ERdRahN | 실행·평가 원장 | 유지 |
| concepts | 114NPzCDrFku2MVq8WlDD7XA7XC1aKLI1 | 개념·사례 | 유지 |
| outputs | 1FAcns2hxTUUKb6fPc88jdmat423ySBxi | 산출물 | 유지 |
| AKM-You | 1OJUPZgG1afIZrCWRXzd8xnJHTGDxO5-3 | 유일한 전역 지식층 | 유지·중복 생성 금지 |

## 5. 적용 전 핵심 운영 상태

- INDEX.md가 전체 MOC 역할을 수행한다.
- knowledge와 ledger가 복식 지식 축적 구조를 이룬다.
- AKM-You는 프로젝트 초월 전역 지식층이다.
- Output은 outputs에 분리된다.
- 동일 수작업·교훈 3회 반복 시 문서→절차→자동화 승격 규칙이 존재한다.
- 드론 안내문 사례와 발송 로그가 존재한다.
- Evidence Ledger, Correction Gate, Risk Tier, Correction Cap, HOLD 4필드는 공통 표준 적용 전이다.

## 6. 이번 변경 범위

신규 작성:

- rules/akm-metadata-standard.md
- rules/verification-policy.md
- ledger/akm-baseline-2026-08-12.md

이번 단계에서 변경하지 않음:

- knowledge/_template.md
- knowledge/k-notice-writing.md
- ledger/action-ledger.md
- ledger/notice-log.md
- concepts/case-drone-notice.md
- AKM-You/MEMORY.md

## 7. 다음 승인 게이트

1. knowledge/_template.md 확장
2. action-ledger의 신규 기록 규격 추가
3. Evidence Ledger·Knowledge Delta 템플릿 작성
4. 드론 안내문 2건 파일럿
5. 3회 반복 승격 규칙을 Promotion Review 시작 조건으로 변환

---

Baseline Status: FROZEN  
Frozen At: 2026-08-12  
Canonical Owner: You쌤

