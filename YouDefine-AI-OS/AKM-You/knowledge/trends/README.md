# AI 트렌드 브리핑 아카이브

최종갱신: 2026-09-07

Genesis Bot이 매일 07:00 KST 이후 텔레그램으로 보내는 trend_digest의 전문(全文) 보관 폴더.
텔레그램에는 요약이 가고, 이 폴더에는 출처 링크를 포함한 전체 브리핑이 남는다.

## 파일 규칙

- 파일명: `YYYY-MM-DD-trend-digest.md` (하루 1개)
- 헤더에 `최종갱신: YYYY-MM-DD` 한 줄 필수 (sync-wiki.mjs --akm 날짜 인식 규격)
- 구성: 제목 → 오늘의 핵심 3~5줄 → 출처 링크 목록(최근 14일 이내) → 제안 작업 메뉴
- 개인정보·토큰·API 키 금지 (AKM 공통 규칙)

## 소비처

- youdefine-platform `scripts/sync-wiki.mjs --akm` → 관리자 위키 `akm-you/knowledge/trends/…`로 동기화되어 통합검색에 걸린다.
