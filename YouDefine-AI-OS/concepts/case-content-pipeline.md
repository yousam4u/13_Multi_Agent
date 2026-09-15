---
id: case-content-pipeline
title: 콘텐츠 원소스 멀티유즈 파이프라인 (ContentFlow)
type: case
status: draft
version: 0.4
updated: 2026-08-03
owner: You쌤
tags: [사례, 콘텐츠, 자동화, 하네스, SNS]
relations:
  depends_on: [harness-engineering, double-entry-knowledge]
  related: [case-afterschool-3gen, case-drone-notice, contentflow-log]
sources:
  - knowledge/contentflow-command.md (명령 스펙)
  - knowledge/yousam-persona.md (페르소나 SSOT)
aliases: [ContentFlow, 콘텐츠플로우, 7플랫폼 배포]
---

# 콘텐츠 원소스 멀티유즈 파이프라인 (ContentFlow)

> **정의** | ContentFlow는 원본 콘텐츠 1편을 You쌤 페르소나로 7개 플랫폼 초안으로 변환하는 하네스형 콘텐츠 배포 파이프라인이다.

## 출처

방과후 자동화 1.5세대(`AfterSchool-Pro`, 현재 아카이브)의 `/content-flow` 슬래시 명령에서 이전됨. 2026-07-30 YouDefine-AI-OS로 통합 결정([[case-afterschool-3gen]] P3). 방과후 서류 자동화와 무관한 독립 콘텐츠 자산이라 이 프로젝트의 콘텐츠·SNS 자동발행 체계로 승격.

## 핵심 원리 — 하네스형 파이프라인

원본 1편 → 페르소나 로드 → 핵심 3메시지 추출 → **사실 검수(자기검증)** → 7플랫폼 변환 → **글자수 결정론적 검증** → GEO 키워드 → 톤 검증 → 출력 → 아카이브 기입. 총 9단계이며, 각 단계에 검증 게이트가 박혀 있어 "빠르게 만들되 틀리지 않게" 한다(하네스 원리 [[harness-engineering]]).

## 7플랫폼

인터넷신문(1,000자+, GEO), 스레드(≤500자), 네이버블로그(SEO 800자+), 인스타그램(카드뉴스 5~10장+캡션 ≤2,200자), X(≤280자), 구글블로그(한·영 병행), 페이스북(300~800자). ※ INDEX 초안의 "4대 플랫폼"은 platform-content-writer 스킬 기준이며, ContentFlow는 그 상위 7종 세트.

## 운영 모드 — Strict Harness

초안 생성까지만 자동, **실제 게시는 You쌤 승인**(발행 자동화 금지). 안정화 후 Adaptive(일부 자동 게시)로 점진 전환. 매 실행 1행을 [[contentflow-log]](`ledger/contentflow-log.md`)에 복식 기입([[double-entry-knowledge]]). 변환된 초안을 파일로 남길 때는 `outputs/case-content-pipeline/<YYYY-MM>/`에 저장한다(문서 작성 원칙 §1-2).

## 이전 상태 (2026-08-03, 갱신)

가치 자산 물리 이전 완료 → 이 프로젝트 `knowledge/`:
- 페르소나 SSOT: `knowledge/yousam-persona.md`
- ContentFlow 명령 스펙: `knowledge/contentflow-command.md`
- 하네스 3부작: `knowledge/afterschool-harness/`

✅ 2026-08-03(실행 원장 #12): `knowledge/contentflow-command.md` 스펙 사본 기준으로 단계 0(페르소나 로드) 경로를
`knowledge/yousam-persona.md`로 재배선하고, 단계 9(아카이브)를 구 xlsx·doc_gen_lib 스크립트 대신
[[contentflow-log]]에 직접 append하는 방식으로 전환 완료.

✅ 2026-08-03(실행 원장 #13): 사용자가 정본 `content-flow.md`의 실제 내용을 직접 붙여넣어 확인해줬다 —
구 페르소나 경로·구 xlsx 아카이브 방식 그대로였음(스펙 사본의 2026-07-30 상태와 동일). 스펙 사본과 같은 내용으로
갱신한 정본 전체 텍스트를 사용자에게 파일로 전달 완료. 정본 파일의 정확한 로컬 경로는 이 세션에서 접근 가능한
폴더 밖이라 끝내 특정하지 못했다(D:\OpenClawData\Skill, D:\10_Agent_Team\yousam_agents\skills 모두 확인 실패).

⚠️ 남은 수동: 전달받은 갱신본을 사용자가 실제 정본 파일 위치에 직접 붙여넣어야 한다. 구 아카이브 xlsx의
과거 실행 기록도 이관되지 않았다([[contentflow-log]] 참고).

✅ 2026-08-03(실행 원장 #16): 산출물 저장 위치를 `outputs/case-content-pipeline/<YYYY-MM>/`로 확정하고 폴더를
만들었다(문서 작성 원칙 §1-2). contentflow-log에 `산출물` 열을 추가해 연결. 명령 정본 단계 9에 실제 파일 저장
스텝을 추가하는 것은 이번 라운드 범위 밖 — 다음 정본 갱신 때 함께 반영(사용자 중복 붙여넣기 방지).
