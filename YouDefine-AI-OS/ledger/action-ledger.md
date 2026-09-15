---
id: action-ledger
title: 실행 원장
type: ledger
status: confirmed
version: 1.19
updated: 2026-08-06
owner: You쌤
relations:
  part_of: [youdefine-ai-os]
  depends_on: [double-entry-knowledge]
---

# 실행 원장 (Action Ledger)

> **정의** | 이 문서는 모든 작업을 추가 전용(append-only)으로 기록하는 실행 원장으로,
> 각 행은 반드시 참조·갱신한 지식 원장(k-문서)과 연결되어야 한다.

> **⚠️ SSOT 이전 (2026-08-06):** 이 원장의 **원본은 이제 Supabase `public.action_ledger` 테이블**이다(project AfterSchool-Pro). 문서 자체가 다중 세션·구글드라이브 동기화로 기입이 덮여 유실되던 문제를 근본 해결했다 — UPDATE/DELETE는 DB 트리거로 차단되어 append-only가 강제된다(파일로는 불가능했던 하네스). 신규 기입은 테이블에 INSERT하고, 이 markdown은 사람이 읽는 **동결 아카이브·미러**로만 유지한다(#1~#33 이관 완료). 상세 설계는 [[integration-architecture]] 참조.

## 기입 규칙

1. 작업 1건 = 1행. 행은 수정·삭제하지 않는다 (append-only).
2. `참조 지식` 열에는 선조회한 k-id를, `delta` 열에는 버전 변화를 적는다.
3. 지식 갱신이 없는 작업도 `참조 지식`은 반드시 기록한다 (delta는 "-").
4. 한쪽 원장에만 기록이 있으면 대차 불일치 — 검수 실패로 처리.

## 원장

> **정합화 기록 (2026-08-04)** — 이 원장이 한때 두 분기로 갈렸다: (A) 문서·AKM 작업(#21~#25), (B) 방과후 운영 작업. 서로 다른 세션이 #23~#26을 각기 다르게 채웠고, 낡은 로컬 미러 기반 커밋이 겹치며 운영 분기(B)의 #23~#26이 파일에서 덮여 사라졌다(내용은 `ops-dashboard.html`에 보존돼 있었음). 원장은 추가 전용(기입규칙 #1)이므로 기존 #1~#25는 건드리지 않고, 사라졌던 운영 기록 4건을 ops-dashboard.html에서 복구해 아래 #26~#29로 재수록한다(날짜는 실제 발생일 2026-08-03 유지, "복구·ops 원 #NN" 표기). 재발 방지는 판단 35 참조.

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 1 | 2026-07-30 | 복식 지식 축적 구조 설계 | (최초 기입 — 선행 지식 없음) | k-doc-system v1.0 신설 | double-entry-knowledge.md, knowledge/, ledger/ |
| 2 | 2026-07-30 | harness-vs-loop 비교 문서 작성 | k-doc-system v1.0 | v1.0→v1.1 | concepts/harness-vs-loop.md |
| 3 | 2026-07-30 | llm-wiki 개념 문서 작성 (Karpathy 1차 출처 + qmd) | k-doc-system v1.1 | v1.1→v1.2 | concepts/llm-wiki.md |
| 4 | 2026-07-30 | qmd=검색엔진 확정 반영 (.md 통일, HOLD 해소) | k-doc-system v1.2 | v1.2→v1.3 | doc-writing-principles v1.2, INDEX 수정 |
| 5 | 2026-07-30 | multi-agent 개념 문서 작성 (Anthropic 공식 2편) | k-doc-system v1.3 | v1.3→v1.4 | concepts/multi-agent.md |
| 6 | 2026-07-30 | 시스템 설계서 작성 (개념층 링크 종합) | k-doc-system v1.4 | v1.4→v1.5 | designs/youdefine-os-design.md |
| 7 | 2026-07-30 | 드론 알림장 case 작성 (스킬 원본 대조, 첫 실전 검증) | k-doc-system v1.5 | v1.5→v1.6 | concepts/case-drone-notice.md |
| 8 | 2026-07-31 | 방과후 3폴더 상세분석·통합(ASP→apps/afterschool, 12_Autosystem 해체), 엔진 sync 마스터 경로 재배선+env화, dry-run·health 검증 | k-doc-system v1.6 | v1.6→v1.7 | ledger/2026-07-31_afterschool-consolidation.md, apps/afterschool/, .env(YD_FORMS_MASTER) |
| 9 | 2026-07-31 | 불필요 파일 _to_delete 격리·오래된 자산 _방과후_아카이브(13_Multi_Agent) 통합 이동 | k-doc-system v1.7 | - | _방과후_아카이브/(_to_delete, _archive_2026-06-23, assets, backups, engine-docs) |
| 10 | 2026-08-03 | 상태 정합성 정리 — 온톨로지 노드 유형 5종→7종 정정(knowledge·ledger 반영), 설계서·INDEX 상태 아이콘·버전 표기 동기화, doc-writing-principles 관계 오류(ontology-schema→ontology) 수정 | k-doc-system v1.7 | v1.7→v1.8 | concepts/ontology.md, rules/doc-writing-principles.md, designs/youdefine-os-design.md, INDEX.md |
| 11 | 2026-08-03 | 드론 알림장 case의 "다음 단계" 실행 — k-notice-writing.md·ledger/notice-log.md 신설, 검증 규칙표의 스킬 반영은 보류(별도 작업) | k-doc-system v1.8 | v1.8→v1.9 | knowledge/k-notice-writing.md, ledger/notice-log.md, concepts/case-drone-notice.md |
| 12 | 2026-08-03 | ContentFlow 경로 재배선 — 페르소나 경로를 knowledge/yousam-persona.md로 갱신, 콘텐츠배포 아카이브를 외부 xlsx에서 ledger/contentflow-log.md로 전환(슬래시 명령 정본은 연결 폴더 밖이라 수동 동기화 필요로 남김) | k-doc-system v1.9 | v1.9→v1.10 | knowledge/contentflow-command.md, ledger/contentflow-log.md, concepts/case-content-pipeline.md, ledger/2026-07-30_afterschool-migration.md |
| 13 | 2026-08-03 | 사용자가 정본 content-flow.md 실제 내용을 붙여넣어 확인(구 경로 그대로였음 — 예상 일치). 갱신본을 파일로 전달, 정본의 정확한 로컬 경로는 끝내 미확인(D:\OpenClawData\Skill, D:\10_Agent_Team\yousam_agents\skills 모두 접근 실패) | k-doc-system v1.10 | v1.10→v1.11 | concepts/case-content-pipeline.md, ledger/2026-07-30_afterschool-migration.md, content-flow-updated.md(사용자 전달) |
| 14 | 2026-08-03 | D:\OpenClawData\Claude\YouDefine이 설계에 등록된 적 없는 미확인 폴더임을 확인, 방과후 산출물 SSOT를 D:\afterschool-engine\data\output\로 설계서·INDEX에 명시. 고아 파일(hoam_2026-07_attendance.xlsx) engine의 _superseded로 이동 시도했으나 스테이징 stat 실패 — 사용자 수동 이동 필요 | k-doc-system v1.11 | v1.11→v1.12 | designs/youdefine-os-design.md, INDEX.md, knowledge/k-doc-system.md |
| 15 | 2026-08-03 | 사용자가 고아 파일을 D:\afterschool-engine\data\output\_superseded\로 직접 이동 완료. device_list_dir로 원본 폴더가 빈 것 확인, INDEX·k-doc-system HOLD 정리 | k-doc-system v1.12 | v1.12→v1.13 | INDEX.md, knowledge/k-doc-system.md |
| 16 | 2026-08-03 | 산출물 저장구조 outputs/<case-id>/<YYYY-MM>/ 신설(도메인 무관, feedback_domain_scope 교정사항 실제 반영). doc-writing-principles §1-2 규칙 추가, notice-log·contentflow-log에 산출물 열 추가, 두 case 문서·설계서 §5·INDEX에 연결 | k-doc-system v1.13 | v1.13→v1.14 | rules/doc-writing-principles.md, ledger/notice-log.md, ledger/contentflow-log.md, concepts/case-drone-notice.md, concepts/case-content-pipeline.md, designs/youdefine-os-design.md, INDEX.md, outputs/case-drone-notice/README.md, outputs/case-content-pipeline/README.md |
| 17 | 2026-08-03 | draft→confirmed 1차 승격 심사. 체크리스트(문서 작성 원칙 §5-2)+"case 검증" 실무 기준(판단28: 델타 이력 독립 재사용)+의존 일관성(판단27)을 전체 draft 문서에 적용한 결과 ontology·k-doc-system 2건만 승격. 나머지(harness-engineering 등)는 case-drone-notice·case-content-pipeline이 아직 실제로 완주하지 않아 보류 | k-doc-system v1.14 | v1.14→v1.15 | concepts/ontology.md, knowledge/k-doc-system.md, designs/youdefine-os-design.md, INDEX.md, rules/doc-writing-principles.md |
| 18 | 2026-08-03 | C:\YouDefine-Local 신설·연결(사용자 생성). D드라이브 일부 경로(D:\10_Agent_Team\yousam_agents\skills)의 반복 스테이징 실패를 우회하는 순수 로컬 경유지로 문서화 — 원본은 여전히 G:. 05_Modules 통합은 사용자가 skills 폴더를 여기로 복사해줘야 다음 단계 진행 가능 | k-doc-system v1.15 | v1.15→v1.16 | INDEX.md, designs/youdefine-os-design.md, knowledge/k-doc-system.md |
| 19 | 2026-08-03 | 사용자가 skills 폴더를 C:\YouDefine-Local로 복사, C: 경유로 읽기 성공(D드라이브 placeholder 추정 확인). README·AGENTS·POLICY·감사표 대조 결과 저장소 자체가 "복제 금지, 포인터만" 정책을 가진 걸 확인해 물리 통합 대신 INDEX·설계서에 포인터로만 등록 — 05_Modules 물리 통합 계획 철회 | k-doc-system v1.16 | v1.16→v1.17 | INDEX.md, designs/youdefine-os-design.md, knowledge/k-doc-system.md |
| 20 | 2026-08-03 | Telegram 날짜 오류 조사 과정에서 확인한 yousam_agents 생태계(Slack·Telegram·팀 허브·스킬 실행 위치) 구조를 설계서 §5-1에 채널·기능별 표로 정리. Telegram 봇 실제 실행 위치 불일치(사용자 지목 G: vs SKILL.md의 D:\Project\gyeongnam_ai) 발견, HOLD로 기록 | k-doc-system v1.17 | v1.17→v1.18 | designs/youdefine-os-design.md, knowledge/k-doc-system.md |
| 21 | 2026-08-03 | 사용자가 D:\10_Agent_Team\yousam_agents\skills가 C:\YouDefine-Local\skills로 재배치되었다고 알림. device_list_dir로 신·구 경로 대조(파일 목록·크기·mtime 완전 일치) 후 INDEX.md 앱층·설계서 §5·§5-1의 SSOT 표기를 C:로 갱신 | k-doc-system v1.18 | v1.18→v1.19 | INDEX.md, designs/youdefine-os-design.md, knowledge/k-doc-system.md |
| 22 | 2026-08-03 | 온톨로지 시스템 범위 정리(사용자 "무관 폴더 제외") — D:\Project\gyeongnam_ai를 설계서 §5-1에서 제외(배제 기록만 유지), Telegram HOLD에서도 후보 제외. AKM-You(D:\Project\AKM-You, 지식노트4+도구4)는 OS 내부로 이관 결정하고 §5·HOLD에 표기 — 파일이 D: placeholder라 device_list_dir로 목록만 확인, 사용자가 G:로 이동 후 통합 예정 | k-doc-system v1.19 | v1.19→v1.20 | designs/youdefine-os-design.md, knowledge/k-doc-system.md |
| 23 | 2026-08-03 | 두 AKM 폴더 정체 확인(사용자 README·운영포인터 붙여넣기) — D:\Workspace\Projects\youdefine-akm=AKM 프레임워크(git·7계층·어댑터, 인스턴스 gitignore), D:\Project\AKM-You=You쌤 실제 전역 지식 인스턴스(운영포인터가 구 00-90 폐기·현행 2층 명시). 이관 대상=AKM-You뿐, youdefine-akm은 포인터만. 설계서 §5 2행 분리, 판단33 신설, AKM 역할경계 HOLD 해소. 물리 이관은 나머지 파일 확보 후 진행 | k-doc-system v1.20 | v1.20→v1.21 | designs/youdefine-os-design.md, knowledge/k-doc-system.md |
| 24 | 2026-08-03 | AKM-You 이관 완료 — 사용자가 폴더를 G:\...\YouDefine-AI-OS\AKM-You\로 이동, G:서 9개 파일 전부 읽음. 자립 모듈(자체 INDEX·MEMORY·도구·헤더규격)로 편입해 스키마 안 갈아엎고 INDEX.md에 진입점 등록(판단34), 지식노트 3개에 frontmatter 비파괴 추가. 잔여: you-ssem frontmatter 보류(파일명 스테이징 이슈+G:가 더 최신), tools 예약작업(AKM-You-PointerCheck) 경로 재설정 사용자 필요, 키 회전 콘솔 대기 | k-doc-system v1.21 | v1.21→v1.22 | INDEX.md, designs/youdefine-os-design.md, knowledge/k-doc-system.md, AKM-You/knowledge/*.md(3) |
| 25 | 2026-08-03 | AKM-You/knowledge 4개 노트 파일명 영문화(노션-옵시디언→akm-notion-obsidian, 이미지생성→akm-image-prompt, 키-회전→akm-key-rotation, you-ssem→akm-operating-pointers). you-ssem 단건 재스테이징 성공해 frontmatter도 추가(24행 잔여 (a) 해소). 내부 참조 전부 갱신: AKM-You/INDEX·MEMORY, 노트 위키링크([[akm-operating-pointers]])·발행기록, OS INDEX AKM-You 섹션. 구 한글파일 4개 삭제는 사용자 몫(세션은 삭제 불가) | k-doc-system v1.22 | - | AKM-You/knowledge/akm-*.md(4), AKM-You/INDEX.md, AKM-You/MEMORY.md, INDEX.md |
| 26 | 2026-08-03 | (복구·ops 원 #23) 운영 시스템 현황 대시보드(ops-dashboard.html) 제작 — 방과후엔진·텔레그램봇플릿·ContentFlow·카카오알림장·Slack·SNS 6개 시스템 + 미해결 액션아이템 종합 | k-doc-system(당시) | - | ops-dashboard.html |
| 27 | 2026-08-03 | (복구·ops 원 #24) 방과후 엔진 api.py를 학교·출결·문서·영상 4개 라우터로 분리(P1-4, 순수 이동·경로 동일, 원본 백업 + import 테스트 통과). 엔진 재시작은 사용자 예정 | k-doc-system(당시) | - | D:\afterschool-engine api.py(4개 라우터 분리) |
| 28 | 2026-08-03 | (복구·ops 원 #25) 사용자가 구 12_Autosystem 빈 폴더 직접 삭제 완료, device_list_dir로 재확인 | k-doc-system(당시) | - | 12_Autosystem 폴더 삭제 |
| 29 | 2026-08-03 | (복구·ops 원 #26) Slack #10-class 채널 직접 조회로 Jarvis 봇 실시간 가동 확인(전날 18:00 스케줄 알림장 발행 + 2026-07-29 사용자 명령→멀티에이전트 실행→승인대기 라운드트립 이력) | k-doc-system(당시) | - | (조사·실시간 확인) |
| 30 | 2026-08-04 | 통합 대시보드(youdefine-dashboard.html) 제작 — llm-wiki-dashboard + ops-dashboard 통합. 문서 호출 관계를 force 헤어볼→층형 방향 흐름도로 개편(위→아래 의존, 호버 강조), 작업 수명주기 흐름 띠, 프로젝트 포트폴리오 6개(스토리팩토리·멀티에이전트·콘텐츠공방·Fable·방과후·OS, AKM-You/INDEX 기반) 추가. 데이터 최신화(정합화된 원장·AKM 모듈 반영). 구 대시보드 2개는 대체(삭제는 사용자) | k-doc-system v1.24 | - | youdefine-dashboard.html |
| 31 | 2026-08-04 | 사용자가 D:\Project 연결 → 프로젝트 4개 실제 산출물 폴더 직접 확인해 대시보드에 반영: 스토리팩토리 works\<작품>\(book.pdf 등)·library\, 멀티에이전트 루트 *.md·platform\, 콘텐츠공방 content-own\outputs\<날짜_주제_채널>\·강의 *.pptx, Fable drafts\blog-draft_<날짜>.md. 데스크톱 아티팩트 갱신 저장(youdefine-ai-os-dashboard) | k-doc-system v1.24 | - | youdefine-dashboard.html |
| 32 | 2026-08-06 | 4채널 연동 파일럿 관통 — 가야초 2026-08-06 세션 1건을 슈퍼베이스(class_sessions #45) → 노션 '수업기록' 미러(페이지 id를 notion_page_id에 역기입) → 슬랙 #10-class → 텔레그램 클래스봇 발송까지 5단계 실제 성공. 슈퍼베이스 AfterSchool-Pro에 6개교·학생123·출결302 이미 구축+notion_page_id 훅 확인. TELEGRAM_HOME_CHANNEL을 ~/.yousam_secrets/telegram.env에 저장(값 미기록). ※ 이 세션의 앞선 원장기입(까빡 3빈틈·개념 승격/원복)은 타 세션·구글드라이브 동기화 충돌로 유실 — 재정합 필요 | k-doc-system v1.24 | integration-architecture v0.1 신설 | designs/integration-architecture.md, INDEX.md, Supabase#45, Notion 3b4aa757, Slack ts1786008009, Telegram msg377 |
