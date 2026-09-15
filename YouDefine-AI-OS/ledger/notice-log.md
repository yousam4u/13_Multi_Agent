---
id: notice-log
title: 드론 알림장 발송 로그
type: ledger
status: reviewed
version: 1.2
updated: 2026-09-12
status_note: "2026-09-12 confirmed→reviewed 강등. depends_on 대상 k-notice-writing이 draft(재사용 delta 없음, 판단 28 미충족)라 판단 27(confirmed는 draft에 의존 불가) 위반이었음. k-notice-writing confirmed 승격 시 함께 재승격"
owner: You쌤
relations:
  part_of: [youdefine-ai-os]
  depends_on: [k-notice-writing]
  related: [doc-writing-principles]
---

# 드론 알림장 발송 로그 (Notice Log)

> **정의** | 이 문서는 드론 방과후 알림장의 발송 여부를 학교·반·날짜 단위로 추가 전용(append-only) 기록해
> 같은 알림장의 중복 발송을 차단하는 실행 로그다.

## 기입 규칙

1. 발송(또는 발송 시도) 1건 = 1행. 행은 수정·삭제하지 않는다.
2. 발송 전 [[k-notice-writing]] 판단 2에 따라 오늘 같은 학교·반 행이 이미 있는지 먼저 확인한다 — 있으면 중단하고 사용자에게 확인을 요청한다.
3. 임시 변경([[k-notice-writing]] 판단 1)이 반영된 발송이면 `비고` 열에 어떤 임시 변경을 반영했는지 적는다.
4. 검증 6항목([[case-drone-notice]] 4장)을 통과하지 못해 발송을 중단한 경우도 `발송여부`를 "중단"으로 기록한다 — 실패도 기록해야 대차가 맞는다.
5. 알림장 본문을 파일로 남기는 경우, `outputs/case-drone-notice/<YYYY-MM>/`에 저장하고 그 경로를 `산출물` 열에 적는다(문서 작성 원칙 §1-2). 본문을 발송 채널(카카오채널 등)에만 남기고 파일로 저장하지 않은 경우 `산출물`은 "-"로 둔다.

## 로그

| 날짜 | 학교 | 반 | 발송여부 | 산출물 | 비고 |
|---|---|---|---|---|---|
| — | — | — | — | — | 2026-08-03 신설. 아직 실제 발송 기록 없음 — 다음 알림장 발송부터 이 표 아래에 행을 이어 붙인다. |

