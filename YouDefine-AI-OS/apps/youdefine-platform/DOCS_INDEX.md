# YouDefine Platform — 문서 인덱스 (DOCS_INDEX)

이 폴더의 문서 체계와 우선순위. 문서끼리 내용이 다르면 **아래 순서대로 위쪽이 이긴다.**

## 1. 정본 문서 (SSOT) — 변경은 여기에만

| 순위 | 문서 | 역할 | 언제 읽나 |
|------|------|------|-----------|
| 1 | [DECISIONS.md](DECISIONS.md) | 충돌 해결 결정 로그 + 열린 결정 | 문서 간 내용이 다를 때, 새 결정을 내릴 때 |
| 2 | [ROADMAP.md](ROADMAP.md) | Phase 0~8 범위·완료 기준 (**Phase 번호의 유일한 정본**) | "다음에 뭐 하지?" |
| 3 | [PRD.md](PRD.md) | 제품 정의, 메뉴, 기능, 완료 기준 | 기능 범위 확인 |
| 4 | [ARCHITECTURE.md](ARCHITECTURE.md) | 기술 스택, 폴더 구조, URL 맵, 인증 흐름, 외부 앱 연결 | 코드 구조·라우트 잡을 때 |
| 5 | [DATABASE.md](DATABASE.md) | 테이블·상태값·RLS | 스키마·마이그레이션 작성 |
| 6 | [APPS_REGISTRY.md](APPS_REGISTRY.md) | 앱 3개의 경로·역할·연결 방식 | 외부 앱 연결 작업 |

## 2. 참고 아카이브 — 읽기만, 수정 안 함

| 문서 | 상태 |
|------|------|
| YouDefine Platform 최종 기획안 v1.0.md | 2026-09-04 기준 정본 5개로 분해 완료. 배경·철학·전체 그림 참고용 |
| YouDefine 웹서비스 URL·권한·관리자 모듈 설계 v1.0.md | URL 목록·화면 탭 상세 참고용. `/admin/afterschool/*` 하위 라우트 등 일부는 폐기(D-03) |

## 3. 운영 규칙

1. 새 결정 → `DECISIONS.md`에 D-번호로 추가 → 해당 정본 문서 갱신. 두 곳을 같은 커밋에서 바꾼다.
2. Phase 번호는 ROADMAP.md 것만 쓴다. 다른 문서에서 Phase를 언급할 때는 "ROADMAP Phase N"으로 적는다.
3. 코드가 생기면 `README.md`가 개발자 진입점, 이 문서가 기획 진입점이 된다.
4. v1.0 아카이브 문서는 고치지 않는다. 내용이 틀렸으면 정본 문서와 DECISIONS에서만 바로잡는다.

## 4. 다음 단계

문서 정합성 정리 완료 → **ROADMAP Phase 0 (Project Bootstrap)** 진행.
