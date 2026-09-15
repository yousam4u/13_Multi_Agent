# outputs/case-content-pipeline/

> 이 폴더는 [[case-content-pipeline]](ContentFlow)의 실제 산출물(7플랫폼 변환 초안 등)을 저장하는 곳이다.
> 문서(지식·설계·원장)가 아니므로 frontmatter를 강제하지 않는다 — 규칙은 [[doc-writing-principles]] §1-2 참조.

## 규칙

- 실행 월별로 `<YYYY-MM>/` 하위 폴더를 만든다 (예: `2026-08/`). 첫 저장 시 새로 만든다.
- 파일명은 자유(원본 제목·날짜 등 실무 관례를 따름).
- 여기에 파일을 저장했으면, 반드시 [[contentflow-log]](`ledger/contentflow-log.md`)의 해당 행 `산출물` 열에 정확한 경로를 남긴다 — 안 남기면 산출물과 로그가 끊어져 복식 기입 대차가 맞지 않는다.

## 현재 상태 (2026-09-16 갱신)

이 저장소 안의 스펙 사본(`knowledge/contentflow-command.md`)은 단계 9를 "9-1 파일 저장 → 9-2 로그 기입" 순서로 갱신했다. **단, `/content-flow`의 실행 정본은 이 세션이 접근할 수 없는 폴더(`D:\OpenClawData\Skill\.claude\commands\content-flow.md`)에 있어(HOLD, [[k-doc-system]]) 아직 이 갱신이 실제 명령에는 반영되지 않았다** — 사용자가 정본 파일에 같은 내용을 수동으로 맞춰야 이 폴더에 실제로 파일이 쌓이기 시작한다. 그 전까지는 이전처럼 초안이 채팅 출력에만 남고 이 폴더는 비어 있을 수 있다.
