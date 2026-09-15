---
id: modular-system-map
title: 모듈 시스템 지도 — 내가 쓰는 시스템을 블록처럼 잇는 법
type: design
status: draft
version: 0.4
created: 2026-09-12
updated: 2026-09-13
owner: You쌤
semantic_role: design
scope: project
scope_id: youdefine-ai-os
authority: working
freshness: current
tags: [모듈, 연동, 통합, 지도, 허브, 포인터]
relations:
  part_of: [youdefine-ai-os]
  depends_on: [youdefine-os-design, integration-architecture, double-entry-knowledge]
  related: [case-drone-notice, harness-engineering, index]
---

# 모듈 시스템 지도

> **정의** | You쌤이 쓰는 모든 시스템을 "레고 블록(모듈)"으로 보고, 어떤 블록이 있고 어떤 규칙으로 서로 끼우는지 한 장에 적은 설계서. 상세 설계는 [[youdefine-os-design]](뼈대)과 [[integration-architecture]](연결 방식)에 있고, 여기는 그 둘을 한눈에 보는 지도다.

owner 요구(2026-09-12): "내가 사용하는 모든 시스템이 모듈 형식으로 제작되어 서로 연동되어 하나로 합쳐질 수 있으면 좋겠다."

## 1. 블록 세 가지 규칙 (이것만 지키면 합쳐진다)

| 규칙 | 쉬운 말 | 근거 문서 |
|---|---|---|
| **원본은 한 곳** | 같은 정보를 두 블록에 저장하지 않는다. 한 블록이 "진짜"를 갖고 나머지는 그걸 비추는 창이다 | [[double-entry-knowledge]] SSOT, [[integration-architecture]] §1 |
| **복사 말고 포인터** | 다른 블록의 것이 필요하면 "어디에 있다"만 적는다. 오늘(2026-09-12) 방과후엔진 월간계획서를 안내문에 쓸 때도 파일을 옮기지 않고 경로와 비민감 사실만 적었다 | CLAUDE.md §SSOT, k-doc-system 판단 30·34 |
| **끼우는 자리마다 검사 장치** | 블록과 블록이 만나는 곳에 훅·리뷰어·발송 전 대조를 둔다. 검사 없는 연결은 만들지 않는다 | [[harness-engineering]], `.claude/settings.json` 훅 4종 |

## 2. 지금 있는 블록 (2026-09-12 기준)

| # | 블록 | 하는 일 (한 줄) | 진짜(원본)가 있는 곳 | 상태 |
|---|---|---|---|---|
| B1 | **YouDefine-AI-OS** (이 폴더) | 문서·지식·규칙·원장. 시스템 전체의 "두뇌와 규칙책" | `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\` | 운영 |
| B2 | **AKM-You** | 프로젝트를 넘어 재사용하는 전역 기억(운영 포인터·워크스페이스 지도) | B1 안 `AKM-You/` (자립 모듈) | 운영 |
| B3 | **Supabase AfterSchool-Pro** | 정형 데이터 허브. 학생·수업·출결·**실행 원장(action_ledger)** | 클라우드 project `arhykgctsixmgtvntlrj` | 운영 |
| B4 | **방과후 엔진** | 5개교 서류·출결·알림장 자동 생성 (FastAPI :8000, 텔레그램 명령) | 코드 정본 `E:\Workspace\Projects\afterschool-engine\` (예약작업 "방과후엔진 자동시작"이 이 경로 실행). 산출물 원본은 별도로 `D:\Workspace\Projects\afterschool-engine\data\output\` | 운영 |
| B5 | **YouDefine Platform** | 웹 얼굴. Digital HQ·AI Worklog·CMS·SNS·`/admin` | `E:\Workspace\Projects\03_플랫폼개발\youdefine-platform\` (Vercel) | 운영 |
| B6 | **YouRecall** | 학습 기록·복습 앱 (Supabase는 B5와 같은 프로젝트) | `E:\Workspace\Projects\02_콘텐츠제작\YouRecall\` (yourecall.vercel.app) | 운영 |
| B7 | **edu-portal** | 강좌 포털 (B5가 courses.js를 읽음) | `E:\Workspace\Projects\01_교육운영\edu-portal\` (edu-portal-six.vercel.app) | 운영 |
| B8 | **콘텐츠 공방 Own-4ch** | 원본 1편 → 4채널 콘텐츠 (ContentFlow 계보) | `E:\Workspace\Projects\02_콘텐츠제작\Own-4ch\` | 활성 |
| B9 | **노션** | 사람이 보는 창·편집면 (문서 허브 사본, 수업기록 DB) | 사본 — 원본은 B1·B3 | 운영 |
| B10 | **슬랙** (#10-class 등) | 팀 알림·승인 | 채널 | 운영 |
| B11 | **텔레그램 봇** (클래스봇 등) | 명령 입력·발송 인터페이스 | 봇 — 토큰은 B13 | 운영 |
| B12 | **Claude 스킬 저장소** | 실행 절차(procedure) 27개 공식 + 검토 대기 | `C:\YouDefine-Local\skills\` (복제 금지, 포인터만) | 운영 |
| B13 | **비밀 금고** | API 키·토큰·연락처 등 값. 문서에는 변수명만 | 규칙상 `C:\YouDefine-Secrets\.env` (변수 9개). **실제로는 3곳** — ② 엔진·나이리가 읽는 `C:\YouDefine\config\.env`(변수 26개), ③ 총괄쌤 봇 `genesis_bot\.env`(OPENAI·GEMINI 사본). 모두 C드라이브 로컬(클라우드 동기화 없음)이나 규칙 1 위반 → §4-3 owner 결정 대기 | ⚠ 이원화 |
| B14 | **검사 장치** | 훅 4종(세션·동결·lint·대차) + 독립 리뷰어 4명(`/review`) | B1 `tools/hooks/`, `.claude/agents/` | 운영 |
| B15 | **동화 자동제작 = YouDefine 스토리 팩토리 (YouDefine_Public)** | 동화·소설·그래픽노블·카드뉴스 파이프라인(remix→글→이미지→저작권 체크→publish→book.pdf). 완성작 1편(골목의우주선, 출판사 유별담) + 자체 wiki. 2026-09-12 백업에서 E: 복원 | `E:\Workspace\Projects\02_콘텐츠제작\YouDefine_Public\` (백업 `G:\내 드라이브\D드라이브\Project\YouDefine_Public`) | 운영 가능 — **허브·플랫폼 미연결**. Brain-StoryBook은 이 엔진의 재료·교육 자료 폴더로 재분류 |
| B16 | **에이전트 런타임** | pm2 상주 9개: 텔레그램 봇 3(volt_class·lab·studio)·슬랙 자비스·총괄쌤(genesis)·proactive nudge·cloudflared 터널·vault_sync·genesis_handoff. 예약작업 기동 1개: **나이리(personal_bot)** — 일정·할일 텔레그램 브리핑 | `G:\내 드라이브\10_Agent_Team\yousam_agents\bots\`, `C:\Users\NAOS-02\antigravity\openclaw\genesis_bot\`, `C:\Users\NAOS-02\antigravity\openclaw\personal_bot\` | 운영 (2026-09-12: pm2 9개 중 8개 online, vault_sync 재시작 대기; 나이리 9/13 복원·dry-run 성공) |

> **이름 통일**: "나이리" = `personal_bot` 폴더 = 작업 스케줄러 "Auto_TikMail Morning/Evening Briefing" = B3 `agents` 8번째 행. 셋은 같은 것이다.
> **상태 기호**: ✅ 이어짐·동작 확인 / ⚠ 끊김·불일치 발견 / 🔧 복구 작업 중 / ⬜ 아직 안 만듦 또는 owner 결정 대기. **P0~P4**는 [[integration-architecture]] §5 자동화 로드맵 단계(P0 수동 → P1 엔진→허브 자동 → P2 노션 자동 미러 → P3 알림 자동 → P4 필드 한정 역방향).

기타(보관·실험): Rona(응답 스타일 실험), Brain-StoryBook·ShortsCreatorSite 등 — AKM-You/INDEX.md 참조. 이 지도에는 활성 연결이 생길 때 올린다.

## 3. 연결도 — 누가 누구를 보는가

```
                 ┌──────────── B14 검사 장치 (모든 화살표에 걸림) ────────────┐
                 │                                                          │
   B12 스킬 ──▶ B1 YouDefine-AI-OS (두뇌·규칙·원장 미러) ◀──── B2 AKM-You (전역 기억)
                 │  ▲                                                       
     포인터만    │  │ 실행 원장 1행 (복식 기입)                               
                 ▼  │                                                       
   B4 방과후엔진 ──▶ B3 Supabase 허브 (원본) ──┬──▶ B9 노션 (창·편집)          
        ▲            ▲                        ├──▶ B10 슬랙 (알림)            
        │            │                        └──▶ B11 텔레그램 (명령·발송)   
   B11 텔레그램 명령  B5 플랫폼 /admin (얼굴)  ◀── B6 YouRecall · B7 edu-portal
                                                                             
   B13 비밀 금고 ──(값은 여기서만)──▶ B4 · B5 · B11 · B14                      
```

- 화살표 방향 = "진짜"가 흐르는 방향. 노션·슬랙·텔레그램은 허브를 비추는 창이라 되돌아가는 화살표를 기본으로 두지 않는다 (필드 한정 역방향만 선택, [[integration-architecture]] §5 P4).
- B1과 B3의 관계: 실행 원장의 **원본은 B3(action_ledger)**, B1의 `ledger/action-ledger.md`는 #33까지 동결 미러. 지식 원장(k-문서)은 B1이 원본.

## 4. 이미 이어진 것 / 아직인 것

| 연결 | 상태 | 근거 |
|---|---|---|
| B3 허브 → B9·B10·B11 fan-out (1건 관통) | ✅ 수동 (P0) | [[integration-architecture]] §4, 2026-08-06 |
| B1 ↔ B3 실행 원장 복식 기입 | ✅ 운영 (매 작업 1행) | action_ledger #36~#51 (2026-09-13 기준), Stop 훅이 대차 검사 |
| B4 엔진 산출물 → B1 포인터 참조 | ✅ 2026-09-12 첫 사례 | `workboard/jangbok-drone-notice-source-2026-09.md`, evidence r4 |
| B2 AKM-You → B1 편입 | ✅ 2026-08-03 | k-doc-system 판단 33·34 |
| B13 금고 → 문서 변수명 참조 | ✅ 규칙 운영 | `YOUSSEM_CONTACT_PHONE` 등 |
| B4 엔진 → B3 허브 자동 INSERT | ⬜ P1 | [[integration-architecture]] §5 |
| B3 → B9 노션 자동 미러 | ⬜ P2 | 〃 |
| B3 → B10·B11 자동 알림 | ⬜ P3 | 〃 |
| B5 플랫폼 ↔ B1 문서 허브 | ⬜ 미설계 | 플랫폼 `/admin/worklog`가 AI 세션을 수집 중(AKM-You INDEX 09-06)이나 B1과의 연결 규칙 없음 |
| B8 콘텐츠 공방 ↔ B1 case-content-pipeline | ⬜ 정본 경로 HOLD | k-doc-system HOLD(ContentFlow 슬래시 명령 정본) |
| B12 스킬 ↔ B1 규칙(리뷰어·훅) | 부분 | `/review`·reviewer-*는 B1 안에, drone-notice-writer 등은 B12에 — 한 스킬이 두 곳 규칙을 따르는 기준 미명문 |
| **2026-09-12 연동 점검 결과** | | |
| B4 엔진 → B3 허브 class_sessions | ✅ 기록 흐름 확인 (34행, 최근 9/11, notion_page_id 역기입) | **HOLD 해소(9/13)**: 엔진은 `core/env.py`가 `YOUDEFINE_ENV_PATH` → 기본값 **`C:\YouDefine\config\.env`** 를 읽는다(변수 26개: SUPABASE_URL·ANON_KEY·ENGINE_SECRET·NOTION·SLACK·GOOGLE_OAUTH 등). 즉 **비밀 금고가 두 곳**(B13 `C:\YouDefine-Secrets\.env` vs 엔진 `C:\YouDefine\config\.env`) — 규칙 1 위반 후보, owner 결정 필요(§4-3) |
| B5 플랫폼 AI Worklog 수집 → B3 | ✅ **복구** (9/12 저녁, 새 기록 1건 유입 확인) | 9/8~9/12 끊겼던 원인: 작업 스케줄러가 옛 경로 `E:\Workspace\Projects\youdefine-platform`을 실행(폴더 이동 후 미갱신, 오류 0x8007010B = 폴더 없음). owner가 새 경로 `03_플랫폼개발\youdefine-platform`으로 재등록 → 성공. 아래 예약 자동화 점검표와 동일 건 |
| B5 SNS(social_posts) · CMS(contents) → B3 | ✅ (SNS 3건 발행 9/6, 콘텐츠 17건 9/7) | Own-4ch 4채널 워크플로와의 연결은 D-32 설계 단계 |
| B6 YouRecall → B3 (yr_* 22표) | ✅ 9/6 이관, 학습 세션 2건(9/10) | 회상 기록 0건 — 사용 초기 |
| B16 에이전트 → B3 agents/agent_runs | ✅ 등록 7·실행 3 (9/6) | pm2 8/9 online |
| B15 동화 자동제작 ↔ 어느 블록 | ⬜ 미연결 | 결과물이 쌓일 허브 표(예: video_projects, 7/6 1건)부터 정해야 함 |
| B2 AKM-You 지도 ↔ E: 실물 | ⚠ 낡음 → 2026-09-12 갱신 | E:가 4개 분류 폴더로 재편됐는데 09-06 지도가 옛 경로를 가리킴. Rona → 백업에서 복원(9/12) |
| **2026-09-12 예약 자동화 전수 점검 (Windows 작업 스케줄러)** | | |
| YouDefine AI Worklog (B5→B3) | ✅ 복구 (9/12) | 옛 경로 → `03_플랫폼개발` 재등록, 실행 성공 |
| YousamWeeklyBlogDraft (Rona, 일 09:00) | ⚠ 경로 복구, **claude CLI 로그인 만료** | 시험 실행 시 "Failed to authenticate" 문구가 초안으로 저장됨 → 스크립트 가드 추가, owner `claude login` 필요 |
| SyncWikiDaily (B5 위키 동기화, 07:30) | ⚠ **끊김** (result 1) | `E:\Workspace\Projects\youdefine-platform\scripts\sync-wiki-daily.cmd` 옛 경로. 새 경로 `03_플랫폼개발\...` 실존 → 재등록 필요 |
| Auto_TikMail Morning/Evening Briefing (08:00·21:00) | 🔧 **복원 중** (owner "계속 사용") | 백업에서 `C:\Users\NAOS-02\antigravity\openclaw\personal_bot\`로 복원(9/12). 구글 캘린더 토큰 갱신 성공. 스크립트가 금고 `PERSONAL_BOT_TELEGRAM_TOKEN/CHAT_ID`를 1순위로 읽도록 변경. 남은 것: owner가 금고에 텔레그램 토큰·채팅ID 입력 + 예약작업 2건 새 경로 재등록 |
| 구글 캘린더 텔레그램 브리핑 / 내일 일정 미리보기 (07:00·21:00) | ⚠ 폴더 소실 — **백업 없음** | `C:\Users\NAOS-02\.openclaw\workspace\google-calendar-briefing`는 어느 백업에도 없음. 기능(오늘/내일 일정 텔레그램 발송)은 위 personal_bot이 동일하게 수행 → 중복. 예약작업 2건 삭제 권고(owner 결정) |
| AI 트렌드 브리핑 (yousam_agents `scripts/ops/daily_ai_trend_briefing.py`, 09:00) | ⚠ **8/25 이후 중단** | 스케줄러 작업이 아니라 총괄쌤(OpenClaw) 크론 `daily-ai-trend-briefing-0900`이 실행했음(2026-06-13 로그). 현재 OpenClaw 설정에서 크론 흔적 없음 + OPENAI 키 회전 영향 → 재등록 필요. Rona 블로그 초안의 입력이라 함께 살려야 함 |
| 총괄쌤 봇(genesis_bot) `.env` OPENAI·GEMINI | ⚠ 키 회전 영향 | 봇 자체 `.env`에 키 사본 보유 → 새 키로 교체 필요 (아래 검사 결과 참조) |

### 4-2. 일정·할일 담당 점검 (2026-09-12 재확인, owner 질문 "일정·할일 담당 누구야?")

**결론: 담당 규칙 없음. 할일은 원본이 두 곳으로 갈라졌고, 일정은 브리핑 장치가 복원 중이다.** 아래는 파일·DB·작업 스케줄러를 직접 대조한 사실이다.

| 항목 | 확인한 사실 | 근거 |
|---|---|---|
| 할일 원본 ① | Supabase `board_tasks` 1행 — title "test", owner You쌤, status todo, note "exec-dashboard에서 이관", created 2026-09-06 | B3 `select * from board_tasks` |
| 할일 원본 ② | exec-dashboard(B1 `apps/exec-dashboard/server.py`)는 **로컬 `data/tasks.json`**을 읽어 `workboard/_boards/업무보드.md`로 미러. Supabase를 읽지 않음. 미러 시각 2026-08-13 22:14 | server.py L7·L20·L158-166 |
| → 판정 | 9/6 이관 후 exec-dashboard가 옛 JSON을 계속 원본으로 씀 → **SSOT 분열**(규칙 1 위반). 어느 쪽도 실제 운영 기록 없음(test 1건, tasks.json도 1건) | 규칙 §1 "원본은 한 곳" |
| 할일 원본 ③ (2026-09-13 정정) | **플랫폼 B5 `/admin/board`는 `board_tasks`를 읽고 쓴다** — `src/app/admin/(shell)/board/*.tsx`, `lib/admin/entities.ts`, 마이그레이션 `20260906_0010_exec_dashboard_port.sql`. 즉 살아 있는 할일 화면은 플랫폼이고, exec-dashboard 미러만 옛 JSON에 남아 있다. (9/12 §4-2 초안의 "플랫폼은 board_tasks 미사용" 서술은 오류) | E: 플랫폼 코드 grep 7파일 |
| 일정 원본 | 구글 캘린더. B3에는 `holidays`(7행)뿐, 일정 표 없음 | B3 list_tables |
| 일정 브리핑 | personal_bot `gcal.py`·`scheduled_briefing.py`(`C:\Users\NAOS-02\antigravity\openclaw\personal_bot\`) → 텔레그램. 작업 스케줄러 "Auto_TikMail Morning/Evening Briefing" **Ready** | §4 복원 중 행, `Get-ScheduledTask` |
| 중복 예약작업 | "구글 캘린더 텔레그램 브리핑"·"구글 캘린더 내일 일정 미리보기" 2건이 **Ready** 상태로 남아 있으나 실행 폴더 소실 → 실행 시 실패. §4 삭제 권고 미집행 | `Get-ScheduledTask`, §4 |
| 에이전트 역할 | B3 `agents` 7행에 역할 텍스트 존재: 관제 Agent(요청 분류·배분·결과 검수) · 방과후쌤(**방과후 일정**·서류·명단) · 자비스(운영 알림·**브리핑**·모니터링) · 드론쌤 · AI교육쌤 · 출판쌤 · 프로젝트쌤 | B3 `select name, role from agents` |
| → 판정 | "방과후 일정"은 방과후쌤, "브리핑"은 자비스로 부분 배정돼 있으나, **일반 일정·할일 보드를 맡는 규칙은 어디에도 없음.** B1 설계서 §5-1(총괄샘·기록샘·Hermes)에도 없음 | youdefine-os-design §5-1 |
| 규칙 충돌 (9/13 해소) | `akm-notion-obsidian` **§4 자료 흐름도**(L81)가 "표·명단·일정 관리 → 노션 DB가 원본이어도 됨"이라 적어 이 지도 B3 "정형 데이터 허브 = Supabase"와 충돌**했다**. 2026-09-13 owner 결정으로 §4 흐름도를 "정형은 Supabase, 일정은 구글 캘린더, 노션은 창"으로 개정해 해소 (9/12 초안의 "§3-1" 표기는 절 번호 오기) | AKM-You/knowledge/akm-notion-obsidian.md L81·L84-85 |

**owner 결정 (2026-09-13 "제안 순서대로 진행" — 확정) 과 집행 상태**

| 결정 항목 | 확정 내용 | 집행 |
|---|---|---|
| 할일 원본 | `board_tasks`(B3) 하나. 살아 있는 화면은 플랫폼 `/admin/board`. exec-dashboard 로컬 미러 폐기 | ✅ 9/13 — server.py `md_mirror()`가 tasks.json 미러 대신 포인터만 쓰도록 변경, `data/tasks.json` 삭제(test 1건), 업무보드.md 포인터로 재작성 |
| 할일 담당 | **관제 Agent**(배분·검수) — 사람 owner You쌤 | ✅ 9/13 — B3 `agents.role`에 "·업무보드(board_tasks) 관리" 추가 |
| 일정 원본 | 구글 캘린더. B3에 일정 표를 만들지 않음 | ✅ 현행 유지 |
| 일정·할일 **알림** 담당 | 채널로 분담 — **개인 일정·할일 브리핑 = 나이리**(personal_bot, 텔레그램), **팀·운영 알림 = 자비스**(슬랙). 9/12 초안의 "자비스 단독"은 채널 분담으로 조정 | ✅ 9/13 — B3 `agents`에 나이리 8번째 등록. ⬜ owner: 금고 토큰·채팅ID 입력, Auto_TikMail 2건 재등록 |
| 중복 예약작업 | 구글 캘린더 브리핑 2건 삭제 | ⬜ owner `Unregister-ScheduledTask` (명령 전달됨) |
| 규칙 충돌 | akm-notion-obsidian §4 흐름도 "노션 DB가 원본이어도 됨" → "정형은 Supabase, 일정은 구글 캘린더, 노션은 창" | ✅ 9/13 개정 |
| 나이리 → B3 할일 읽기 | todo.json 폐기, 나이리가 `board_tasks`를 읽어 브리핑 | 🔧 진행 중 — RLS가 admin 전용이라 엔진과 같은 secret RPC 방식 필요 (§4-3) |

### 4-3. 나이리 → 허브 할일 읽기 방식 + 비밀 금고 이원화 (2026-09-13)

- **방식**: `board_tasks` RLS는 admin 전용이라 봇이 직접 읽을 수 없다. 방과후엔진이 쓰는 것과 같은 **secret RPC** 패턴을 그대로 썼다 — 마이그레이션 `api_board_tasks_open_for_nairi`: `public.api_board_tasks_open(p_secret)` SECURITY DEFINER, `private.check_secret` 통과 시 미완료 할일만 반환. 나이리 `scheduled_briefing.py`는 `load_board_tasks()`로 이 RPC를 호출해 오늘/내일/이번 주/마감으로 나눠 브리핑한다. 실패하면 옛 `todo.json`(비어 있음)으로 조용히 대체.
- **열쇠 위치**: 나이리는 엔진과 같은 파일 `C:\YouDefine\config\.env`(SUPABASE_URL·SUPABASE_ANON_KEY·ENGINE_SECRET)를 읽는다. 값을 복사하지 않고 같은 파일을 가리키므로 비밀값 이동 없음.
- **발견 — 비밀 금고가 세 곳**: ① B13 `C:\YouDefine-Secrets\.env`(이 OS 규칙, 변수 9개) ② 엔진·나이리 `C:\YouDefine\config\.env`(변수 26개, 엔진·노션·슬랙·구글 OAuth) ③ 총괄쌤 `genesis_bot\.env`(OPENAI·GEMINI 사본, 9/12 새 키로 동기화). 세 파일 모두 C드라이브이며 클라우드 동기화 폴더 밖이라는 것까지만 확인했고, 파일 권한·백업 포함 여부는 점검하지 않았다. 규칙 1(원본은 한 곳)·doc-writing-principles §6-1("값은 C:\YouDefine-Secrets\.env에만") 위반. **owner 결정 (2026-09-13 "제안대로")**: 당장은 세 곳을 문서에 등록해 두고(이 절·§2 B13·doc-writing-principles §6-1 각주), **다음 키 회전 때 (b)로 통합** — 엔진 `YOUDEFINE_ENV_PATH`를 ①로 돌리고 26개 변수를 옮기며 ③은 ①을 읽게 한다. 그때까지 새 비밀값은 ①에만 추가한다.
- **발행 범위**: 이 §4-3과 §2 B3의 프로젝트 ref는 내부 운영 정보다. 노션 발행 사본에는 §4-3을 포함하지 않는다 (safety r1 S-03·S-04 지적, 규칙 명문화는 doc-writing-principles §6 개정 후보).

## 5. 다음에 끼울 순서 (제안, owner 결정 대기)

1. **P1 — 엔진이 허브에 직접 쓰기.** 방과후엔진이 수업·알림장을 만들 때 Supabase에 1행 INSERT. 지금은 사람이 넣는다. 이게 되면 오늘처럼 hwpx를 열어 읽지 않아도 된다.
2. **P2 — 허브가 노션에 자동 비추기.** Edge Function 또는 엔진 워커. 되돌아쓰기는 `notion_page_id`만.
3. **B5 플랫폼과 B1 문서 허브의 연결 규칙 1장.** 플랫폼이 이미 AI 세션을 모으고 있으니, 무엇을 B1 원장으로 보낼지 필드를 정한다.
4. **스킬 위치 규칙.** "이 OS 규칙(리뷰어·훅)을 따르는 스킬은 B1, 범용 절차는 B12"처럼 한 줄로 못 박는다.

### 5-1. owner 결정 (2026-09-12)

| 결정 | 내용 | 다음 행동 |
|---|---|---|
| B15 동화 자동제작 → **B5 플랫폼 CMS(contents)에 연결** | 동화 결과물(글·그림·영상)은 콘텐츠이므로 새 블록을 만들지 않고 `contents` 표 + SNS 발행 흐름에 태운다. 영상은 기존 `video_projects` 표 재사용 | ① Brain-StoryBook 폴더를 "재료(prompts·styles·templates)"와 "결과물"로 분리 ② 동화 1편 완성 시 contents에 1행(제목·줄거리·파일 위치) ③ 그 행을 social_posts 흐름에 연결. 자동화는 ②③이 손으로 한 번 통과한 뒤 |
| Rona-Thread 복원 | 백업에서 `E:\Workspace\Projects\02_콘텐츠제작\Rona-Thread`로 복원(2026-09-12). 주간 블로그 초안 자동화(`YousamWeeklyBlogDraft`, 일 09:00)가 9/7부터 옛 경로로 실패 중 → 스크립트 경로 치환 완료, 예약작업 재등록은 사용자 | B8 콘텐츠 공방과 같은 칸. 지도 §2에는 B8 행에 포함(별도 블록 아님) |

### 5-2. owner가 직접 해야 하는 것 (한 곳에 모음, 2026-09-13 기준)

| 순서 | 할 일 | 방법 | 끝난 표시 |
|---|---|---|---|
| 1 | 나이리 예약작업 2개를 새 경로로 재등록 | PowerShell: `$p='C:\Users\NAOS-02\antigravity\openclaw\personal_bot'; foreach ($x in @(@('Auto_TikMail Morning Briefing','daily'),@('Auto_TikMail Evening Briefing','tomorrow'))) { Set-ScheduledTask -TaskName $x[0] -Action (New-ScheduledTaskAction -Execute 'python' -Argument ('"{0}\scheduled_briefing.py" {1}' -f $p, $x[1]) -WorkingDirectory $p) \| Out-Null }` | 작업 인수에 `personal_bot\scheduled_briefing.py`가 보임 |
| 2 | 죽은 구글 캘린더 브리핑 작업 2개 삭제 | `Unregister-ScheduledTask -TaskName '구글 캘린더 텔레그램 브리핑' -Confirm:$false; Unregister-ScheduledTask -TaskName '구글 캘린더 내일 일정 미리보기' -Confirm:$false` | 작업 목록에서 사라짐 |
| — | **9/13 09:30 집행 결과**: 1·2·5는 owner가 관리자 PowerShell로 스크립트 실행 → 나이리 2건 새 경로(next 9/13 21:00·9/14 08:00), 캘린더 2건 삭제(잔여 0), AI 트렌드 브리핑 작업 등록(next 9/14 09:00, 실제 1회 실행 성공 — 새 OpenAI 키로 요약 생성, 9,574B 파일). 3은 Claude가 실행(online, restarts 3). 남은 것: 4(/login) | | ✅ 1·2·3·5·6 완료 |
| 3 | 총괄쌤 봇 재시작(새 키 반영) | `pm2 restart yd_genesis_bot` | ✅ 9/13 완료 |
| 4 | Claude CLI 로그인(Rona 블로그 초안용) | 터미널에서 `claude` 실행 후 `/login` | ✅ 9/13 09:30 완료 — loggedIn true. 직후 Rona 시험 실행 성공: 오늘 트렌드 브리핑(9/13)을 재료로 4,769B 초안 생성 (`drafts/blog-draft_2026-09-13.md`). **트렌드 브리핑 → 블로그 초안 연쇄가 9/1 포맷 이후 처음으로 끝까지 통과** |
| 5 | AI 트렌드 브리핑 재등록 | OpenClaw 크론 대신 **Windows 작업 스케줄러**로 전환(스크립트가 금고에서 OPENAI 키를 읽도록 9/13 수정). 1·2·5는 **관리자 권한**이 필요해 한 스크립트로 묶음: 관리자 PowerShell에서 `pwsh -NoProfile -ExecutionPolicy Bypass -File C:\YouDefine-Local\ops\fix-scheduled-tasks-20260913.ps1` | `exports/보고서/브리핑/`에 오늘 날짜 파일 |
| 6 | 비밀 금고 정본 결정 | ✅ 9/13 결정: 세 곳 등록 유지, 다음 키 회전 때 ①로 통합 (§4-3) | 완료 |

## 6. 하지 않는 것

- 4개 이상 시스템 전 필드 양방향 실시간 동기화 ([[integration-architecture]] §1 "양방향의 함정").
- 다른 블록의 파일을 이 OS로 복사해 두 번째 원본을 만드는 일.
- 검사 장치 없는 자동 발송(학부모 단톡 등). 승인 절차 뒤에만 연결.

## 7. 이 지도의 검수 기준

- 2장 블록 표의 "원본 위치"가 AKM-You/INDEX.md 워크스페이스 3축과 어긋나지 않는가.
- 4장 연결 상태가 action_ledger 최신 행과 일치하는가.
- 새 블록이나 새 연결이 생기면 이 문서 2·4장에 한 줄 추가하고 INDEX 요약을 갱신한다.

## delta 이력

| 날짜 | 유형 | 내용 | 근거 |
|---|---|---|---|
| 2026-09-12 | added | v0.1 초안 — 블록 14개·규칙 3개·연결 11건 정리. owner 요구 "모듈로 만들어 하나로" 반영 | AKM-You/INDEX.md(09-06), youdefine-os-design §5, integration-architecture §2·§5, evidence r4 |
| 2026-09-12 | modified | v0.2 — 연동 점검 결과 반영: 블록 B15(동화 자동제작, 미연결)·B16(에이전트 pm2 런타임) 추가, §4에 점검 결과 8행(엔진→허브 ✅, Worklog 수집 ⚠ 끊김, SNS·복습·에이전트 ✅, 동화 ⬜, AKM 지도 갱신). AKM-You/INDEX.md 경로 갱신과 짝 | Supabase 표별 최근 기록, pm2 jlist, schtasks, E: 실물 대조 |
| 2026-09-12 | modified | v0.2 후속(같은 버전 내) — §4 예약 자동화 전수 점검표 10행, B15를 YouDefine_Public 스토리 팩토리로 재정의, §5-1 owner 결정 2건. (다른 세션) §4-2 일정·할일 담당 점검 신설 → v0.3 | schtasks 전수, Supabase agents·board_tasks, exec-dashboard server.py |
| 2026-09-13 | modified | v0.3 정정 — §4-2 "플랫폼은 board_tasks 미사용" 오류를 바로잡음: 플랫폼 `/admin/board`가 board_tasks의 살아 있는 화면(코드 7파일). 실행 원장 후보 번호는 #40이 아니라 **#52** (현재 #51까지 기입) | E: 플랫폼 코드 grep, action_ledger max(seq) |
| 2026-09-13 | modified | v0.4 — owner 결정 4항목 집행 기록(§4-2), §4-3 신설(나이리→허브 RPC, 금고 3곳), 4각도 검수 r1([[evidence-modular-system-map-2026-09-13]]) FAIL 7·HOLD 21 정정: Worklog 행 복구로 갱신, 규칙 충돌 행 과거형·절 번호 정정, B13 3곳 표기, B4 원본 열 E:로 단일화, B16에 나이리 추가 + 이름 통일·상태 기호·P0~P4 범례, 원장 범위 #51, L144 완화 문장 삭제, 발행 범위 명시, §5-2 owner 할 일 단일 목록 | evidence r1 E-01~E-05·R-01~R-05·S-03~S-07 |
