# APPS_REGISTRY

YouDefine AI OS에서 관리하는 주요 앱의 공식 등록 정보.

> 현재 정본 위치는 이 폴더(`apps/youdefine-platform/`)다 — DECISIONS D-11. OS 루트 `docs/`로 옮길 때 D-11을 갱신한다.

## 1. youdefine-platform
- Name: YouDefine Platform
- Local Path: `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\youdefine-platform`
- Role: Public Website + YouDefine Control Center
- Status: Active Development
- Owner: YouDefine
- Integration Type: Core
- Auth: Supabase Auth (프로젝트 `AfterSchool-Pro` 공유, D-14)
- Deploy: Vercel, 도메인 `youdefine.kr`(구매 완료, D-17)
- Notes: 전체 서비스 통합 진입점

## 2. afterschool-engine
- Name: AfterSchool Engine
- Local Path: `E:\Workspace\Projects\afterschool-engine`
- Role: AfterSchool Operations
- Status: Active
- Integration Type: External App
- Access: Admin only
- Supabase: `AfterSchool-Pro` (arhykgctsixmgtvntlrj) — Platform과 같은 프로젝트
- Platform 진입점: `/admin/afterschool` 런처 (ROADMAP Phase 4) — 하위 라우트 없음 (D-03)
- 서브도메인: `school.youdefine.kr`(확정, D-17) — 실제 배포·DNS 연결은 아직(O-02)
- SSO/API 연계: ROADMAP Phase 8
- Notes: 코드 및 로컬 프로젝트를 YouDefine Platform 폴더로 이동하지 않음

## 3. YouRecall
- Name: YouRecall
- Local Path: `E:\Workspace\Projects\YouRecall`
- Role: Study Review Application
- Status: Active Development
- Integration Type: External App
- Access: 현재 Admin 연결, 향후 Member 기능 확장 가능
- Platform 진입점: `/admin/yourecall` 런처 (ROADMAP Phase 4), 공개 소개 `/projects/yourecall` (D-04)
- 서브도메인: `yourecall.youdefine.kr`(확정, D-17) — 실제 배포·DNS 연결은 아직(O-02)
- SSO/API 연계: ROADMAP Phase 8
- Notes: PC/Android/iOS 확장 고려

## 운영 원칙
1. 로컬 폴더 위치가 달라도 허용한다.
2. 앱 간 직접 로컬 파일 의존성을 만들지 않는다.
3. 통합은 URL, API, Auth, Event 방식으로 수행한다.
4. 각 앱은 독립적으로 빌드·테스트·배포 가능해야 한다.
5. 경로 변경 시 이 문서를 먼저 갱신한다.
