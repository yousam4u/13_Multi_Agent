# YouDefine Book Studio

브랜드가 적용된 현재 앱은 `education-content-platform`입니다. 최상위 `실행.cmd`를 열어 서버를 실행하고 http://127.0.0.1:18881 에 접속하세요.

## 폴더 안내

- `education-content-platform/`: 현재 앱, 글꼴·라이브러리, 재사용 테스트 코드
- `projects/`: 교재별 원고·이미지·표지·PDF·영구 백업. 현재 작업은 `ZEP 메타버스 진로체험--8d31e7ceca9c`
- `docs/기획/`: 기획서와 콘텐츠 기획 요청문
- `docs/운영/`: 사용 방법, 보관 정책과 파일 이동 기록
- `docs/브랜드/`: 화면 색상·서체·접근성 기준
- `reports/검증/`: 검증 결과와 화면 증거
- `archive/`: 이전 앱, 실습 원본, 개발 이력, 테스트 산출물, 배포본. 자동 삭제하지 않음

기존 `ebook-auto-platform`은 `archive/이전앱/ebook-auto-platform`에 보존했습니다. 기존 최상위 실습 앱은 `archive/이전앱/바이브코딩_실습원본`에 보존했습니다.

파일 이동 명세는 `docs/운영/파일정리목록.md`, 파일별 SHA-256 기록은 `docs/운영/파일이동기록.json`을 확인하세요. 기존 교재·백업은 정리 대상에서 제외했으며 고해상도 삽화 원본 4장을 현재 프로젝트의 `이미지/원본/`에도 보존했습니다.

개발 점검은 앱 폴더에서 `node tests/regression.cjs`, `node tests/project-delete.cjs`, `node tests/variable-lessons.cjs`, `node tests/folder-autosave.cjs`, `node tests/project-files.cjs`, `node tests/reading-pdf.cjs`로 실행할 수 있습니다. AI 호출은 포함하지 않습니다.
