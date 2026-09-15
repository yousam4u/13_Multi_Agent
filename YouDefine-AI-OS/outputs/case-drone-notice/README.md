# outputs/case-drone-notice/

> 이 폴더는 [[case-drone-notice]](드론 알림장 자동화 사례)의 실제 산출물(알림장 본문 등)을 저장하는 곳이다.
> 문서(지식·설계·원장)가 아니므로 frontmatter를 강제하지 않는다 — 규칙은 [[doc-writing-principles]] §1-2 참조.

## 규칙

- 실행 월별로 `<YYYY-MM>/` 하위 폴더를 만든다 (예: `2026-08/`). 첫 저장 시 새로 만든다.
- 파일명은 자유(학교명·날짜 등 실무 관례를 따름).
- frontmatter를 가진 산출물(.md)은 `relations.depends_on: [case-drone-notice]`를 반드시 적는다 (2026-09-12, [[doc-writing-principles]] §1-2). txt 등 frontmatter 없는 파일은 이 폴더 위치가 관계를 대신한다.
- 여기에 파일을 저장했으면, 반드시 [[notice-log]](`ledger/notice-log.md`)의 해당 행 `산출물` 열에 정확한 경로를 남긴다 — 안 남기면 산출물과 로그가 끊어져 복식 기입 대차가 맞지 않는다.

## 현재 상태 (2026-08-03)

아직 실제 알림장 발송에 이 폴더를 쓴 적이 없다. `notice-log`에 첫 발송 행이 기록될 때 `2026-08/` 폴더도 함께 생긴다.
