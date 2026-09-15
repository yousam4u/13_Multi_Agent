---
id: ai-usage-log
title: AI 활용 작업 기록
type: ledger
status: confirmed
version: 1.1
updated: 2026-08-13
owner: You쌤
relations:
  part_of: [youdefine-ai-os]
---

# AI 활용 작업 기록 (AI Usage Log)

> **정의** | 웹·데스크탑·모바일에서 AI 도구로 수행한 작업을 요약해 추가 전용(append-only)으로 기록한다.
> 웹앱/데스크탑앱 등 접속 경로를 구분해, 어떤 채널에서 어떤 작업을 했는지 나중에 추적할 수 있게 한다.

## 기입 규칙

1. 작업 1건(또는 세션 1회) = 1행. 행은 수정·삭제하지 않는다.
2. 대시보드의 "AI 활용 기록" 탭에서 수동으로 기입한다(완전 자동 감지는 아직 지원하지 않음 — 각 AI 앱이 사용 로그를 API로 공개하지 않기 때문).
3. 채널은 웹앱/데스크탑앱/모바일앱/API 중 하나로 기입한다.
4. 확인할 수 없는 대화·작업 이력은 추정하여 기록하지 않고 `[확인 필요]`로 둔다.

## 채널·도구 분류 기준

- **웹앱**: 브라우저에서 사용한 Claude(`claude.ai`), ChatGPT(`chatgpt.com`), Gemini(`gemini.google.com`)
- **데스크탑앱**: PC에 설치하여 사용한 Codex, Claude, Hermes
- **모바일앱**: 휴대전화 앱에서 사용한 Claude, ChatGPT, Gemini 및 기타 AI 앱
- **API**: 코드나 자동화에서 AI 모델을 직접 호출한 작업

## 로그

| 일시 | AI | 채널 | 작업 요약 | 비고 |
|---|---|---|---|---|
| — | — | — | 2026-08-11 신설. 아직 실제 기록 없음 — 다음 작업부터 이 표 아래에 행을 이어 붙인다. | — |
| 2026-08-11 23:53 | Claude | 웹앱 | Projects 진행률/현황 + AI활용기록 탭 추가 |  |
| 2026-08-13 | Codex | 데스크탑앱 | 방과후 엔진 AKM 단계 0~9 적용, 학교별 시간표·개학일 정본화, 산출물 Read-back 게시·격리 규칙 확정, 메인 대시보드·외부 HTTPS 접속 구성 | D:\afterschool-engine 실행, codex/akm-operation-dashboard 브랜치 푸시, 검증 41건 통과 |
| 2026-08-13 20:50 | Codex | 데스크탑앱 | 8월 그린수쿨 학교별 교구비 명단 통합 XLSX 발행 기능 구현 | 08월-유희진-교구비명단.xlsx, 학교별 시트 구성, AKM Read-back 적용 |
