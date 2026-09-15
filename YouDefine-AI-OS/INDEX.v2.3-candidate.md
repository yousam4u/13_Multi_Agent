---
id: index
title: YouDefine-AI-OS 지도
type: moc
status: confirmed
version: 2.3
updated: 2026-08-12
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
| [[akm-metadata-standard]] | Source·Knowledge·Context·Procedure·Evaluation·Output 메타데이터 표준 | ✅ |
| [[verification-policy]] | Risk Tier·Evidence·Correction Gate·HOLD·승격 검증 정책 | ✅ |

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

### 적용 사례 (case)

| 문서 | 요약 | 상태 |
|---|---|---|
| [[case-drone-notice]] | 드론 수업 알림장 자동화에 루프 구조 적용 (발송 로그·k-notice-writing 연결) | 📝 |
| [[case-content-pipeline]] | 원본 1편→7플랫폼 초안 변환 파이프라인 (ContentFlow) | 📝 |

## 원장 (knowledge/ · ledger/) — 복식 지식 축적

| 문서 | 요약 | 상태 |
|---|---|---|
| [[action-ledger]] | 모든 작업의 추가 전용 실행 원장 (차변) | ✅ |
| [[akm-baseline-2026-08-12]] | AKM 적용 전 핵심 문서·폴더 상태 Baseline | ✅ |
| [[k-doc-system]] | 문서 시스템 운영 판단 노트 (대변) | ✅ |
| knowledge/_template.md | k-문서 작성 템플릿 | ✅ |
| knowledge/yousam-persona.md | You쌤 페르소나 SSOT (ContentFlow 로드) | ✅ |
| knowledge/afterschool-harness/ | 하네스 3부작 원전 (방과후 실증) | ✅ |
| knowledge/afterschool-legacy/ | 방과후 1세대 정리·태그치환·구조일관화 문서(구 12_Autosystem 루트) | ✅ |
| [[k-notice-writing]] | 드론 알림장 임시 변경·중복 발송 판단 원장 (대변) | 📝 |
| [[notice-log]] | 드론 알림장 발송 로그 — 호암초·가야초·장복초 (차변) | ✅ |
| [[contentflow-log]] | ContentFlow 콘텐츠배포 아카이브 로그 (차변) | ✅ |
| [[ledger-afterschool-migration-20260730]] | 방과후 자산 이전 대장 (ContentFlow·하네스·페르소나) | ✅ |
| [[ledger-afterschool-consolidation-20260731]] | 방과후 3폴더 통합·정리·엔진 재배선 대장 | ✅ |
| [[k-kakao-notice-automation]] | 카카오채널 알림장 자동 발송 방식 조사 | 📝 |

## 앱층 (apps/) — 실행 코드

| 문서 | 요약 | 상태 |
|---|---|---|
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

> 문서가 아니라 실제 업무 산출물이라 개별 항목을 이 표에 등록하지 않는다 — 규칙은 [[doc-writing-principles]] §1-2.

## 설계층 (designs/)

| 문서 | 요약 | 상태 |
|---|---|---|
| [[youdefine-os-design]] | YouDefine-AI-OS 전체 시스템 설계서 | 📝 |
| [[integration-architecture]] | 슈퍼베이스·노션·슬랙·텔레그램 4채널 fan-out 연동 설계 (허브=슈퍼베이스, 파일럿 관통 완료) | 📝 |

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

**INDEX v2.3 — 2026-08-12**
- AKM 실행 0단계: 메타데이터 표준·증거 기반 검증 정책·적용 전 Baseline 등록

**INDEX v2.2 — 2026-08-08**
- 개념 문서 6종(harness-engineering, loop-engineering, harness-vs-loop, llm-wiki, double-entry-knowledge, multi-agent) draft v0.1 → confirmed v1.0 승격 (교차 검토: 정의·출처·relations 무결성 확인). 개념층 핵심 개념 7종 전부 ✅
- 노션 허브 INDEX를 이 파일(v2.2) 기준으로 재발행

