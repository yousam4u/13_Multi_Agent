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
| 33 | 2026-12-11 | 경남대 평생교육원 2027-1 강좌 제안서 최종 초안 v1.0 작성 — 첨부 7개(공고문·양식·B안 hwp/pdf·실습가이드 pdf/docx·중장년 AI 실전안 pdf) 분석. 공고 30시수 기준으로 B안(12주 30시간) 채택, 중장년안(24시간, 기준 미달)은 별지로 흡수. 12-08 한컴 생성 양식 파일 위에 셀 치환+별지 4쪽 추가, validate VALID, 한컴 렌더 미실시. HOLD 7(오늘 마감·연락처·1순위 시간·수강료·이력서·증빙·렌더) | - | - | apps/★강의기획서★/2027-1_경남대_강좌제안서_최종초안_유희진.hwpx, 2026-12-11_경남대-강좌제안서-최종초안.md, INDEX.md |
| 34 | 2026-12-13 | 창원 홍보영상 30초 제작 대본 1안·2안·추가안 작성 — Muse 페이지는 로그인 필요로 미열람, 같은 폴더 docx(1~3안) 근거. narration-motion-graphic 대본 기준(초당 약 5음절, 30초≈120음절)으로 장면 5개씩 재구성·내레이션 문장 작성. 출처 없는 "334만 명"·"차로 30분" 제거. HOLD 5 | - | - | apps/지역홍보/창원홍보영상_30초_제작대본_1안-2안-추가안.md, INDEX.md |
| 35 | 2026-12-13 | 창원 홍보영상 30초 제작 대본을 docx로도 출력(가로 A4, 맑은 고딕, 표 7개: 기획안·구성안×3 + 제작 참고). md가 원본, docx는 사본. 워드 화면 렌더 미확인 | - | - | apps/지역홍보/창원홍보영상_30초_제작대본_1안-2안-추가안.docx |
| 36 | 2026-12-15 | 창원 홍보영상 60초 기획 이어서 — 「창원, 실사판 오픈월드」 콘티 이미지 9컷 생성(Sume gpt-image-2.6 low, 장당 $0.02, S8 재생성 포함 총 $0.20)·콘티 시트, 게임 UI 시안 HTML 10종(브라우저 렌더 확인, 픽셀 글꼴은 CDN), 2안 「싸워도 한 집」 삼형제(마산·창원·진해)+엄마 캐릭터 상세 설계서(외형·의상·상징색·표정 6종·영문 고정 프롬프트 블록·생성 절차) 작성. 이미지 일관성은 아직 미검증. HOLD 7 | - | - | apps/지역홍보/conti/storyboard.html, apps/지역홍보/ui/ui-mockup.html, apps/지역홍보/창원홍보영상_캐릭터설계서_삼형제와엄마.md, INDEX.md |
| 37 | 2026-12-15 | 캐릭터 설계서 v0.2 — You쌤 결정: 둘째 이름을 옛 지명(의창 등)으로 바꾸지 않고 '창원' 유지(외지 시청자 인지도). §1-4 이름 규칙 3가지(창원=둘째만 / 통합시는 엔딩에서 처음 / 서열+이름 자막) 신설, HOLD 3 해결, 선택 대사는 HOLD 4 확인 전 사용 금지로 표시, HOLD 8(통합시 정식 명칭 표기) 신설 | - | - | apps/지역홍보/창원홍보영상_캐릭터설계서_삼형제와엄마.md, INDEX.md |
| 38 | 2026-12-15 | 캐릭터 설계서 v0.3 — §9 제작용 프롬프트 추가: 네 인물 전신 기본 캐릭터(투명 배경, 2:3), 캐릭터 시트(전신 4방향+표정 6종+소품 확대, 16:9, 전신 이미지 참조), 선택 라인업. 인물 블록은 §2~5와 문자 일치 스크립트 확인. 이미지 생성은 미실시 | - | - | apps/지역홍보/창원홍보영상_캐릭터설계서_삼형제와엄마.md, INDEX.md |
| 39 | 2026-12-15 | 「싸워도 한 집」 60초 기획안(5항목+제작 방식)·구성안(8소주제, 대사 음절 점검)·30초 축약·15초 형제별 쇼츠 시리즈 작성. 형식 = 웹툰 캐릭터 애니+실사 인서트. 기존 30초 대본 문서 틀을 따름. docx 사본은 변환 도구(pandoc·python-docx) 부재로 미작성. HOLD 6 | - | - | apps/지역홍보/창원홍보영상_60초_기획안-구성안_싸워도한집.md, INDEX.md |
| 40 | 2026-12-15 | 본편 결정: 품질·효율 비교 후 「창원, 실사판 오픈월드」를 본편으로, 「싸워도 한 집」은 캐릭터 일관성 시험 후 2차 15초 쇼츠로(You쌤 동의). 오픈월드 촬영 컷 리스트 작성 — 촬영 원칙(4K·세로 크롭 대비·UI 자리 비우기·자전거도로 한정), 인원·출연·장비, 2일+예비 일정, 씬별 30컷(핵심 18, 스크립트로 개수 확인), 현장음 7종, 섭외·허가 9항목, 비상 대안. 대본 원문은 아직 파일 미저장. HOLD 6 | - | - | apps/지역홍보/창원홍보영상_60초_촬영컷리스트_오픈월드.md, INDEX.md |
| 41 | 2026-12-15 | 오픈월드 60초 대본 정본 저장 + 실제 장소 7곳(누비자·창원광장·오동동 아구찜 거리·마산어시장·저도 스카이워크·진해 흑백다방·용지호수) 웹 검색 확인. 반영: 대여를 카드→앱 QR, 로터리→창원광장, 아구찜→마산식 건아구찜, 다방→흑백다방(국가등록문화유산, UI '세이브 파일 1955'), 용지호수 야경은 분수 없이 성립(겨울 미운영 가능). 저도 겨울 10~21시·우천 불가 확인. 컷 리스트 v0.2·UI 시안 문구 동기화. 현장 사진 직접 확인·답사는 미실시. HOLD 6 | - | - | apps/지역홍보/창원홍보영상_60초_대본_오픈월드.md, apps/지역홍보/창원홍보영상_60초_촬영컷리스트_오픈월드.md, apps/지역홍보/ui/ui-mockup.html, INDEX.md |
| 42 | 2026-12-15 | 실제 촬영이 어렵다는 You쌤 판단에 따라 「오픈월드」 씬별 AI 제작 계획표 작성 — 원칙 5(장소는 실제 이미지 출발, AI 실존인물 얼굴 금지, AI 사용 표기, 공공누리 조건, 상표 미생성), 출처 P·D·G, 공통 STYLE·RIDER·AVOID 블록, S1~S9 컷별 키프레임·움직임 지시(약 22클립), S5 얼굴 없이 손+성우로 변경, 게임 UI는 편집에서 합성. 이미지·영상 생성 없음(잔액 부족, 견적 선행). HOLD 6 | - | - | apps/지역홍보/창원홍보영상_60초_AI제작계획표_오픈월드.md, INDEX.md |
| 43 | 2026-12-15 | You쌤 요청(이미지는 만들지 말고 프롬프트만): 「오픈월드」 고품질 키프레임 프롬프트집 작성 — 18컷 영어 프롬프트, 실제 장소 컷은 참조 사진 R 모드 필수·T는 시험용, 상인 손 연속성 고정(분홍 장갑·남색 앞치마), 품질 점검표 8항목. 이미지 생성 없음 | - | - | apps/지역홍보/창원홍보영상_60초_키프레임프롬프트_오픈월드.md, INDEX.md |
| 44 | 2026-12-15 | R 모드 공공 사진 후보 조사(다운로드 없음) — 한국관광콘텐츠랩: 저도 스카이워크 18장(1유형, 2020-10)·마산 어시장 3장(1유형, 2019-11)·창원 가로수길 5장(1유형, 2024-11). 공유마당: 용지호수 16장·중앙로(1유형, 한국학중앙연구원, 연도 미상), 저도 8장(CC BY 채지형 2018-12), 창원 아구찜 10장(이용조건 미표시). 창원광장 항공·흑백다방 0건. 저도 다리가 아치형임을 확인해 프롬프트 T 수정. You쌤 현지 정보로 창원광장 바깥쪽 자전거 주행 가능 → 대본 HOLD 2 해결, 컷리스트 3-1 반영 | - | - | apps/지역홍보/창원홍보영상_60초_공공사진후보_오픈월드.md, 대본·컷리스트·키프레임프롬프트, INDEX.md |
| 45 | 2026-12-15 | You쌤 기준 '2024년 이후 자료만' 적용 — 관광콘텐츠랩 창원권 사진을 촬영일로 걸러 용지호수공원 5장(2024-11 야경·분수)·창원 가로수길 5장(2024-11)만 통과(1유형). 공유마당 창작년도 2024~2026 창원·마산·진해·용지·저도 0건. 저도(2020)·어시장(2019)·아구찜(2020)은 기준 미달 → 직접 촬영으로 판정. 공공사진후보표 v0.2 | - | - | apps/지역홍보/창원홍보영상_60초_공공사진후보_오픈월드.md, INDEX.md |
| 46 | 2026-12-15 | 키프레임 프롬프트집 v0.2 — 2024년 이후 기준 최종 생성 목록 20컷(G01~G20, 뽑을 수 합 58장)과 복사용 완성 프롬프트. R 모드는 관광공사 2024-11 가로수길(97whtJ)·용지호수공원(0F7cJL) 2장만, 나머지 T. 창원광장 탑뷰→광장 바깥쪽 1인칭·뒷모습, 흑백다방 실내→커피잔·전축 클로즈업으로 변경, 계절 늦가을 통일, 공통 네거티브 1줄. 이미지 생성 없음 | - | - | apps/지역홍보/창원홍보영상_60초_키프레임프롬프트_오픈월드.md, INDEX.md |
| 47 | 2026-12-15 | 키프레임 프롬프트집 v0.3 — You쌤 요청으로 G01~G20 프롬프트와 공통 네거티브에 한글 번역 병기(생성 도구에는 영어 원문 사용, 한글은 확인용) | - | - | apps/지역홍보/창원홍보영상_60초_키프레임프롬프트_오픈월드.md |
| 48 | 2026-12-15 | 키프레임 프롬프트집 v0.4 — You쌤 요청(우리 지역 공공자전거만)으로 자전거 묘사를 실제 창원 누비자로 교체. 근거: 누비자 공식 누리집(저상 생활자전거·7단·뒤쪽 스마트락·QR/카드 대여) + 오마이뉴스 2026-04-21 창원시청 터미널 사진(흰 프레임·라임빛 흙받이·검은 철망 바구니·라임빛 U자 거치대). G01·G02·G04·G05·G06·G20 수정, 점검표·HOLD 5 추가. 대본 §7 출처 오류 수정(경남신문 1360253은 서울 따릉이 기사). AI제작계획표 8-2 수정 | - | - | apps/지역홍보/창원홍보영상_60초_키프레임프롬프트_오픈월드.md, 창원홍보영상_60초_대본_오픈월드.md, 창원홍보영상_60초_AI제작계획표_오픈월드.md, INDEX.md |
| 49 | 2026-12-15 | 「싸워도 한 집」 엔딩 문구 확정 — You쌤 결정 「마산 · 창원 · 진해 — 셋이 모여, 창원특례시」(둘째 이름 '창원'과 겹침 해소). 근거: 2010-07-01 통합 출범(창원시 설치 및 지원특례에 관한 법률), 현 공식 표기 창원특례시. 기획안 v0.2 HOLD 4·캐릭터 설계서 v0.4 HOLD 8 해결 표시 | - | - | apps/지역홍보/창원홍보영상_60초_기획안-구성안_싸워도한집.md, 창원홍보영상_캐릭터설계서_삼형제와엄마.md |
| 50 | 2026-12-15 | 캐릭터 운용 A안 확정(You쌤) — 삼형제·엄마는 본편 「창원, 실사판 오픈월드」에 넣지 않고 「싸워도 한 집」 웹툰 쇼츠 별도 시리즈로. 기획안 근거 블록과 본편 대본 근거 줄에 기록 | - | - | apps/지역홍보/창원홍보영상_60초_기획안-구성안_싸워도한집.md, 창원홍보영상_60초_대본_오픈월드.md, INDEX.md |
| 51 | 2026-12-15 | 캐릭터 설계서 v0.5 — You쌤 요청으로 둘째 창원 포인트색을 누비자 그린 #3FB37F → 누비자 라임 옐로우 #D7E04B(실제 누비자 2026-04 사진 근사값). 표·헬멧 설명·영문 블록(헬멧 3곳, 시트·라인업)·창원 자랑 장면의 자전거 묘사(흰 프레임·라임 흙받이·검은 바구니)까지 교체 | - | - | apps/지역홍보/창원홍보영상_캐릭터설계서_삼형제와엄마.md, INDEX.md |
| 52 | 2026-12-15 | 캐릭터 그림체 확정(You쌤) — 후킹 장면 웹툰형/실사형 화면 시안 비교 후 2D 웹툰형 확정. 설계서 v0.6 §1-1에 확정 표시, §8 실사 배우안은 사용 안 함으로 표시 | - | - | apps/지역홍보/창원홍보영상_캐릭터설계서_삼형제와엄마.md, INDEX.md |
