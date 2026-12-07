# AKM-You INDEX — 워크스페이스 전체 지도
> 상태: 활성 · 최종갱신: 2026-10-28 · 다음점검: 2026-12-06
> 근거: 2026-09-01 D드라이브 포맷·백업으로 전면 개정. 상세는 하단 「정리 이력」 참조

> 규칙: 여기는 포인터만 둔다. 프로젝트 내용을 복사하는 순간 두 곳이 어긋나기 시작한다.
> 프로젝트를 다시 열어 wiki를 만들면 이 목록에 한 줄 추가한다.
> 문서 헤더 규격: 모든 AKM 문서는 제목 바로 아래에 `> 상태: · 최종갱신: · 다음점검:` 한 줄을 둔다(선택적으로 다음 줄에 `> 근거:`). 신선도를 한눈에 판단하기 위함.

## 워크스페이스 3축 (2026-09-01 포맷 이후)
| 축 | 위치 | 역할 |
|---|---|---|
| 코드 정본 | `E:\Workspace\Projects\` | 활성 개발 프로젝트 전부 (D-17) |
| 문서·지식 정본 | `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\` | AKM-You·개념층·원장·워크보드 |
| 옛 D드라이브 백업 | `G:\내 드라이브\D드라이브\` | 2026-09-01 포맷 전 스냅샷 (읽기 전용 취급) |

## 활성 프로젝트 (E:\Workspace\Projects — 2026-09-12 확인: `01_교육운영 / 02_콘텐츠제작 / 03_플랫폼개발 / 99_보관` 4개 분류 폴더로 재편됨)
| 프로젝트 | AI가 먼저 읽을 파일 | 상태 | 한 줄 설명 |
|---|---|---|---|
| YouDefine Platform | `03_플랫폼개발\youdefine-platform\CLAUDE.md` (→wiki/INDEX→wiki/knowledge/k-youdefine-platform.md, 기존 DOCS_INDEX→DECISIONS→ROADMAP은 그대로 정본) | 운영 · harness-kit 설치 2026-09-15 | 통합 플랫폼(Vercel, youdefine.kr). **첫 검수에서 DOCS_INDEX.md 자신의 경로 안내가 틀렸고 "다음 단계"가 이미 끝난 일을 가리킴 발견 — owner 확인 필요, 수정 안 함(evidence-DOCS_INDEX-2026-09-15) → 2026-09-18 owner 지시로 정정 완료(플랫폼 D-60)** |
| YouRecall | `03_플랫폼개발\YouReCall\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-yourecall.md) | **2026-09-16 owner가 GitHub에서 직접 클론, harness-kit 설치·검수 완료** | 학습 기록·복습 앱(Next.js+Supabase). 이전 "로컬 폴더 없음" 문제 해소. **첫 검수 FAIL — 앱이 실제 쓰는 `yr_*` 테이블에 접근 제한(RLS)이 걸려 있는지 저장소 파일만으로 확인 불가. 운영 Supabase 대시보드 직접 확인 시급(evidence-README-2026-09-16)** |
| 방과후 엔진 | `afterschool-engine\` (엔진 실행 = `start_engine.bat`, :8000) | 운영 · harness-kit 설치 2026-09-15(다른 세션이 먼저 완료, L4) | 5개교 방과후 서류·출결 자동화. 9/2 G백업에서 복원 |
| 콘텐츠 공방 (Own-4ch) | `02_콘텐츠제작\Own-4ch\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-own-4ch.md) | 활성 · harness-kit 설치 2026-09-15 | 내 말투 4채널 콘텐츠 워크플로. 기존 wiki/SCHEMA.md 유지. 첫 검수: `wiki/상충목록.md`(글자 수·말투 규칙이 서로 모순) FAIL — owner 결정 대기 |
| Fable 스타일 실험 + 주간 블로그 초안 자동화 | `02_콘텐츠제작\Rona-Thread\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-rona-thread.md) | 활성 · harness-kit 설치 2026-09-15 | "실전형" 응답 스타일. 기존 wiki/SCHEMA.md 유지. **첫 검수에서 `fable-prompt/.rona-skill.json`에 평문 토큰 노출 발견 — owner 확인 시급(evidence-MEMORY-2026-09-15)** |
| 강좌 포털 | `01_교육운영\edu-portal\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-edu-portal.md) | 운영 · harness-kit 설치 2026-09-15 | edu-portal-six.vercel.app. **첫 검수에서 배포용 기획서에 관리자 비밀번호가 그대로 적혀 있던 것 발견 → 즉시 제거함. 실제 운영 비밀번호였다면 지금 바꿔야 함(evidence-강좌포털기획서-2026-09-15)** |
| 스토리 팩토리 (동화 자동제작, YouDefine_Public) | `02_콘텐츠제작\YouDefine_Public\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-youdefine-public.md) | 운영 가능 · harness-kit 설치 2026-09-15 (첫 실제 프로젝트) | 동화·소설·그래픽노블·카드뉴스 자동 제작 파이프라인. 출간 1편(골목의우주선). 기존 wiki/SCHEMA.md 규칙 유지, 하네스는 그 위에. 허브·플랫폼 미연결(모듈 지도 B15) |
| 동화 재료 창고 (Brain-StoryBook) | `02_콘텐츠제작\Brain-StoryBook\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-brain-storybook.md) | 정리 전 · **harness-kit 설치 2026-09-15** | 동화 생성 프롬프트·스크립트 재료(children_story_harness·harvard_medical_story_harness) + 교육자료·원자료가 뒤섞인 폴더. 정리 계획은 `workboard/brain-storybook-cleanup-plan-2026-09.md`(미실행). HOLD: harness_registry.md가 사라진 경로(`D:\Project\gyeongnam_ai\...`, 무관 프로젝트로 제외된 곳)를 가리킴 — owner 확인 대기 |
| Real-Sales (메디스파크 랜딩) | `03_플랫폼개발\Real-Sales\` | 복원됨(2026-09-15) | `G:\내 드라이브\D드라이브\YouDefine\Real-Sales`(백업)에서 owner 요청으로 복사 — 백업 원본은 그대로 둠(이동 아님). git·zip·이미지·스크립트 전부 바이트 동일 확인. **구글독스/시트 바로가기 파일 6개(.gdoc·.gsheet)는 복사 안 됨** — 구글 드라이브 클라우드 전용 특수 파일이라 명령으로 못 옮김, 실제 문서는 구글 드라이브에 그대로 있음. owner가 탐색기에서 직접 끌어다 놓으면 됨. harness-kit 미설치 |
| Multi-platform | `02_콘텐츠제작\Multi-platform\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-multi-platform.md) | 기획 단계 · harness-kit 설치 2026-09-15 | 멀티에이전트팀 플랫폼 기획 문서 세트 + work-journal(구현됨). "개발 시작해" 전까지 코드 구현 안 함(기존 규칙 유지). 첫 검수: 문서 지도 링크 10개가 전부 `docs/` 경로 누락 FAIL — owner 확인 대기 |
| ShortsCreatorSite | `02_콘텐츠제작\ShortsCreatorSite\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-shorts-creator-site.md) | 활성 · harness-kit 설치 2026-09-15 | 쇼츠 제작 인터뷰 도구(학생 대상). 2026-09-16 owner 지시로 발견 7건 중 6건 반영(차별적 문구 제거·추천 버튼 라벨 통일·저장 초기화 버튼 추가·업로드 체크리스트에 보호자 동의·공개범위 안내 추가). **남은 것: "경남관광고 2학년 관광조리과" 학교 승인 근거 — 실제 학교명일 수 있어 owner 확인 전엔 손대지 않음** |
| VideoInterviewPlanner | `02_콘텐츠제작\VideoInterviewPlanner\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-video-interview-planner.md) | 활성 · harness-kit 설치 2026-09-15 | 영상 인터뷰 기획 도구. 2026-09-16 owner 지시로 첫 검수 발견 7건 중 6건 수정(데이터 유실·innerHTML 코드주입 위험·비율 설정 미반영·근거 없는 수치·"추천해줘" 오작동·중복 파일 정리). **남은 것**: 진행률 표시 방식(일관성 이유로 보류, owner 재확인) |
| vibe3 | `03_플랫폼개발\vibe3\CLAUDE.md` (→ wiki/INDEX → wiki/knowledge/k-vibe3.md) | 활성 · harness-kit 설치 2026-09-15 | YouDefine AI 교육랩. 첫 검수: README가 AGENTS.md 스스로 금지한 옛 경로를 안내 중이던 것 발견·정정 완료 |
| 기타 | `02_콘텐츠제작\` TStory · FunnelBrain · E-book류(Creat-EBooks) / `03_플랫폼개발\` Codex · Gpt6 / `01_교육운영\` GPters-23·24 · Open-Study · AI-Onboding / `99_보관\` 방과후 격리분 | 보관·간헐 | 2026-09-16 확인: 거의 비어 있음(이미지 몇 장·빈 폴더·압축파일뿐, 문서·코드 없음) — harness-kit 설치·검수 보류. owner 결정: "지금은 빈 폴더로 두고 나중에 필요할 때 말한다". 방과후 격리분은 별도로 이미 보관 결정된 죽은 자료라 검수 대상 아님 |

- `D:\Workspace\Projects`는 `E:\Workspace\Projects`와 같은 폴더로 연결돼 있음(2026-09-18 쓰기 테스트로 확인) — 별도 사본 아님, 한 곳만 수정하면 됨. `YD_PROJECTS`=`E:\Workspace\Projects`로 정정(2026-09-18). 방과후 엔진은 실행 중 서비스(run_engine.py :8000, control\*.ps1·바탕화면 바로가기가 루트 경로 고정)라 분류 폴더 밖 루트에 두는 유일한 예외.

## 로컬 앱 (실행 중일 때만)
| 앱 | 주소 | 정체 |
|---|---|---|
| AfterSchool Engine | `http://127.0.0.1:8000` | FastAPI 엔진 (`/health`) |
| Executive Dashboard | `http://127.0.0.1:8100` | 로컬 전용 잔여 기능(pm2 제어·폴더 열기·서류 생성 트리거). 업무보드·프로젝트·크레딧은 플랫폼 `/admin`으로 이관(D-31) |

## 옛 D드라이브 백업 지도 (G:\내 드라이브\D드라이브)
> 2026-09-01 포맷 직전 스냅샷. 현재 D:에는 `Documents`·`Workspace`만 남아 있다.

| 백업 폴더 | 원래 위치 | 메모 |
|---|---|---|
| `Project\YouDefine_Public` | D:\Project | 스토리 팩토리 (동화/소설/그래픽노블, 출간 1편) |
| `Project\Workflow-Own` `Project\Rona-Thread` | D:\Project | 콘텐츠 공방·Fable 전신 — 후속은 E:의 Own-4ch·Rona |
| `hermes` | D:\hermes | Hermes 웹 + volt 텔레그램 봇 |
| `피닉스ai` | D:\피닉스ai | Phoenix Agent 배포판. ⚠️ 키값 zip 평문 — 회전 체크리스트 재검토 대상 |
| `Summary` `automations` | D:\ | 타 세션 작업장·예약 브리핑 메모리 |
| `_archive` | D:\_archive | 07월 정리 보관분 (.env 28건은 07-23 마스킹 완료) |

## 전역 지식
| 주제 | 위치 |
|---|---|
| 이미지 생성 프롬프트 기법 | `knowledge/akm-image-prompt.md` |
| You쌤 운영 포인터 (응답 기준·작업 맥락·보안 원칙) | `knowledge/akm-operating-pointers.md` — 루트 AKM-You에서 이식 |
| 노션·옵시디언 자료관리 가이드 (도구별 역할·흐름·안티패턴) | `knowledge/akm-notion-obsidian.md` |
| 키 회전 체크리스트 (서비스별 회전 절차·진행 기록) | `knowledge/akm-key-rotation.md` |
| **전 시스템 공통 체계 표준** — 필수 5요소(하네스·루프·지식관리·AKM·독립검수)·옵시디언 강제 2규칙(상세는 akm-notion-obsidian)·적용 절차 5단계·준수 등급 L0~L4 | `knowledge/akm-system-standard.md` |

## 도구
| 도구 | 위치 | 용도 |
|---|---|---|
| 포인터 검증기 | `tools/check-pointers.ps1` | 이 INDEX의 백틱 경로 포인터가 실존하는지 자동 대조. `pwsh tools\check-pointers.ps1` 실행, 끊긴 포인터 있으면 종료코드 1. 수동 대조("인덱스-실물 대조 점검") 대체 |
| **harness-kit 설치기** | `harness-kit/install.mjs` | 어떤 프로젝트에든 하네스·루프·wiki·리뷰어 4명·/review 를 심는다. `node harness-kit\install.mjs <폴더> --project-id <id>` (멱등, 기존 CLAUDE.md·settings 보존). 사용법 `harness-kit/README.md` |
| **harness-kit 준수 검사** | `harness-kit/audit.mjs` | 17항목 → 등급 L0~L4. `node harness-kit\audit.mjs --all "E:\Workspace\Projects"`. 최근 측정 원문은 YouDefine-AI-OS `ledger/evidence-*` 부록 |
| 검증 정기실행 | `tools/scheduled-check.ps1` | 위 검증기의 스케줄러용 래퍼. **작업 스케줄러 `AKM-You-PointerCheck`가 매주 월 09:00 실행**. 이력→`tools/check-pointers.log`, 끊김 발견 시→BROKEN-POINTERS.txt 생성(생성물이라 검증 제외). 해제: `Unregister-ScheduledTask AKM-You-PointerCheck` |

## 정리 이력
- 2026-09-18: **경로 일관성 정비(owner 지시 "연결링크 모두 수정").** ① 규칙 확정: 프로젝트 = `%YD_PROJECTS%\<카테고리>\<프로젝트>`, 유일한 예외 afterschool-engine(루트). brain SYSTEM.md·AGENTS.md §12·scripts/new-project.ps1(-Category 필수, 루트는 YD_PROJECTS) 갱신 ② YD_PROJECTS 환경변수 D:→E: 정정, D:\Workspace\Projects는 E:와 같은 폴더임을 확인 ③ 옛 평면 경로 참조 수정: brain wiki/projects/creat-ebooks.md, Gpt6 README×2, youdefine-platform APPS_REGISTRY·ARCHITECTURE·DOCS_INDEX·DEPLOY·기획안 v1.0(YouRecall→03_플랫폼개발\YouReCall) — frozen 문서 변경은 플랫폼 D-60으로 기록 ④ 이력성 문서(DECISIONS 과거 행·ledger·MEMORY 09-06 줄)는 당시 기록으로 보존하고 후속 줄로 현재 경로 명시 ⑤ 예약 작업·시작프로그램·PM2 전수 점검: 옛 경로 사용 없음(Worklog 작업은 이미 새 경로)
- 2026-09-13: **전 시스템 공통 체계 표준 + harness-kit 신설.** `knowledge/akm-system-standard.md`(필수 5요소·옵시디언·적용 절차·등급) + `harness-kit/`(설정 기반 훅 5·리뷰어 4·/review·CLAUDE.md 틀·wiki 뼈대·install·audit). 스크래치 프로젝트에 설치해 훅 5개 실입력 검증, audit L2 확인. E: 활성 9개 프로젝트 첫 측정 전부 L0 → 순차 설치 대상. HOLD: 옵시디언 볼트 위치(`.obsidian` 부재), 드라이브 폴더 안 정션 취급
- 2026-09-12: 연동 점검에 따른 경로 갱신 — E:\Workspace\Projects가 `01_교육운영 / 02_콘텐츠제작 / 03_플랫폼개발 / 99_보관` + `afterschool-engine`으로 재편된 것을 실물 대조로 확인(09-06 지도는 옛 평면 경로). 활성 프로젝트 표 경로 치환. 발견 ①: 작업 스케줄러 "YouDefine AI Worklog"가 옛 경로 `E:\Workspace\Projects\youdefine-platform`을 실행해 09-08 이후 매일 실패(0x8007010B 디렉터리 없음) — 사용자가 새 경로로 재등록 필요. 발견 ②: Rona 폴더 위치 미확인. 상세는 YouDefine-AI-OS `designs/modular-system-map.md` §4
- 2026-09-06: **전면 개정 — "D 드라이브 전체 지도" → "워크스페이스 전체 지도"**
  ① 배경: 09-01 D드라이브 포맷(사전 백업 `G:\내 드라이브\D드라이브` 검증 후), 코드 정본은 E:\Workspace\Projects로 이전(플랫폼 D-17)
  ② 실물 대조: D:\Project·hermes·피닉스ai·Summary·automations·_archive 전부 소멸 확인(백업에 실존), D:에는 Documents·Workspace만 잔존, afterschool-engine은 09-02 D:\Workspace\Projects로 복원
  ③ 구조 개편: 워크스페이스 3축(E: 코드 / G: 문서 / G: D백업) + 활성 프로젝트 표(E: 기준) + 백업 지도 표로 재편. 옛 D: 경로 포인터 전부 백업 경로로 치환
  ④ 연동 메모: 플랫폼 `/admin/worklog`(D-30)가 AI 도구 세션을 매일 03시 수집 — 폴더 활동 이력은 이제 그쪽이 더 정확
- 2026-07-23: 보안 부채 전수 조사·종결 (07-20 ④ 이월 항목 해소)
  ① 아카이브 전수 조사: `D:\_archive` + `D:\Project\_archive`에서 실값 든 `.env` 28개 발견
    (Supabase service_role/anon, OpenAI·Claude·Gemini, Slack, Netlify, Google OAuth, Telegram 봇 10+)
  ② 유출 벡터 판정: 어떤 `.env`도 git 추적/푸시 안 됨 → 로컬 디스크 전용, 원격 공개 유출 없음
    (Family\.env도 git 미추적 확인)
  ③ 로컬 값 마스킹: 28개 파일의 비밀값을 `<REDACTED-20260723>`로 치환(변수명 보존, `.example` 제외).
    Telegram Bots/·Design_Bot/·Write_Bot/.env는 하드링크(동일 inode)라 1회로 3개 처리. 잔존 실값 0 검증
  ④ 회전 체크리스트 문서화: `knowledge/akm-key-rotation.md` — 서비스별 회전 절차. 실제 회전은 You쌤 콘솔 작업 대기
  ⑤ 남은 결정: 피닉스ai 키값 zip은 07-10에 "보존" 결정됨 — 회전 체크리스트에서 재검토 대상으로만 유지
- 2026-07-20: 인덱스-실물 대조 점검 (내용 변경 없이 기재 정확도만 갱신)
  ① 활성 4개 포인터 파일 전부 실존 확인, D 루트 지도 7항목 전부 실존 확인
  ② 미등재 2건 등재: hoam-drone-flyer(07-14), Folder_Creation_Rules(07-11)
  ③ gyeongnam_ai 상태 정정: "휴면 06-06" → 실제 07-13 활동. 이에 따라 두 번째 표 제목을
    "휴면 프로젝트" → "wiki 없는 폴더"로 변경 (최근 활동 폴더도 담기 때문)
  ④ 미해결 이월: `_archive\Family\.env` 여전히 존재(rotate 미실행). 추가로 `D:\_archive` 하위에
    .env 10건 이상 발견(Aiagent/yousam_agents, OpenClawData 계열) — 보안 섹션 전수 조사 필요
- 2026-07-10: D:\Project 전수 조사·아카이브 정리 3차 (상세는 백업본 `G:\내 드라이브\D드라이브\Project\AKM-You` 이전 판 참조 — 13건 보관, 빈 폴더 삭제, AKM-You 이중화 통합, .env 정리 등)

- [[knowledge-source-map]] — 전역 정본과 프로젝트 12곳의 원본 연결 지도 (2026-10-28).
