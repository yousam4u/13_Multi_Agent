---
id: case-character-assets
title: 브랜드·캐릭터 이미지 자산 파이프라인 (TOKKIZ 등)
type: case
status: draft
version: 0.1
updated: 2026-09-16
owner: You쌤
tags: [사례, 캐릭터, 브랜드, 이미지생성, TOKKIZ]
relations:
  part_of: [youdefine-ai-os]
  has_part: []
  depends_on: [double-entry-knowledge]
  related: [case-content-pipeline]
aliases: [TOKKIZ, 토키즈, 캐릭터 자산 사례, character asset case]
sources:
  - title: "workboard/2026-09-06_AI도구별-작업기록-정리.md (내부 1차 자료 — 실제 작업 이력)"
    url: ""
---

# 브랜드·캐릭터 이미지 자산 파이프라인 (Case: Character Assets)

> **정의** | 이 문서는 Claude Chat·Midjourney 등 외부 도구로 만드는 브랜드·캐릭터 이미지 자산
> (TOKKIZ 5형제, VOLT, 드론탐사대 등)의 산출물을 이 저장소 안에 어디에 어떻게 남길지 정하는 사례다.
> [[case-content-pipeline]](ContentFlow)와는 다르다 — ContentFlow는 "글 1편 → 7플랫폼 텍스트",
> 이 사례는 "브랜드 세계관 → 캐릭터 이미지·디자인 시스템" 자산이다.

---

## 1. 업무 현황 (as-is, 2026-09-16 확인)

- 캐릭터 설계는 **Claude Chat**(브랜드·캐릭터·프롬프트 설계)에서, 실제 이미지 생성은 **Midjourney**(v6.1/v7)에서 이루어진다 — 둘 다 이 세션이 접근할 수 없는 외부 도구.
- `workboard/2026-09-06_AI도구별-작업기록-정리.md`에 기록된 실제 산출물 예: `tokki-sheet.png`(TOKKIZ 캐릭터 시트, 2026-09-02), TOKKIZ 디자인 시스템 v3(형제별 털색·눈색·시그니처 소품, 2026-09-03).
- 이 산출물들이 지금 로컬 어디에 저장되는지는 **이 문서 작성 시점 기준 미확인**(HOLD) — workboard는 "만들었다"는 이력만 기록했고 저장 경로까지는 적지 않았다.
- `outputs/` 아래에는 이 종류의 산출물을 위한 case-id 폴더가 지금까지 없었다 — [[case-content-pipeline]]과 섞어 쓰면 안 된다(성격이 다름, 위 정의 참고).

## 2. 저장 규칙 (to-be)

문서 작성 원칙 [[doc-writing-principles]] §1-2를 그대로 따른다 — **도메인이 아니라 case-id로 나눈다.**

- 위치: `outputs/case-character-assets/<YYYY-MM>/`
  - 예: `outputs/case-character-assets/2026-09/tokki-sheet.png`
- 파일명은 자유(캐릭터명·버전 등 실무 관례). 단, 저장 즉시 [[character-assets-log]](`ledger/character-assets-log.md`)에 한 행을 append하고 `산출물` 열에 정확한 경로를 남긴다.
- 외부 도구(Midjourney·Claude Chat)에서 만든 원본은 이 세션이 직접 가져올 수 없다 — **생성 직후 사람이 최종본만 다운로드해 이 폴더에 옮겨놓는 수동 단계가 필수**다. 자동화하려면 별도 워크플로우(예: Midjourney API 연동)가 있어야 하며, 그전까지는 수동이 기본값이다.

## 3. 코드/앱과의 구분

캐릭터 이미지가 실제 웹/앱에 쓰이는 코드(컴포넌트, 에셋 번들 등)로 들어가면 그건 산출물이 아니라 `apps/<app-name>/` 쪽 코드 자산이다(판단17, [[k-doc-system]]). 이 case는 **디자인 원본·시트·프롬프트 결과물**까지만 다룬다.

## 4. 다음 단계

- [ ] TOKKIZ 관련 기존 파일(`tokki-sheet.png` 등)의 현재 실제 저장 위치를 사용자에게 확인받아 `outputs/case-character-assets/2026-09/`로 이동(또는 위치 확정 후 포인터만 등록)
- [ ] `character-assets-log.md`에 지금까지의 이력(2026-09-02 TOKKIZ 시트, 2026-09-03 디자인 시스템 v3)을 소급 기입할지 여부 결정
- [ ] VOLT·드론탐사대 등 다른 캐릭터 자산도 같은 case-id 아래로 통합할지, 아니면 별도 case로 쪼갤지 판단 — 지금은 "에이전트가 만드는 브랜드 이미지 자산" 전체를 이 case 하나로 묶어 시작하고, 늘어나면 쪼갠다.
