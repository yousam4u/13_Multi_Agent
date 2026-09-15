---
id: ledger-afterschool-migration-20260730
title: 방과후 자산 이전 대장 (2026-07-30)
type: ledger
status: confirmed
version: 1.0
updated: 2026-08-03
owner: You쌤
tags: [원장, 이전, 아카이브]
relations:
  related: [case-afterschool-3gen, case-content-pipeline, harness-engineering, contentflow-log]
---

# 방과후 자산 이전 대장 (2026-07-30)

> 방과후 자동화 3세대 정리(P0~P3)에서 발생한 자산 이전·승격 기록. AGENTS.md의 "출처 대장" 요건 충족.

## 이전·승격 기록

| 자산 | 원출처(아카이브) | 목적지 | 상태 |
|---|---|---|---|
| ContentFlow(7플랫폼 배포) | knowledge/contentflow-command.md | [[case-content-pipeline]] | ✅ 물리 이전 완료 (명령 로드경로 재배선도 완료 — 아래 참고) |
| You쌤 페르소나 | knowledge/yousam-persona.md | knowledge/yousam-persona.md | ✅ SSOT 이전 완료 |
| 하네스 3부작 | knowledge/afterschool-harness/ | [[harness-engineering]] sources | ✅ 물리 이전 완료 |

## 사용자 확인 필요(수동)

- [x] ContentFlow 명령의 페르소나 경로를 현행 환경(`knowledge/yousam-persona.md`)으로 재배선 — 2026-08-03 완료(실행 원장 #12, `knowledge/contentflow-command.md` 스펙 사본 기준)
- [x] 아카이브 경로 갱신 — 구 xlsx·doc_gen_lib 스크립트 의존을 제거하고 [[contentflow-log]](`ledger/contentflow-log.md`)로 전환 — 2026-08-03 완료
- [x] 슬래시 명령 **정본**의 실제 내용 확인 — 2026-08-03, 사용자가 직접 붙여넣어 확인. 구 페르소나 경로·구 xlsx 아카이브 그대로였음(예상대로 미동기화 상태)
- [ ] **남음**: 갱신된 정본 텍스트를 사용자에게 파일로 전달 완료(2026-08-03) — 사용자가 실제 정본 파일에 직접 붙여넣어야 최종 반영됨. 정본의 정확한 로컬 경로는 끝내 특정하지 못함(`D:\OpenClawData\Skill`, `D:\10_Agent_Team\yousam_agents\skills` 모두 접근 실패)
- [x] 페르소나 SSOT를 knowledge/로 물리 이전할지 결정 — 이전 완료로 확정(명령 경로도 함께 수정됨)

## 관련

3세대 계보·P0~P2 보안/구조 정리는 [[case-afterschool-3gen]] 및 노션 case 문서 참조.
