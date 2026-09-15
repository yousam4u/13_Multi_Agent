---
id: youdefine-os-design
title: YouDefine-AI-OS 시스템 설계서
type: design
status: draft
version: 0.12
updated: 2026-08-03
owner: You쌤
tags: [설계서, 시스템, 아키텍처, youdefine]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [ontology, llm-wiki, harness-engineering, loop-engineering, multi-agent, double-entry-knowledge]
  related: [doc-writing-principles, index]
aliases: [youdefine os 설계서, 시스템 설계서, ai-os design]
---

# YouDefine-AI-OS 시스템 설계서

> **정의** | 이 문서는 You쌤융합교육원(by YouDefine)의 AI 운영체제 전체 설계서로,
> 개념층 문서들을 링크로 엮어 시스템의 구조·동작·저장소·로드맵을 한눈에 보여준다.
> 개념 설명은 복사하지 않는다 — 각 개념의 원본은 링크된 문서 하나뿐이다(SSOT).

---

## 1. 시스템의 목적

YouDefine-AI-OS는 **"사람도 읽기 쉽고, AI도 오해 없이 검색·연결·검수할 수 있는
지식 기반 위에서, AI 에이전트가 사람의 개입 없이도 안전하게 일하고,
일할수록 지식이 복리로 쌓이는 운영체제"**다.

세 가지 문제를 구조로 해결한다:

1. **망각** — 세션이 끝나면 AI가 판단을 잊는다 → 지식 기반이 기억한다.
2. **중복 실행** — 같은 조사·같은 판단을 반복한다 → 선조회와 원장이 차단한다.
3. **검증 불가** — AI 산출물을 믿을 수 없다 → 하네스가 걸러낸다.

## 2. 아키텍처 — 3개 평면

```
┌─────────────────────────────────────────────────────┐
│  실행 평면 (Execution Plane)                          │
│  [[multi-agent]] ─ 리드가 서브에이전트에 위임·종합        │
│    └ 각 에이전트는 [[loop-engineering]]의 4단계 루프     │
│        └ 루프는 [[harness-engineering]]의 틀 안에서만    │
├─────────────────────────────────────────────────────┤
│  지식 평면 (Knowledge Plane)                          │
│  [[llm-wiki]] 3계층: 원본(sources) · 위키 · 스키마      │
│    ├ 위키의 관계망은 [[ontology]] 스키마를 따름          │
│    └ 판단 축적은 [[double-entry-knowledge]] 두 원장     │
├─────────────────────────────────────────────────────┤
│  규칙 평면 (Rule Plane)                               │
│  [[doc-writing-principles]] ─ 작성·검수·보안 규칙       │
└─────────────────────────────────────────────────────┘
```

실행 평면은 지식 평면을 읽고 쓰며, 두 평면 모두 규칙 평면의 통제를 받는다.

## 3. 구성요소별 역할 (링크만 — 상세는 각 문서)

| 구성요소 | 역할 한 줄 | 상태 |
|---|---|---|
| [[ontology]] | 노드 7종 + 관계어 4종으로 지식의 문법 정의 | ✅ |
| [[llm-wiki]] | 지식을 한 번 컴파일해 계속 갱신하는 위키 구조 | 📝 |
| [[double-entry-knowledge]] | 실행·지식 두 원장의 복식 기입으로 복리 축적 | 📝 |
| [[harness-engineering]] | 상태·검증·표준화로 에이전트 실패를 밖에서 차단 | 📝 |
| [[loop-engineering]] | 수집→행동→검증→반복의 자기 개선 흐름 | 📝 |
| [[harness-vs-loop]] | 두 방법론의 구분과 "하네스 먼저" 원칙 | 📝 |
| [[multi-agent]] | 병렬화 가능한 고가치 작업의 오케스트레이션 | 📝 |
| [[doc-writing-principles]] | 모든 문서의 작성·검수·보안 규칙 | ✅ |

## 4. 핵심 동작 흐름 — 작업의 수명주기

모든 의미 있는 작업은 이 순서를 따른다:

```
① 선조회    knowledge/에서 관련 판단(k-문서)을 먼저 읽는다
② 실행      하네스 틀 안에서 루프를 돈다
            (규모가 크고 병렬화 가능하면 멀티에이전트로 확장)
③ 검증      규칙 기반 / 시각적 / LLM 심판 중 작업에 맞는 방식
④ 복식 기입  실행 원장 1행 + 지식 원장 delta (reused/modified/added/held)
⑤ 동기화    INDEX.md 갱신 → 노션 사본 반영
```

- 구축 순서는 항상 **하네스 먼저** ([[harness-vs-loop]] 3장).
- 멀티에이전트 확장은 good fit 조건을 만족할 때만 ([[multi-agent]] 2장).

## 5. 저장소 지형 — 무엇이 어디에 있나

| 저장소 | 역할 | 원본 여부 |
|---|---|---|
| `G:\...\YouDefine-AI-OS\` | 이 시스템의 모든 문서 | **SSOT (원본)** |
| 노션 "YouDefine-AI-OS 문서 허브" | 열람·공유용 | 사본 |
| `C:\YouDefine-Secrets\.env` | API 키 등 민감정보 | 원본 (문서에는 변수명만) |
| `G:\...\YouDefine-AI-OS\AKM-You\` (구 `D:\Project\AKM-You`) | You쌤 **전역 지식 본체(인스턴스)** — 2026-08-03 OS 내부로 **이관 완료**. 자체 INDEX·MEMORY·도구·헤더규격을 가진 자립형 모듈로 편입, INDEX.md에 진입점 등록. 지식노트에는 온톨로지 frontmatter 비파괴 추가(you-ssem 1건은 보류) | **내부 SSOT (자립 모듈)** |
| `D:\Workspace\Projects\youdefine-akm\` | **AKM 프레임워크(엔진)** — git·MIT, 7계층(00~90)·어댑터·린트 스크립트를 배포하는 범용 시스템 틀. You쌤 지식이 아님(인스턴스 데이터는 gitignore). 이 OS·AKM-You의 개념적 뿌리 | 원본(외부 프레임워크) — 포인터만 등록(판단 30) |
| Claude 스킬 (drone-notice-writer 등) | 실행 절차(procedure) | 원본 |
| `D:\Workspace\Projects\afterschool-engine\data\output\<YYYY-MM>\` | 방과후 서류 산출물(출석부·활동일지·강사료청구서 등) | **원본 (SSOT)** |
| `D:\Workspace\Projects\afterschool-engine\vault\after-school\학생명단\` | 학교별 학생명단 | **원본 (SSOT)** |
| `G:\...\YouDefine-AI-OS\outputs\<case-id>\<YYYY-MM>\` | 이 OS의 case가 만든 산출물(알림장 본문, ContentFlow 초안 등) — 문서 아님, ledger 행과 경로로 연결 | **원본 (SSOT)** |
| `C:\YouDefine-Local\` | 클라우드 동기화 없는 순수 로컬 작업 티어(2026-08-03 신설) — D드라이브 일부 경로의 읽기 실패를 우회하는 경유지 | 사본/경유지 (원본은 항상 G:) |
| `C:\YouDefine-Local\skills` (2026-08-03 재배치, 구 `D:\10_Agent_Team\yousam_agents\skills`) | You쌤 AI 컴퍼니 공식 스킬 저장소(27개 공식 + 102개 검토대기) | **원본 (SSOT, 이 프로젝트 밖)** — 사용자 재배치 진술을 device_list_dir로 대조(신·구 경로 파일 목록·mtime 일치) 후 반영. 저장소 자체 정책상 복제 금지, 포인터만 등록 |

폴더 구조는 [[doc-writing-principles]] 예시 장 참조. 검색은 문서량 증가 시
qmd를 연결한다 ([[llm-wiki]] 4장).

### 5-1. You쌤 에이전트 팀 생태계 (yousam_agents) — 채널·기능별 위치

`yousam_agents`는 YouDefine-AI-OS와 별개의 외부 시스템이다(총괄샘·기록샘·검수샘·분석샘·Hermes로 구성된
AI 에이전트 팀). 이 프로젝트는 그 존재를 **가리키기만** 한다(판단 30 — 물리 통합 금지). 2026-08-03,
Telegram 봇 날짜 오류를 조사하며 확인한 실제 구조를 "무엇이 어디" 기준으로 정리한다.

| 채널/기능 | 담당 | 위치 |
|---|---|---|
| **허브(팀 규칙·색인)** | 전체 | `G:\...\yousam_agents\AGENTS.md`(운영 규칙), `TEAM.md`(팀 구성) |
| **지식 색인·작업 로그** | 기록샘 | `G:\...\yousam_agents\vault\index.md`, `vault\log.md`(모든 스킬이 공통 기록), 일별 상세는 `vault\99_에이전트로그\YYYY-MM-DD.md` |
| **Slack 운영 규칙** | 총괄샘 | `G:\...\yousam_agents\vault\10_경영\Slack_Telegram_운영규칙.md` — Slack은 **공식 접수·보고·승인** 채널 (slack-approval-flow 스킬) |
| **Telegram 운영 규칙** | Hermes | 같은 `Slack_Telegram_운영규칙.md` — Telegram은 **모바일 빠른 확인·긴급 처리** 채널, 공식 승인은 Slack으로 넘김 (telegram-mobile-command 스킬) |
| **오케스트레이터 페르소나** | 총괄샘 | `G:\...\yousam_agents\agents\orchestrator\SOUL.md` |
| **각 스킬의 공식 설계서** | — | `C:\YouDefine-Local\skills\<스킬id>\SKILL.md` (2026-08-03 `D:\10_Agent_Team\yousam_agents\skills`에서 재배치, 27개 공식 + 102개 검토대기, [[INDEX]] 앱층 참조) |
| **각 스킬의 실제 실행 위치** | — | **미확인(HOLD)** — 정확한 실행 폴더는 사용자 재확인 필요. (배제 기록: SKILL.md는 `D:\Project\gyeongnam_ai\skills\...`를 적어두었으나 사용자가 온톨로지 시스템과 무관한 다른 프로젝트로 확인 → 이 경로는 시스템에서 제외) |
| **완성 산출물(보고서 등)** | — | `G:\...\yousam_agents\exports\<분야>\` |
| **방과후 시스템** | — | YouDefine-AI-OS 안에서 이미 별도 관리 — [[youdefine-os-design]] 이 표 상단 `D:\Workspace\Projects\afterschool-engine`·`apps/afterschool` 행 참조 |

> ⚠️ 2026-08-03: Telegram 봇 날짜 오류 조사 중 사용자가 "봇이 실제 도는 폴더"로 `G:\...\yousam_agents`를
> 지목했으나 이 세션에 연결되지 않아 원인 코드를 직접 확인하지 못했다. SKILL.md가 적어둔
> `D:\Project\gyeongnam_ai`는 사용자가 무관 프로젝트로 확인해 시스템에서 제외했다 — 정확한 실행 폴더는
> 사용자 재확인 필요(k-doc-system HOLD 참조).

> 2026-08-03 AKM 두 폴더 정체 확인(사용자가 README·운영포인터 붙여넣기): `D:\Workspace\Projects\youdefine-akm`은
> AKM이라는 범용 지식관리 **프레임워크**(오픈소스 틀, git·MIT·7계층·어댑터)이고 실제 지식 인스턴스는 gitignore로
> 로컬에만 둔다. `D:\Project\AKM-You`는 You쌤의 **실제 전역 지식 인스턴스**로, 그 안 운영포인터 파일이 "구 00-90
> 폴더 체계는 폐기됨 — 현재 2층 구조"라고 명시하고 저장 위치를 `AKM-You/knowledge`로 지정한다. 따라서 이관 대상은
> AKM-You(본체)뿐이고, youdefine-akm(프레임워크)은 포인터만 등록한다. (youdefine-akm의 00-90 폴더 내부에 옛
> 데이터가 남았는지는 staging 실패로 미확인 — 운영포인터가 그 체계를 폐기로 선언했으므로 현행 본체는 AKM-You로 본다.)

> 2026-08-03 재배치 확인: 사용자가 "`D:\10_Agent_Team\yousam_agents\skills`가 `C:\YouDefine-Local\skills`로
> 재배치되었음"이라고 알려와, `device_list_dir`로 두 경로를 대조했다 — 파일명·크기·mtime이 전 항목 완전히
> 일치해 반영했다(판단 31). 두 경로가 별칭/동기화 관계인지, 물리적으로 완전히 분리된 폴더인지는 미확진 —
> 필요하면 사용자에게 재확인 요청. 이 표·§5의 해당 행을 C:로 갱신했다.

> 2026-08-03 확인: `D:\OpenClawData\Claude\YouDefine`은 이 표 어디에도 등록되지 않은 폴더다.
> 이 기기에 연결(connected)돼 있다는 사실만으로 설계에 포함되는 것은 아니다(k-doc-system 판단 25) —
> 실제로 열어보니 방과후 산출물의 고아 사본(구버전 출석부)만 들어 있었고, 정식 산출물은 이미
> `D:\Workspace\Projects\afterschool-engine\data\output\`에서 자체 파이프라인으로 관리되고 있었다. 방과후 관련 산출물 관리는
> `D:\Workspace\Projects\afterschool-engine` 하나로 일원화한다 — `D:\OpenClawData\Claude\YouDefine`은 이후 사용하지 않는다.

## 6. 적용 대상 — 이 OS가 돌리는 실제 업무

| 업무 | 적용 방식 | case 문서 |
|---|---|---|
| 드론 방과후 알림장 (5개교) | 하네스(발송 로그·검수) + 루프(생성·대조·재시도) | [[case-drone-notice]] 📝 |
| 4대 플랫폼 콘텐츠 제작 | 원소스 멀티유즈 파이프라인 + 멀티에이전트 병렬 변환 | [[case-content-pipeline]] 📝 |
| 강의안·교육자료 제작 | 위키 선조회(개념·인문학·환경 자료) + 스킬 실행 | (추후 등록) |

> 2026-08-03 정정: case-drone-notice·case-content-pipeline은 2026-07-30에 이미 작성되어
> INDEX.md에서도 📝로 표기돼 있었다. 이 표의 ⬜ 표기가 갱신되지 않은 동기화 누락이었다
> (본 문서 8장의 자체 검수 기준 위반) — 실제 상태(📝 draft)로 정정.

## 7. 로드맵

| 단계 | 내용 | 조건 |
|---|---|---|
| 1 (완료) | 규칙·개념층·원장 구축 | — |
| 2 (진행) | 설계서(이 문서) 작성, case 문서로 실전 검증 | 실제 업무에 ①~⑤ 흐름 적용 |
| 3 | draft → confirmed 승격 | 검수 체크리스트 통과 + case 검증 |
| 4 | qmd 검색 연결 | 문서 수십 개 도달 시 |
| 5 | 멀티에이전트 병렬 운영 | 고가치·병렬화 작업 발생 시 |

> 2026-08-03 메모: case-drone-notice의 "다음 단계"(발송 로그·k-notice-writing.md)를 실행해
> ①~⑤ 수명주기를 처음으로 실제 돌렸다(action-ledger #11). 그러나 3단계(confirmed 승격) 조건은
> "검수 체크리스트 통과 + case 검증"이며, 발송 로그가 실제 알림장 발송에 아직 쓰이지 않았으므로
> 이번 라운드에서도 confirmed 승격은 보류한다 — 임의 승격하지 않는다(k-doc-system 판단 20).

> 2026-08-03 1차 승격 심사(action-ledger #17): "case 검증"의 실무 기준을 "델타 이력에 독립 재사용 기록이
> 있는가"로 구체화하고(판단 28), "depends_on 대상도 confirmed여야 함" 규칙(판단 27)을 추가해 전체 draft
> 문서에 적용했다. 결과: [[ontology]]·[[k-doc-system]] 2건만 두 조건을 모두 충족해 confirmed로 승격.
> harness-engineering이 의존 사슬의 뿌리인데 아직 case로 검증되지 않아, 그에 의존하는 loop-engineering·
> harness-vs-loop·multi-agent·double-entry-knowledge는 함께 보류됐다 — case-drone-notice 또는
> case-content-pipeline이 실제로 한 번 끝까지 실행되면 다음 심사에서 재평가한다.

## 8. 이 설계서의 검수 기준

- 이 문서에 개념 설명이 **복사되어 있으면 검수 실패** — 링크로 교체할 것.
- 구성요소 표의 상태 아이콘이 INDEX.md와 다르면 동기화 누락 — 갱신할 것.
- 새 개념·case가 추가되면 3장·6장 표와 frontmatter relations에 반영할 것.
