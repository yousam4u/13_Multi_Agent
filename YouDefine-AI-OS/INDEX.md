---
id: index
title: YouDefine-AI-OS 지도
type: moc
status: confirmed
version: 2.2
updated: 2026-08-08
owner: You쌤
tags: [지도층, moc]
relations:
  has_part: [doc-writing-principles, ontology, harness-engineering, loop-engineering, youdefine-os-design]
---

# YouDefine-AI-OS 지도 (INDEX)

> **정의** | 이 문서는 YouDefine-AI-OS의 모든 문서를 층별로 안내하는 지도(MOC)로,
> 설명 없이 링크와 한 줄 요약만 담는다.

상태 표기: ✅ confirmed · 📝 draft · ⬜ 예정(미작성)

---

## 규칙 (rules/)

| 문서 | 요약 | 상태 |
|---|---|---|
| [[doc-writing-principles]] | 모든 문서가 따르는 작성·검수·보안 규칙 | ✅ |
| [[yousam-global-policy]] | 2026-09-26 사용자 합의 전역 헌장: 명세·AKM·안전·산출물 위치·도구별 적용 범위 | ✅ |
| [[verification-policy]] | 증거 기반 검증 정책 (Risk Tier·Correction Gate·Stop Rule·HOLD 계약) | ✅ |
| [[akm-metadata-standard]] | AKM 메타데이터 표준 (semantic_role·scope·authority·freshness). v1.1: authority verified·status hold·확장 관계어(§10-1) | ✅ |
| [[reviewer-output-contract]] | 독립 리뷰어 4명(evidence·safety·reader·structure)의 출력·권한·합산 계약. 실행체는 `.claude/agents/reviewer-*.md` + `/review` 스킬 | 📝 |

## 개념층 (concepts/)

### 핵심 개념

| 문서 | 요약 | 상태 |
|---|---|---|
| [[ontology]] | 개념 간 관계망을 정의하는 지식 구조 (노드 7종 + 관계어 4종) | ✅ |
| [[llm-wiki]] | AI가 검색·인용하는 원자적 문서 위키 체계 | ✅ |
| [[harness-engineering]] | AI 실행 결과를 검증·통제하는 틀을 설계하는 방법론 | ✅ |
| [[loop-engineering]] | 실행→피드백→개선 반복 구조를 설계하는 방법론 | ✅ |
| [[harness-vs-loop]] | 하네스와 루프의 역할 구분과 상호 의존 관계 | ✅ |
| [[multi-agent]] | 여러 AI 에이전트의 역할 분담과 협업 구조 | ✅ |
| [[double-entry-knowledge]] | 실행·지식 두 원장에 복식 기입해 지식을 복리로 쌓는 구조 | ✅ |
| [[youdefine-agent-guide]] | (루트 파일) 믿음직한 AI 에이전트 작성 가이드 v2.2 (Tier 3) — 설계·맥락·도구·권한·OWASP 에이전트 10대 위험·AI 윤리·법(AI기본법·EU AI Act)·평가·2026 트렌드, 템플릿 A~F, 공식 출처 19건, HOLD 5. 2026-12-08 기준. /review r1 FAIL → v2.1 수정 → r2 FAIL → v2.2 → r3 FAIL 2건(Tier 범위, related 대칭)·재시도 상한 도달로 HOLD, 사람 결정 대기 [[evidence-youdefine-agent-guide-2026-12-08-r3]] · 전역 승격 후보(AKM-You). 실행 기록 [[knowledge-delta-agent-guide-v2-2026-12-08]] | 📝 |

### 적용 사례 (case)

| 문서 | 요약 | 상태 |
|---|---|---|
| [[case-drone-notice]] | 드론 수업 알림장 자동화에 루프 구조 적용 (발송 로그·k-notice-writing 연결) | 📝 |
| [[case-content-pipeline]] | 원본 1편→7플랫폼 초안 변환 파이프라인 (ContentFlow) | 📝 |
| [[case-afterschool-3gen]] | 방과후 자동화 세대 계보(1세대 apps/afterschool → 1.5세대 AfterSchool-Pro → 2세대 afterschool-engine)와 P0~P3 정리·통합 결정(2026-07-30). 원본은 노션 case 문서, 로컬 미작성 — 4개 문서(case-content-pipeline·kakao 조사·이전·통합 대장)가 참조 중 | ⬜ |
| [[case-character-assets]] | 브랜드·캐릭터 이미지 자산 파이프라인(TOKKIZ 등) — Midjourney·Claude Chat 산출물의 저장 규칙. 2026-09-16 신설, 기존 파일 실제 위치는 HOLD | 📝 |

## 원장 (knowledge/ · ledger/) — 복식 지식 축적

| 문서 | 요약 | 상태 |
|---|---|---|
| [[action-ledger]] | 모든 작업의 추가 전용 실행 원장 (차변) | ✅ |
| [[k-doc-system]] | 문서 시스템 운영 판단 노트 (대변) | ✅ |
| knowledge/_template.md | k-문서 작성 템플릿 | ✅ |
| [[yousam-persona]] | You쌤 페르소나 SSOT (ContentFlow 로드). 2026-09-12 frontmatter 추가 | ✅ |
| [[contentflow-command]] | /content-flow 슬래시 명령 정의(procedure) — 읽기용 사본. **정본은 이제 `.claude/commands/content-flow.md`**(2026-09-16 신설, 구 D:\OpenClawData\Skill 정본은 D드라이브 초기화로 유실 확인) | ✅ |
| knowledge/afterschool-harness/ | 하네스 3부작 원전 (방과후 실증) | ✅ |
| knowledge/afterschool-legacy/ | 방과후 1세대 정리·태그치환·구조일관화 문서(구 12_Autosystem 루트) | ✅ |
| [[evidence-pilot-a-jangbok-2026-09-12]] | 파일럿 A 장복초 4각도 독립 검수 첫 실행 — FAIL (8/12 단일 검수 결과 뒤집음) + G-01 Gate 집행 기록 | 📝 |
| ledger/afterschool-engine-akm-phase9-hold-2026-08-13.md | 방과후 엔진 단계 9 HOLD 기록 — 2026-09-12 archived (PASS 기록이 대체, HOLD 4필드 부재) | archived |
| [[evidence-pilot-a-jangbok-2026-09-12-r2]] | G-01 적용 후 정식 리뷰어 4명 r2 재검수 — HOLD (FAIL 해소, Source 공백 12건) | 📝 |
| workboard/jangbok-drone-notice-source-2026-09.md | 장복초 안내문 Source — owner 확인(과목명·매주 금요일·공휴일 제외·발신자) + 방과후엔진 9월 월간계획서 포인터(수업일 3회·시간). 연락처는 변수명만 | 📝 |
| [[evidence-pilot-a-jangbok-2026-09-12-r3]] | 공식 시간표로 Source 교체 후 r3 재검수 — FAIL 2(방학 시간표 시효·본문 2벌 불일치) + HOLD 21. 편차 4건·Gate 후보 3건 | 📝 |
| [[evidence-pilot-a-jangbok-2026-09-12-r4]] | owner 확인·엔진 월간계획서 Source 추가 후 v1.5 r4 재검수 — FAIL (지난 날짜 안내·안전 고지 부재·Tier/Cap 절차 위반·구버전 병존). 안내문 사실 자체는 전부 SUPPORT | 📝 |
| [[evidence-pilot-a-jangbok-2026-09-12-r5]] | 추석 휴강·안전 문구 요구 없음 반영(v1.6) r5 재검수 — FAIL 3(사용 제한 문단 모순·안전 고지 Tier 3 해석·Tier 결정) + HOLD 16. 4명 공통 다음 확인 = 발송 예정일 | 📝 |
| workboard/gaya-drone-notice-source-2026-09.md | 가야초 안내문 Source — 공식 시간표 §가야초 + 엔진 9월 지도계획 포인터(**학교 제출 안전지도 9조항**) + 장복초 이월 규칙 | 📝 |
| [[evidence-pilot-b-gaya-2026-09-12]] | 파일럿 B 가야초 두 번째 실험 r1 (Baseline-2 v2.0, Tier 3) — FAIL 5 + HOLD 13. 안내문 사실 전부 SUPPORT(첫 검수에서). 새 FAIL은 "매주" 이월 실수 → G-13·G-14 집행 v2.1 | 📝 |
| [[evidence-pilot-a-jangbok-2026-09-12-r6]] | owner 결정 3건(목요일 발송 규칙·안전 한 줄·Tier 3) 반영 v1.7 첫 Tier 3 검수 — FAIL 2(드론 고유 위험 고지 부족·type:output 규칙 공백) + HOLD 23. 사람 승인 대기 | 📝 |
| [[k-notice-writing]] | 드론 알림장 임시 변경·중복 발송 판단 원장 (대변) | 📝 |
| [[notice-log]] | 드론 알림장 발송 로그 — 호암초·가야초·장복초 (차변). 2026-09-12 reviewed로 강등(판단 27: k-notice-writing draft 의존) | 📝 |
| [[contentflow-log]] | ContentFlow 콘텐츠배포 아카이브 로그 (차변) | ✅ |
| [[character-assets-log]] | 브랜드·캐릭터 이미지 자산 아카이브 로그 (차변). 2026-09-16 신설, 행 0건 | 📝 |
| [[ledger-afterschool-migration-20260730]] | 방과후 자산 이전 대장 (ContentFlow·하네스·페르소나) | ✅ |
| [[ledger-afterschool-consolidation-20260731]] | 방과후 3폴더 통합·정리·엔진 재배선 대장 | ✅ |
| [[k-kakao-notice-automation]] | 카카오채널 알림장 자동 발송 방식 조사 | 📝 |

## 앱층 (apps/) — 실행 코드

| 문서 | 요약 | 상태 |
|---|---|---|
| CLAUDE.md | 스키마층(llm-wiki Schema). 매 세션 자동 로드 — 세션 시작 순서·5단계 수명주기·SSOT 표·규칙 포인터·훅 목록. 규칙 원본은 rules/, 여기선 포인터만 | ✅ |
| .claude/settings.json + tools/hooks/ | 하네스 검증 장치 4종 — 2026-09-14부터 `AKM-You/harness-kit` 설치본(설정 `harness.config.json`, 갱신은 `install.mjs --force`). node 단독, 플러그인 무의존: SessionStart 요약, PreToolUse 동결파일 차단, PostToolUse md lint(frontmatter·관계·링크·판단27·산출물 depends_on), Stop 대차 검사. `node tools/hooks/lint-md.mjs --all`로 전체 점검 | ✅ |
| .claude/agents/reviewer-*.md + .claude/skills/review/ | 독립 리뷰어 4명과 `/review` 오케스트레이터 — harness-kit 설치본(문서·코드 겸용). 계약은 [[reviewer-output-contract]] | ✅ |
| apps/★강의기획서★/ | 강좌 제안서 작업 폴더. 2026-12-08 경남대 평생교육원 2027-1학기 AI 강좌 시장조사 v0.3(draft, 출처 27·HOLD 9, 경남대 기존 AI 입문 강좌 정정 반영) + 강좌 제안서 초안 v0.3(AI+캔바 작품 5종, 경남대 AI 입문 강좌의 다음 단계, 12주 30시간, HOLD 4 — 신청자격 해소) + 한글 양식 채움본(hwpx, 5쪽) + 예시 작품집(html, AI+캔바 버전) + 강사 경력 점검표. 2026-12-11 최종 초안 v1.0(가게 정보표 B안 뼈대 + 중장년 AI 실전안 별지 흡수, 한글 양식+별지 4쪽, HOLD 7) 추가. 독립 검수(/review) 미실시. 실행 기록 [[knowledge-delta-kyungnam-cce-market-research-2026-12-08]] | ⬜ |
| apps/지역홍보/ | 지역(창원) 홍보영상 기획 폴더. 2026-12-13 30초 제작 대본 1안(마산 10끼)·2안(진해군항제 팁)·추가안(소사마을) 기획안+구성안(내레이션 실제 문장) — 창원홍보영상_30초_제작대본_1안-2안-추가안.md (draft, docx 사본 동봉, 근거=같은 폴더 docx, Muse 원본 미확인, HOLD 5). 2026-12-15 60초 「창원, 실사판 오픈월드」 콘티 9컷(conti/storyboard.html)·게임 UI 시안(ui/ui-mockup.html)·캐릭터 설계서(창원홍보영상_캐릭터설계서_삼형제와엄마.md, 2안 「싸워도 한 집」 삼형제+엄마, 영문 고정 프롬프트 블록, draft v0.3 — 둘째 이름 '창원' 유지·이름 규칙 3가지·§9 투명 배경 전신/캐릭터 시트/라인업 제작 프롬프트, 열린 HOLD 7)·60초 기획안·구성안 「싸워도 한 집」(창원홍보영상_60초_기획안-구성안_싸워도한집.md, 웹툰 캐릭터+실사 인서트, 30초·15초 시리즈 파생, draft, HOLD 6)·본편 결정(오픈월드 우선, 삼형제는 2차 쇼츠)·오픈월드 촬영 컷 리스트(창원홍보영상_60초_촬영컷리스트_오픈월드.md, 30컷·핵심 18, 2일+예비, 섭외·허가 표, v0.2 실제 장소 반영)·60초 본편 대본 정본(창원홍보영상_60초_대본_오픈월드.md, 실제 장소 7곳 웹 검색 확인표·출처 링크, 창원광장·흑백다방·건아구찜·QR 대여로 구체화, HOLD 6)·촬영 없는 AI 제작 계획표(창원홍보영상_60초_AI제작계획표_오픈월드.md, 실제 자료 P·직접 사진 D·AI 생성 G 구분, 씬별 키프레임·움직임 지시, S5는 손·성우로 변경, HOLD 6)·키프레임 생성 목록·프롬프트(창원홍보영상_60초_키프레임프롬프트_오픈월드.md v0.4 영·한 병기, 자전거를 실제 누비자(2026-04 사진: 흰 저상·라임 흙받이·검은 바구니·뒤 스마트락)로 고정, 20컷 G01~G20·58장, 참조사진은 2024-11 가로수길·용지호수 2장만, 창원광장 탑뷰·흑백다방 실내 삭제, 늦가을 통일, 완성형 프롬프트, HOLD 5)·R 모드 공공 사진 후보표(창원홍보영상_60초_공공사진후보_오픈월드.md, 관광콘텐츠랩·공유마당 조사, 저도·어시장·중앙로·용지호수 1유형/CC BY 확보, 창원광장 항공·흑백다방 없음, HOLD 6; v0.2 2024년 이후 기준 → 용지호수·가로수길 2컷만 공공 사진, 나머지 직접 촬영) 추가. 「싸워도 한 집」 엔딩 문구 확정: 「셋이 모여, 창원특례시」(2026-12-15). 캐릭터는 A안 — 본편과 분리, 웹툰 쇼츠 별도 시리즈. 둘째 창원 포인트색 누비자 라임 옐로우 #D7E04B, 그림체 2D 웹툰형 확정(설계서 v0.6). /review 미실시 | ⬜ |
| apps/afterschool/ | 방과후 1세대 앱(정본 template·서류 스크립트). 엔진 sync가 읽는 살아있는 의존성 | ✅ |
| (외부) D:\Workspace\Projects\afterschool-engine | 방과후 2세대 상시 가동 엔진. 마스터 경로 = apps/afterschool/…/template (env: YD_FORMS_MASTER). **산출물 SSOT**: data/output/<YYYY-MM>/, 학생명단 SSOT: vault/after-school/학생명단/ | ✅ |
| (외부) 13_Multi_Agent\_방과후_아카이브 | 죽은 자산·삭제 대기(_to_delete) 보관소 | ✅ |
| ~~(외부) D:\OpenClawData\Claude\YouDefine~~ | 설계에 등록된 적 없던 폴더 — 고아 파일을 engine `_superseded`로 이동 완료(2026-08-03), 현재 빈 폴더. 방과후 산출물은 D:\Workspace\Projects\afterschool-engine으로 일원화, 이 경로는 더 이상 사용하지 않음 | ⬜ |
| (외부) C:\YouDefine-Local\skills (2026-08-03 재배치, 구 D:\10_Agent_Team\yousam_agents\skills) | You쌤 AI 컴퍼니 공식 스킬 저장소(공식 27개 + 검토대기 102개, 자체 README·AGENTS·POLICY·감사표 보유). 사용자가 C:로 재배치했다고 알려와 `device_list_dir`로 신·구 경로를 대조 — 파일 목록·크기·mtime 완전 일치 확인 후 반영(별칭/동기화 여부는 미확진). **원본 SSOT는 이제 C:\YouDefine-Local\skills** — 이 저장소 자신의 정책(POLICY.md)이 "다른 프로젝트에 복제 금지, 링크만"이라 YouDefine-AI-OS로 물리 이전하지 않고 포인터만 등록 | ✅ |

## 산출물 (outputs/) — 문서 아님

| 위치 | 요약 | 상태 |
|---|---|---|
| outputs/case-drone-notice/ | 드론 알림장 본문 산출물 (case-id·월별) | ✅ |
| outputs/case-content-pipeline/ | ContentFlow 변환 초안 산출물 (case-id·월별) | ✅ |
| outputs/case-character-assets/ | 브랜드·캐릭터 이미지 자산 산출물 (case-id·월별). 2026-09-16 신설, 현재 비어있음 | 📝 |

> 문서가 아니라 실제 업무 산출물이라 개별 항목을 이 표에 등록하지 않는다 — 규칙은 [[doc-writing-principles]] §1-2.

## 설계층 (designs/)

| 문서 | 요약 | 상태 |
|---|---|---|
| [[youdefine-os-design]] | YouDefine-AI-OS 전체 시스템 설계서 | 📝 |
| [[integration-architecture]] | 슈퍼베이스·노션·슬랙·텔레그램 4채널 fan-out 연동 설계 (허브=슈퍼베이스, 파일럿 관통 완료) | 📝 |
| workboard/brain-storybook-cleanup-plan-2026-09.md | 동화 자동제작(Brain-StoryBook) 폴더를 재료/결과물/보관 세 칸으로 나누고 플랫폼 CMS에 붙이는 순서 (계획, 파일 이동 전) | 📝 |
| [[modular-system-map]] | 모듈 시스템 지도 — You쌤이 쓰는 블록 16개, 끼우는 규칙 3개(원본 한 곳·포인터·검사 장치), 연결 현황과 다음 순서. v0.4: §4-2 일정·할일 결정 집행, §4-3 나이리→허브 RPC·금고 3곳, §5-2 owner 할 일 목록. 4각도 검수 r1 반영 | 📝 |
| [[evidence-akm-system-standard-2026-09-14-r2]] | 표준 v1.2 r2 검수(키트판 리뷰어 첫 실행) — HOLD 4(r1 10→4) → Gate 4건 반영 v1.3. 재발 1건: `--force` 경고 | 📝 |
| [[evidence-akm-system-standard-2026-09-13]] | 표준 v1.0 r1 검수 — HOLD 10(FAIL 0) → Gate 6건 반영 v1.1. 부록 E에 audit 원문 | 📝 |
| [[evidence-modular-system-map-2026-09-13]] | 모듈 지도 v0.3 4각도 검수 r1 — 두 세션 교차 작성 모순 7건(FAIL 7·HOLD 21) → v0.4 정정. 잔여: 금고 정본 결정·발행 범위 규칙·가상 노드 계약 | 📝 |

## 전역 지식층 (AKM-You/) — 프로젝트 초월 재사용 지식

> 2026-08-03 `D:\Project\AKM-You`(You쌤 전역 지식 인스턴스)를 이 OS 안으로 이관. 자체 INDEX·MEMORY·도구·헤더규격(`> 상태:`)을 가진 **자립형 모듈**이라 내부 파일은 고유 규격을 그대로 두고, 여기서는 진입점만 등록한다(판단 34). 지식노트에는 온톨로지 인식용 frontmatter만 비파괴로 얹었고, 2026-08-03 파일명을 영문(akm-*)으로 통일하며 내부 참조(INDEX·MEMORY·위키링크·발행기록)까지 함께 갱신했다. 경계 기준: "다른 프로젝트에서도 쓰이면 여기(전역), 아니면 이 OS의 knowledge/(프로젝트 wiki)". 프레임워크(엔진)는 별개 `D:\Workspace\Projects\youdefine-akm` — 포인터만(설계서 §5).

| 문서 | 요약 | 상태 |
|---|---|---|
| AKM-You/INDEX.md | D드라이브 전체 프로젝트 지도(포인터 전용) + 정리 이력 | 활성(모듈 고유) |
| AKM-You/MEMORY.md | 전역 기계·계정·습관 메모리(30줄 이내) | 활성(모듈 고유) |
| AKM-You/knowledge/akm-operating-pointers.md | 응답 기준·작업 맥락·보안 원칙 (구 you-ssem-운영-포인터) | 📝 |
| AKM-You/knowledge/akm-notion-obsidian.md | 원본=로컬·창=옵시디언·출구=노션 3역할 분담 | 📝 |
| AKM-You/knowledge/akm-image-prompt.md | 연작 이미지 일관성 기법(프로젝트 공통) | 📝 |
| AKM-You/knowledge/akm-key-rotation.md | 서비스별 키 회전 절차·진행 기록(값 없음·변수명만) | 📝 |
| [[akm-system-standard]] | **전 시스템 공통 체계 표준** — 필수 5요소(하네스·루프·지식관리·AKM·독립검수) + 옵시디언 5규칙 + 적용 절차 + 준수 등급 L0~L4. 이 OS의 훅·리뷰어·계약을 모든 프로젝트로 일반화 (2026-09-13) | 📝 |
| AKM-You/harness-kit/ | 표준을 심는 키트 — 설정 기반 훅 5·리뷰어 4·/review·CLAUDE.md 틀·wiki 뼈대 + `install.mjs`(멱등 설치) + `audit.mjs`(17항목 등급). 규칙 원본은 복사하지 않고 이 OS `rules/`를 가리킨다. 사용법 `AKM-You/harness-kit/README.md` | 활성 |
| harness.config.json (루트) | 이 OS의 하네스 설정. 2026-09-14부터 훅·리뷰어·스킬은 키트 설치본(`install.mjs --force`로 갱신) | 활성 |
| [[knowledge-delta-harness-kit-2026-09-13]] | 표준·키트 구축 Knowledge Delta — 발견 4건(E: 9개 L0, OS 설정 부재, 색인 오탐, 볼트 부재)·승격 후보 1건 | 📝 |
| AKM-You/tools/ | 포인터 검증기 + 예약 실행 — 2026-08-05 스크립트/경로 재설정 완료(projectRoot=D:\Project 고정, G드라이브 실행을 위한 ExecutionPolicy Bypass, BROKEN-POINTERS 자기참조 오탐 제거). 수동 검증 22건 전부 유효 확인. 예약작업(AKM-You-PointerCheck)도 새 경로+Bypass로 재등록 완료(관리자 실행, 다음 실행 08-10 월 09:00). ✅ 전체 종료 | 활성 |

---

## 로컬 전용 폴더 (문서 외부)

민감정보는 이 폴더가 아닌 `C:\YouDefine-Secrets\.env`에 보관한다. 규칙은 [[doc-writing-principles]] 6장 참조.

`C:\YouDefine-Local\`은 클라우드 동기화가 걸리지 않는 순수 로컬 작업 티어다(2026-08-03 신설) — D드라이브
일부 경로가 이 세션에서 계속 읽기 실패하는 문제(추정: 클라우드 동기화 클라이언트의 온라인 전용 placeholder)를
우회하는 경유지. **이 프로젝트(YouDefine-AI-OS) 자신의 문서는 여전히 G드라이브가 원본**이며, C드라이브는
"이 세션이 못 읽는 자산을 사용자가 직접 옮겨주는 다리"로만 쓴다 — 새 SSOT를 늘리지 않는다.

> 예외 — 2026-08-03: `D:\10_Agent_Team\yousam_agents\skills`(외부 시스템)는 사용자가 C:\YouDefine-Local\skills로
> **실제 재배치**했다고 확인해줬다. 이 경우는 YouDefine-AI-OS 문서의 브릿지가 아니라, 그 외부 저장소 자체의
> SSOT가 옮겨간 것이므로 앱층 표의 원본 위치를 C:로 갱신했다(위 앱층 표 참조).

---

## 이 지도의 관리 규칙

- 새 문서를 만들면 반드시 이 표에 한 줄 추가한다.
- 문서 status가 바뀌면 상태 아이콘을 함께 갱신한다.
- 요약 문구에 버전 번호를 하드코딩하지 않는다 (지식 원장처럼 자주 갱신되는 문서는 특히) — 실제 버전은 각 문서의 frontmatter를 확인한다.

---

**INDEX v2.2 — 2026-08-08**
- 개념 문서 6종(harness-engineering, loop-engineering, harness-vs-loop, llm-wiki, double-entry-knowledge, multi-agent) draft v0.1 → confirmed v1.0 승격 (교차 검토: 정의·출처·relations 무결성 확인). 개념층 핵심 개념 7종 전부 ✅
- 노션 허브 INDEX를 이 파일(v2.2) 기준으로 재발행
