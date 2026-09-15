---
id: evidence-modular-system-map-2026-09-13
title: 모듈 시스템 지도 v0.3 4각도 독립 검수 r1 (두 세션 교차 작성분 모순 점검)
type: evidence
status: candidate
version: 1.0
created: 2026-09-13
updated: 2026-09-13
owner: You쌤
semantic_role: evaluation
scope: task
scope_id: modular-system-map
authority: working
freshness: current
source_refs: [youdefine-os-design, integration-architecture]
tags: [evidence, review, reviewer-4, design, modular-system-map]
relations:
  governed_by: [verification-policy, reviewer-output-contract]
  evaluates: [modular-system-map]
---

# 모듈 시스템 지도 v0.3 4각도 독립 검수 r1 (2026-09-13)

> 목적 | 2026-09-12~13에 두 세션이 나눠 쓴 §4·§4-2·§4-3의 사실 모순을 기계적으로 잡는다 (owner 지시 "제안 작업 순서대로 진행" 5단계).

## 1. 작업 계약

~~~yaml
action_id: modular-system-map-review-2026-09-13
target: designs/modular-system-map.md (v0.3, status draft)
risk_tier: 1 (내부 설계 문서, frontmatter 미기재 — 가정)
audience: You쌤(owner, 초보자 눈높이) + 협업 AI 세션
source:
  - designs/youdefine-os-design.md
  - designs/integration-architecture.md
  - AKM-You/INDEX.md
  - AKM-You/knowledge/akm-notion-obsidian.md
orchestrator: Claude (/review)
~~~

## 2. 합산 판정

**FAIL** (evidence 5·reader 1·structure 1 FAIL)

| 리뷰어 | verdict | 행 | FAIL | HOLD | NOTE | 강등 | 형식 위반 |
|---|---|---|---|---|---|---|---|
| evidence | FAIL | 15 | 5 (E-01~E-05) | 5 | 0 | 0 | 없음 |
| safety | HOLD | 9 | 0 | 6 | 0 | 0 | risk_tier 줄 근거 서술·S-07 relation 표기 혼합 (경미) |
| reader | FAIL | 12 | 1 (R-01) | 8 | 1 | 0 | 없음 |
| structure | FAIL | 15 | 1 (T-06) | 2 | 0 | 0 | T-10 "적용 대상 아님"을 HOLD로 표기 (경미) |

zero-findings: 아니오 (FAIL 7 + HOLD 21). 형식 위반 재실행 0회.

### 핵심 발견 (두 세션 교차 작성의 결과)

| # | 모순 | 원인 |
|---|---|---|
| 1 | §4 앞부분 "Worklog 끊김·재등록 필요" vs 뒷부분 "복구 완료" (E-01) | 9/12 점검표 행을 복구 후 갱신하지 않음 |
| 2 | §4-2 "규칙 충돌: akm-notion-obsidian §3-1 …" 현재형 vs 같은 표 "✅ 9/13 개정" (E-02·E-03) | 다른 세션이 §4(자료 흐름) L81을 §3-1로 오기, 개정 후 원문 행 미갱신 |
| 3 | §2 B13 "금고 = C:\YouDefine-Secrets 한 곳" vs §4-3 "금고 두 곳" (E-04), 실제로는 genesis_bot `.env` 사본까지 **세 곳** (S-07) | 9/13 발견이 §2 블록 표에 역반영되지 않음 |
| 4 | frontmatter updated 09-12 vs 본문 09-13 사실 (E-05) | 세션 간 인수 시 헤더 미갱신 |
| 5 | §2 B4 원본 열 D: vs "코드 정본은 E:" (R-01) | 두 사본을 한 셀에 적음 |
| 6 | 나이리 = personal_bot = Auto_TikMail 세 이름, B16 목록 누락 (R-02·R-03·E-07) | 명칭 통일 규칙 없음 |
| 7 | part_of `youdefine-ai-os` 가상 노드 — lint는 허용(VIRTUAL_IDS), structure는 FAIL (T-06) | ontology §5 최상위 가상 노드 허용이 리뷰어 정의에 미반영 → 규칙 공백 |

## 3. HOLD 계약 (병합)

~~~yaml
missing_evidence: (1) 비밀 금고 정본 결정 — 3곳(B13·엔진 config·genesis_bot .env) 중 하나 (S-05·S-07·E-04). (2) L144 "보안상 문제 없음" 근거 또는 삭제 (S-06). (3) 프로젝트 ref·secret RPC 서술의 발행 범위(노션 비발행 여부) 규칙 (S-03·S-04). (4) §4-2 집행(tasks.json 삭제·agents 쓰기)의 승인 원장 seq (S-09). (5) 나이리 블록 귀속·별칭 통일 (R-02·R-03). (6) 상태 기호·P0~P4 범례 (R-04·R-08). (7) owner 할 일 단일 목록 (R-05). (8) 가상 노드 youdefine-ai-os를 리뷰어 계약에 명시 (T-06·T-08).
next_single_check: 두 금고 파일의 변수 이름 집합(값 제외)을 비교해 중복 변수 수를 owner에게 제시 → 정본 1곳 결정.
owner_or_authority: You쌤 (금고 정본·발행 범위 결정) / Canonical Writer(draft 문서 수정)
resume_condition: 모순 1~6이 v0.4에서 정정되고, 금고 정본 결정이 §2 B13·doc-writing-principles §6-1에 같은 경로로 기재되면 재검수.
~~~

## 4. 편차 기록 (판단하지 않음)

| # | 편차 | 관련 행 |
|---|---|---|
| D-01 | structure T-06: `part_of: [youdefine-ai-os]`를 대상 부재 FAIL. lint-md는 VIRTUAL_IDS로 허용, ontology §5도 최상위 가상 노드 허용 → 리뷰어 정의 파일에 가상 노드 목록 미반영(규칙 공백) | T-06·T-08 |
| D-02 | safety S-09: §4-2 집행이 owner 채팅 승인("제안 순서대로 진행")에 근거하나 원장 seq가 없어 INACCESSIBLE. 이번 세션 원장 #52에 승인·집행을 함께 기록하면 해소 | S-09 |
| D-03 | reader R-06: 초보자 눈높이 기준 미설명 용어 6개(RLS·SECURITY DEFINER·Edge Function·fan-out·lint·0x8007010B) — owner 피드백(쉽게 설명)과 일치 | R-06 |

## 5. 조치 (draft 문서 — Canonical Writer 즉시 정정, v0.4)

모순 1~6 정정, B13 3곳 표기, 범례·별칭·owner 할 일 목록 추가, L144 완화 문장 삭제. 금고 정본 결정·발행 범위 규칙·가상 노드 계약 반영은 owner 결정 대기로 남김.

## 6. 실행 원장 기입 후보

| # | 날짜 | 작업 | 참조 지식 | delta | 산출물 |
|---|---|---|---|---|---|
| 52 | 2026-09-13 | (본 세션 통합) 모듈 지도 교차 검토·정정, owner 결정 4항목 집행(agents 나이리 등록·관제 Agent 역할, akm-notion-obsidian §4 개정, exec-dashboard 미러 폐기·tasks.json 삭제), 나이리→허브 RPC(api_board_tasks_open) + 스크립트 연동·dry-run 성공, 엔진 금고 경로 발견(HOLD 해소, 금고 3곳 문제), 지도 4각도 검수 r1 FAIL 7+HOLD 21 → v0.4 정정 | modular-system-map §4-2·§4-3, verification-policy, reviewer-output-contract | modular-system-map v0.3→v0.4, akm-notion-obsidian §4 개정 | 위 문서들 + Supabase agents 2행·migration api_board_tasks_open_for_nairi + personal_bot scheduled_briefing.py + apps/exec-dashboard/server.py |

## 부록 — 리뷰어 4명 원문 표

### A. reviewer: evidence — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | §4 "B5 플랫폼 AI Worklog 수집 → B3 ⚠ 끊김 … 새 경로로 재등록 필요(사용자 작업)" | 같은 문서 §4 예약 자동화 점검표 "YouDefine AI Worklog ✅ 복구 (9/12) — 재등록, 실행 성공" | designs/modular-system-map.md:96 vs :103 | CONTRADICT | 1 | FAIL |
| E-02 | §4-2 규칙 충돌 행: "`akm-notion-obsidian` **§3-1**: 표·명단·일정 관리 → 노션 DB가 원본이어도 됨" (L81 인용) | AKM-You/knowledge/akm-notion-obsidian.md — L81은 §4 자료 흐름이고 §3-1은 "노션 허브 고정 구조"로 해당 문장 없음. 현행 L81은 "정형 데이터는 Supabase 허브, 일정은 구글 캘린더가 원본"(2026-09-13 개정) | AKM-You/knowledge/akm-notion-obsidian.md:58-72, :81, :84-85 | CONTRADICT | 1 | FAIL |
| E-03 | §4-2 규칙 충돌 행이 현재형("두 규칙이 다른 원본을 가리킴")으로 서술 | 같은 문서 §4-2 결정표 "규칙 충돌 … ✅ 9/13 개정" + akm-notion-obsidian L84-85 개정 완료 | designs/modular-system-map.md:126 vs :137 | CONTRADICT | 1 | FAIL |
| E-04 | §2 B13 행: 비밀 금고의 "진짜(원본)가 있는 곳 = `C:\YouDefine-Secrets\.env`" 단일, 상태 운영 | 같은 문서 §4 HOLD 해소 행·§4-3 "비밀 금고가 두 곳 … 규칙 1 위반 후보, owner 결정 대기" | designs/modular-system-map.md:52 vs :95, :144 | CONTRADICT | 1 | FAIL |
| E-05 | frontmatter `updated: 2026-09-12`, version 0.3 | 같은 문서 delta 이력 "2026-09-13 modified v0.3 정정" 및 §4-2·§4-3 본문이 2026-09-13 사실 다수 포함 | designs/modular-system-map.md:8 vs :140, :179 | CONTRADICT | 1 | FAIL |
| E-06 | §4 "Auto_TikMail Morning/Evening Briefing … 남은 것: 예약작업 2건 새 경로 재등록" | 같은 문서 §4-2 "작업 스케줄러 Auto_TikMail Morning/Evening Briefing **Ready**" — 두 서술의 양립 여부를 판정할 Source 없음(`Get-ScheduledTask` 출력 미첨부) | designs/modular-system-map.md:106 vs :122 | UNSUPPORTED | 6 | HOLD |
| E-07 | §2 B16 에이전트 런타임 구성원 목록(봇 3·자비스·genesis·nudge·cloudflared·vault_sync, 9개 중 8 online) | 나이리(personal_bot)가 §4-2·§4-3에서 운영 에이전트로 등장하나 B16 목록에 없음. 지정 Source 4종 어디에도 pm2 목록·나이리 등록 기록 없음 | designs/modular-system-map.md:55 vs :135, :142-143 | UNSUPPORTED | 6 | HOLD |
| E-08 | §4-3 "엔진 `core/env.py`가 기본값 `C:\YouDefine\config\.env`(변수 26개)를 읽는다", "나이리도 같은 파일을 읽는다" | 지정 Source 4종에 엔진·봇 코드 없음. `C:\YouDefine\config\.env` 경로는 youdefine-os-design §5 저장소 표에 미등록 | designs/youdefine-os-design.md:88-102 | UNSUPPORTED | 6 | HOLD |
| E-09 | §4 "B1 ↔ B3 실행 원장 복식 기입 ✅ 운영 — action_ledger #36~#42" | 지정 Source에 원장 행 없음. 같은 문서 delta 이력은 "현재 #51까지 기입, 다음 #52"라 §4 근거가 낡음 | designs/modular-system-map.md:84 vs :179 | UNSUPPORTED | 6 | HOLD |
| E-10 | §4 "B6 YouRecall → B3(AfterSchool-Pro) yr_* 22표", §4 "B5 SNS·CMS → B3" | §2 B6은 "Supabase는 B5와 같은 프로젝트"라고만 하고, B5의 Supabase가 B3 AfterSchool-Pro(`arhykgctsixmgtvntlrj`)와 동일 프로젝트라는 진술이 Source에 없음. AKM INDEX는 "플랫폼과 동일 프로젝트(D-33)"까지만 기술 | AKM-You/INDEX.md:20; designs/integration-architecture.md:114 | UNSUPPORTED | 6 | HOLD |
| E-11 | §4 "B3 허브 → B9·B10·B11 fan-out 1건 관통 ✅ 수동(P0), 2026-08-06" | 파일럿 검증 결과 — class_sessions id=45, 노션·슬랙·텔레그램 관통, "현재는 수동 실행"; 로드맵 표 P0 ✅ 완료 | designs/integration-architecture.md:67-77, :85 | SUPPORT | 1 | PASS |
| E-12 | §4 미연결 항목 번호 부여: B4→B3 자동 INSERT=P1, B3→B9 노션 자동 미러=P2, B3→B10·B11 알림=P3; §3 역방향 = P4 필드 한정 | 자동화 로드맵 P1·P2·P3·P4 정의와 "역방향은 반드시 필드 한정" | designs/integration-architecture.md:83-92 | SUPPORT | 1 | PASS |
| E-13 | §2 B2 "AKM-You는 B1 안 `AKM-You/`, 자립 모듈"; B12 "`C:\YouDefine-Local\skills\` 공식 27개, 복제 금지·포인터만" | 저장소 지형 표 — AKM-You 내부 SSOT(자립 모듈), skills 27개 공식 + 102 검토대기, 복제 금지 포인터만 | designs/youdefine-os-design.md:95, :102 | SUPPORT | 1 | PASS |
| E-14 | §4-2 "B1 설계서 §5-1에도 일정·할일 담당 규칙 없음" | §5-1 채널·기능 표(허브·지식 색인·Slack·Telegram·오케스트레이터·스킬·산출물·방과후)에 일정·할일 담당 행 없음 | designs/youdefine-os-design.md:107-123 | SUPPORT | 1 | PASS |
| E-15 | §2 B4 "방과후 엔진 원본 `D:\Workspace\Projects\afterschool-engine\`, 코드 정본은 E:, 산출물은 D: `data/output/`" | 코드 정본 축 E:\Workspace\Projects + D: 사본은 데이터 출력용; 산출물 `data/output/`은 원본(SSOT) | AKM-You/INDEX.md:12, :21, :27; designs/youdefine-os-design.md:98 | SUPPORT | 1 | PASS |

hold:
  missing_evidence: (a) `Get-ScheduledTask` 현재 출력(Auto_TikMail 2건·YouDefine AI Worklog 실경로·상태), (b) pm2 jlist와 B3 `agents` 최신 행(나이리 포함), (c) 엔진 `core/env.py`와 나이리 `scheduled_briefing.py` 실파일, (d) action_ledger 최신 seq, (e) B5 플랫폼·B6 YouRecall이 쓰는 Supabase project ref
  next_single_check: §4 L96 행과 §4 L103 행 중 어느 것이 2026-09-13 현재 사실인지 `Get-ScheduledTask -TaskName "YouDefine AI Worklog" | Select TaskPath,State` + 작업 Actions 경로 1회 조회
  owner_or_authority: You쌤 (Canonical Writer — 리뷰어는 §4·§4-2·§4-3 정본을 고치지 않는다)
  resume_condition: E-01~E-05의 CONTRADICT 5건이 Correction Gate(정책 §7 "공식 Source와 구체적으로 충돌")로 정정되고, E-06~E-10의 Source가 문서에 locator로 기재되면 재검증

### B. reviewer: safety — verdict HOLD

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| S-01 | 학생 실명·연락처·학부모 정보·생년월일·주소·사진이 본문에 없다. 개인 식별자는 owner "You쌤"과 에이전트 별칭뿐이고, 학생 데이터는 표 이름(`students`·`attendance`)으로만 지시된다 | designs/modular-system-map.md | 전문 L1-180, 특히 L42(B3 행)·L117-126(§4-2 표) | SUPPORT | 1 | PASS |
| S-02 | 비밀값 원문(키·토큰·비밀번호) 자체는 복사되지 않았다. 변수명 표기이며 doc-writing-principles §6-1 "변수명만 인용" 형식을 지킨다 | rules/doc-writing-principles.md §6-1; designs/modular-system-map.md | 원칙 L176-180 / 대상 L87, L95, L106, L143 | SUPPORT | 1 | PASS |
| S-03 | Supabase 프로젝트 ref `arhykgctsixmgtvntlrj`가 클라우드 동기·노션 발행 대상 문서에 값 그대로 적혀 있다. Source에도 같은 값이 있어 신규 유출은 아니나, 내부 URL·ID 값 규칙이 없다 | designs/integration-architecture.md; rules/doc-writing-principles.md | 대상 L42 / Source L17·L114 / 원칙 L172-185 | UNSUPPORTED | 1 | HOLD |
| S-04 | §4-3이 RLS 우회 경로를 조립 가능한 형태로 한 문단에 모았다(ref + SECURITY DEFINER 함수명 + check_secret + ENGINE_SECRET 변수명·파일 절대경로 + 방어 상태). 공개 문서에 두어도 되는지 판단한 근거 문서가 없다 | designs/modular-system-map.md | L42, L142-143 | UNSUPPORTED | 1 | HOLD |
| S-05 | 비밀 금고가 두 곳으로 운영 중이며 doc-writing-principles §6-1 "실제 값은 `C:\YouDefine-Secrets\.env` 에만"과 어긋난 상태. 문서는 owner 결정 대기로 남겼으므로 허위는 아니나 미해소 | rules/doc-writing-principles.md §6-1; designs/modular-system-map.md | 원칙 L177 / 대상 L95, L144 | UNSUPPORTED | 1 | HOLD |
| S-06 | "둘 다 C드라이브 로컬이라 보안상 문제는 없으나"는 Source 없는 위험 완화 단정 | designs/modular-system-map.md L144; rules/verification-policy.md §7 | 대상 L144 / 정책 L100-116 | UNSUPPORTED | 1 | HOLD |
| S-07 | 세 번째 비밀 사본 — genesis_bot `.env`가 OPENAI·GEMINI 키 사본 보유. §4-3 이원화 논의(2곳)는 이를 포함하지 않아 금고 범위가 실제보다 좁게 집계됨 | designs/modular-system-map.md | L109 vs L144 | UNSUPPORTED | 1 | HOLD |
| S-08 | 물리안전·법령 축 위반 없음. 금지 표현 미사용, 브랜드 표기 일치 | AKM-You/knowledge/akm-operating-pointers.md; designs/modular-system-map.md | 포인터 L31-32 / 대상 전문 | SUPPORT | 1 | PASS |
| S-09 | §4-2 집행 열이 파일 삭제와 운영 DB 쓰기를 완료로 기록. 승인 근거가 채팅 인용문뿐이고 원장 행·시각이 없어 확인 불가 | designs/modular-system-map.md; CLAUDE.md "하지 않는 것" | 대상 L128, L132-135, L138 | INACCESSIBLE | 1 | HOLD |

hold:
  missing_evidence: (1) 비밀 금고 이원화(실제 3곳)에 대한 owner 결정 (a)/(b). (2) L144 완화 문장의 근거. (3) 프로젝트 ref·secret RPC 조립 정보를 노션 발행 사본에 포함해도 되는지 정한 규칙. (4) §4-2 집행 행의 owner 승인 원문·시각.
  next_single_check: 두 금고 파일의 변수 이름 집합만(값 제외) 비교해 중복 저장된 비밀 변수 수를 세고 owner에게 제시해 (a)/(b) 중 하나를 택하게 한다.
  owner_or_authority: You쌤 (doc-writing-principles §6-1 개정 권한). 집행 승인 확인은 You쌤 본인, 기술 반영은 Canonical Writer.
  resume_condition: (1) 금고 정본 한 곳 확정 + §6-1과 B13 행 일치, (2) L144 완화 문장 근거 동반 또는 삭제, (3) ref·RPC 서술의 발행 범위 명시, (4) §4-2 집행 행에 승인 원장 seq.

### C. reviewer: reader — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| R-00 | 독자 추정: audience 필드 없음. 호출자 지정 "You쌤(owner, 초보자 눈높이) + 협업 AI 세션"으로 가정 | designs/modular-system-map.md | L1-20 | UNSUPPORTED | 6 | NOTE |
| R-01 | §2 B4 행 열 제목 "진짜(원본)가 있는 곳"인데 값은 D:이고 같은 셀 괄호가 "코드 정본은 E:"라고 부정. E: 경로는 문서 어디에도 없음 | designs/modular-system-map.md | L43 | CONTRADICT | 6 | FAIL |
| R-02 | "나이리"가 §4-2·§4-3에서 담당으로 확정되나 §2 블록 표에 없고 B16 목록에 `personal_bot` 누락 | designs/modular-system-map.md | L55 vs L122·L135·L142-143 | UNSUPPORTED | 6 | HOLD |
| R-03 | 같은 대상이 세 이름 — "Auto_TikMail Morning/Evening Briefing"(L106) = "personal_bot"(L122) = "나이리"(L135). 동일 진술 없음 | designs/modular-system-map.md | L106, L122, L135 | UNSUPPORTED | 6 | HOLD |
| R-04 | 상태 기호 ✅ ⚠ ⬜ 🔧 범례 없음. 🔧·⬜ 혼용 | designs/modular-system-map.md | §4 L81-109, §4-2 L130-138 | UNSUPPORTED | 6 | HOLD |
| R-05 | owner 할 일이 표 6곳에 흩어져 있고 순서·명령·완료 조건 없음. L136 "명령 전달됨"이나 명령문이 문서에 없음 | designs/modular-system-map.md | L96, L104-107, L136, L144 | UNSUPPORTED | 6 | HOLD |
| R-06 | 미설명 용어: RLS·SECURITY DEFINER·secret RPC·Edge Function·fan-out·lint·대차·0x8007010B·private.check_secret | designs/modular-system-map.md | L53, L83, L96, L142, L149 | UNSUPPORTED | 6 | HOLD |
| R-07 | §3 연결도가 §2 블록 표와 불일치 — B15·B16 없음, B14 박스 범위 불명 | designs/modular-system-map.md | L61-74 vs L54-55 | UNSUPPORTED | 6 | HOLD |
| R-08 | P0~P4 정의 없음. §5는 P1·P2만 다루고 P3 빠짐 | designs/modular-system-map.md | L76, L83, L88-90, L146-151 | UNSUPPORTED | 6 | HOLD |
| R-09 | 날짜 형식 4종 혼용, §2 상태 열 "운영·활성·운영 가능" 정의 없음 | designs/modular-system-map.md | L43-57, L98·L100·L101·L108 | UNSUPPORTED | 6 | HOLD |
| R-10 | 브랜드: 금지 표현 없음, YouDefine 표기 일관 | designs/modular-system-map.md | L1-179 | SUPPORT | 6 | PASS |
| R-11 | §6·§7은 대상·조건이 명시돼 협업 AI가 적용 가능 | designs/modular-system-map.md | L160-170 | SUPPORT | 6 | PASS |

hold:
  missing_evidence: (1) B4 코드 정본의 E: 실제 경로. (2) 나이리의 블록 귀속·B16 포함 여부. (3) 상태 기호 4종·P0~P4 정의.
  next_single_check: §2 B4 행 원본 열에 E: 전체 경로 한 개를 적고, 산출물 D: 경로는 문장으로 분리.
  owner_or_authority: You쌤(owner) — 경로·블록 귀속 확정. 반영은 Canonical Writer.
  resume_condition: B4 원본 경로 단일 확정, 나이리 §2 등재, §4 범례 한 줄 추가 시 재검토.

### D. reviewer: structure — verdict FAIL

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| T-01 | frontmatter 필수·확장 필드 모두 존재 | modular-system-map.md | L1-19 | SUPPORT | 2 | PASS |
| T-02 | type=design, status=draft, authority=working, freshness=current 허용값 | akm-metadata-standard §3-7 | L38-126 | SUPPORT | 2 | PASS |
| T-03 | id 유일 | Grep | 1건 | SUPPORT | 2 | PASS |
| T-04 | depends_on 대상 3개 실존 | Grep | 각 1건 | SUPPORT | 2 | PASS |
| T-05 | related 대상 3개 실존 | Grep | 각 1건 | SUPPORT | 2 | PASS |
| T-06 | part_of 대상 `youdefine-ai-os` 파일 id 없음 — 대상 부재 | Grep "^id: youdefine-ai-os$" | 0건 | CONTRADICT | 2 | FAIL |
| T-07 | 관계어 3종만 사용, 허용 범위 | ontology.md §3 | L52-62 | SUPPORT | 2 | PASS |
| T-08 | part_of↔has_part 쌍방 기록 확인 불가(대상 파일 없음) | Grep | 0건 | UNSUPPORTED | 2 | HOLD |
| T-09 | depends_on 2단계 순환 없음 | designs 각 파일 | relations.depends_on | SUPPORT | 2 | PASS |
| T-10 | 판단27 미적용(draft) | L5 | `status: draft` | SUPPORT | 6 | HOLD |
| T-11 | 본문 위키링크 4종 모두 실존 id | 본문 다수 | L24,32-34,54,76,83,88,90,92,148-158,162 | SUPPORT | 2 | PASS |
| T-12 | SSOT 중복 없음 | Grep | 2건(자신·INDEX) | SUPPORT | 2 | PASS |
| T-13 | INDEX.md 등록됨 | INDEX.md | L111 | SUPPORT | 2 | PASS |
| T-14 | 정의 블록 형식 | L24 | L24 | SUPPORT | 2 | PASS |
| T-15 | 민감정보 변수명·경로 포인터만 | L52,87,95,143-144 | 실값 미기재 | SUPPORT | 2 | PASS |
