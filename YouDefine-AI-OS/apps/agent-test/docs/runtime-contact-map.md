# 실제 운영 접점 및 런타임 대응표

점검일: 2026-08-23

## 사용자 접점

| 접점 | 담당 런타임 | 상태 | 책임 |
| --- | --- | --- | --- |
| Slack | `yd_slack_jarvis` | online | 공식 업무 접수, 승인, 보고 |
| Telegram 총괄 | `yd_genesis_bot` | online | 빠른 지시, 총괄 라우팅 |
| Telegram 수업 | `yd_volt_class` | online | 수업·교육 업무 |
| Telegram 개발 | `yd_volt_lab` | online | 개발·실험·오류 점검 |
| Telegram 콘텐츠 | `yd_volt_studio` | online | 콘텐츠·영상·디자인 |
| 로컬 웹 | Executive Dashboard `127.0.0.1:8100` | HTTP 200 | 일정·할 일·현황 |
| 학교업무 웹/API | afterschool-engine `127.0.0.1:8000` | health 200 | 학교 서류·출결·명단 |

## 보조 런타임

| 프로세스 | 소스/작업 위치 | 책임 |
| --- | --- | --- |
| `yd_genesis_handoff` | `yousam_agents` | Genesis 이관 큐 수신 |
| `yd_vault_sync` | `yousam_agents\scripts` | 예약형 vault 동기화 |
| `youdefine_proactive_nudge` | `C:\Users\NAOS-02\antigravity\openclaw\YouDefine_Proactive_Nudge.cjs` | 선제 알림 스케줄러 |
| OpenClaw gateway | `127.0.0.1:18790` | Genesis 내부 게이트웨이 |

## PM2 정본 대응

| PM2 이름 | 실행 파일 | 정본 판정 |
| --- | --- | --- |
| `yd_slack_jarvis` | `bots\slack_jarvis\run_slack_app.py` | 중앙 정본 |
| `yd_volt_class` | `bots\volt_class\bot.py` | 중앙 정본 |
| `yd_volt_lab` | `bots\volt_lab\bot.py` | 중앙 정본 |
| `yd_volt_studio` | `bots\volt_studio\bot.py` | 중앙 정본 |
| `yd_genesis_bot` | `C:\Users\NAOS-02\antigravity\openclaw\genesis_bot\start_genesis_gateway.js` | 로컬 실행 정본 |
| `yd_genesis_handoff` | Python sidecar, cwd `yousam_agents` | 중앙 운영 보조 |
| `yd_vault_sync` | PowerShell, cwd `yousam_agents\scripts` | 중앙 운영 보조 |
| `youdefine_proactive_nudge` | 로컬 OpenClaw CJS | 로컬 실행 정본 |

## 확인 필요

- 별도 `hermes_cli.main gateway run` 프로세스 2개의 채널 소유권
- 중앙 문서에서 proactive 프로세스 이름을 `youdefine_proactive_nudge`로 통일
- Genesis Drive 정본과 로컬 실행 정본 간 동기화 방향 명시

