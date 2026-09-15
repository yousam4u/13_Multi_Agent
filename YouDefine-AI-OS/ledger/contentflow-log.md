---
id: contentflow-log
title: ContentFlow 콘텐츠배포 아카이브 로그
type: ledger
status: confirmed
version: 1.1
updated: 2026-08-03
owner: You쌤
relations:
  part_of: [youdefine-ai-os]
  depends_on: [double-entry-knowledge]
  related: [case-content-pipeline, doc-writing-principles]
---

# ContentFlow 콘텐츠배포 아카이브 로그

> **정의** | 이 문서는 [[case-content-pipeline]](ContentFlow)의 매 실행 결과를 추가 전용(append-only)으로
> 기록하는 실행 로그로, `/content-flow` 명령의 단계 9(아카이브 기록)가 기입하는 곳이다.

## 기입 규칙

1. ContentFlow 실행 1건 = 1행. 행은 수정·삭제하지 않는다.
2. 사실 검수·톤 검증이 "통과"가 아니면 어떤 항목이 걸렸는지 `비고`에 남긴다.
3. 실패해도 기록 자체는 남긴다 — 실패 이력도 지식이다.
4. 변환된 7플랫폼 초안을 파일로 남기는 경우, `outputs/case-content-pipeline/<YYYY-MM>/`에 저장하고 그 경로를 `산출물` 열에 적는다(문서 작성 원칙 §1-2). 채팅 출력만 하고 파일로 저장하지 않은 경우 `산출물`은 "-"로 둔다. (※ 현재 `/content-flow` 명령 정본의 단계 9는 이 로그에 메타데이터만 기입하도록 돼 있다 — 파일 저장 단계 추가는 향후 명령 갱신 시 함께 반영할 것, HOLD 아님·단순 후속 개선.)

## 로그

| 일시 | 원본제목 | 원본URL | 변환플랫폼수 | 사실검수 | 톤검증 | 산출물 | 비고 |
|---|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — | 2026-08-03 신설. 이전 실행 기록은 구 아카이브(`AfterSchool-Pro\YouSsam_통합아카이브_2026.xlsx`의 "콘텐츠배포" 시트)에 남아 있으며, 해당 경로가 이 세션에 연결되지 않아 이관하지 못했다. 필요 시 사용자가 직접 옮겨 붙일 것. |
