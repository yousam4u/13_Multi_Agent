---
id: ledger-afterschool-consolidation-20260731
title: 방과후 폴더 통합·정리 대장 (2026-07-31)
type: ledger
status: confirmed
version: 1.0
updated: 2026-07-31
owner: You쌤
tags: [원장, 통합, 정리, 아카이브]
relations:
  related: [ledger-afterschool-migration-20260730, case-afterschool-3gen, youdefine-os-design]
---

# 방과후 폴더 통합·정리 대장 (2026-07-31)

> 3개 폴더(D:\afterschool-engine, After-School-Python, 12_Autosystem)를 상세 분석해
> 불필요 파일 격리·아카이브 이동·YouDefine-AI-OS 통합·엔진 경로 재배선까지 수행한 기록.

## 1. 폴더 통합 (After-School-Python + 12_Autosystem → YouDefine-AI-OS)

| 원위치 | 목적지 | 방식 | 상태 |
|---|---|---|---|
| G:\...\12_Autosystem\After-School-Python (전체) | YouDefine-AI-OS\apps\afterschool | 동일 볼륨 rename | ✅ |
| 12_Autosystem 루트 md 4종 | YouDefine-AI-OS\knowledge\afterschool-legacy | 이동 | ✅ |
| 12_Autosystem (빈 껍데기) | _to_delete\12_Autosystem-root | 격리(잔여 0건) | ✅ |

## 2. 엔진 경로 재배선 (핵심 — 살아있는 의존성)

- `core/sync_templates.py` 마스터 경로: `12_Autosystem\After-School-Python\...\template` → `13_Multi_Agent\YouDefine-AI-OS\apps\afterschool\...\template` 로 치환
- `C:\YouDefine\config\.env` 에 `YD_FORMS_MASTER=`(새 template 경로) 명시 추가 → 하드코딩 이탈, 향후 이동 시 env만 수정
- 재배선 대상: 엔진 4파일(sync_templates, README, AGENTS, STRUCTURE_AUDIT) + 앱 내부 12파일
- 검증: `python -m core.sync_templates --dry-run` → 6개 학교 템플릿 전부 탐지 ✅ / 엔진 재시작 후 `GET /health` = `{"ok":true}` ✅

## 3. 아카이브 이동 (13_Multi_Agent\_방과후_아카이브로 통합)

| 자산 | 판단 | 목적지 |
|---|---|---|
| _방과후_아카이브 (AfterSchool-Pro 포함) | 12_Autosystem 밖으로 | 13_Multi_Agent\_방과후_아카이브 |
| 12_Autosystem\_archive (2026-06-23 정리분) | 오래됐으나 보관 | _방과후_아카이브\_archive_2026-06-23 |
| ASP 대형 이미지 2종(강사프로필·카카오 PNG, 17MB) | 참조 드묾 | _방과후_아카이브\After-School-Python-assets |
| ASP backups\ (죽은 백업 3.4MB) | 보관만 | _방과후_아카이브\After-School-Python-backups |
| 엔진 주차별 README 4종 | 개발 이력 | _방과후_아카이브\engine-docs |

## 4. 불필요 파일 격리 (_to_delete — 삭제 대신 이동, 사용자 최종 확인 후 삭제)

- ASP: PowerShell 설치파일(.msi, 112MB), __pycache__, .bkit, check_data/excel/sheets 임시 스크립트 5종, template 하위 _backup_before_tag_* 2폴더, *.bak
- 엔진: _engine_err.log, _engine_out.log, 빈 .agents / .codex
- 위치: G:\내 드라이브\13_Multi_Agent\_방과후_아카이브\_to_delete\  (After-School-Python / engine / 12_Autosystem-root 로 구분)

## 5. 3역할 갱신 (통합 후)

- 실행(2세대): D:\afterschool-engine — 상시 가동, 마스터 경로만 G 신 위치로 재배선
- 정본(1세대 template): YouDefine-AI-OS\apps\afterschool\2026-학교별제출서류\template — 엔진 sync가 읽는 살아있는 의존성 (삭제 금지)
- 아카이브: 13_Multi_Agent\_방과후_아카이브 — 죽은 자산 + 삭제 대기(_to_delete)

## 남은 수동 확인

- _to_delete\ 내용 최종 확인 후 폴더째 삭제(브리지는 삭제 불가 → 사용자가 직접)
- 12_Autosystem 상위 빈 폴더 자체 삭제 여부(잔여 0건, 사용자 확인)
