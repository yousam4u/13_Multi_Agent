---
id: brain-storybook-cleanup-plan-2026-09
title: 동화 자동제작(Brain-StoryBook) 폴더 정리 계획 — 플랫폼 CMS 연결 전 첫걸음
type: workboard
status: draft
version: 0.1
created: 2026-09-12
updated: 2026-09-12
owner: You쌤
semantic_role: procedure
scope: project
scope_id: brain-storybook
authority: working
freshness: current
tags: [동화, storybook, 정리, CMS, 모듈]
relations:
  depends_on: [modular-system-map]
---

# 동화 자동제작 폴더 정리 계획 (2026-09)

> 목적 | owner 결정(2026-09-12, modular-system-map §5-1): 동화 자동제작은 새 블록을 만들지 않고 **플랫폼 콘텐츠 창고(contents 표)** 에 붙인다. 붙이기 전에 폴더를 "재료 / 결과물 / 보관"으로 나눈다. 이 문서는 계획이며 **파일은 아직 옮기지 않았다**.

## 1. 지금 상태 (2026-09-12 실물 조사)

- 위치: `E:\Workspace\Projects\02_콘텐츠제작\Brain-StoryBook\`
- 파일 유형: md 107 · txt 19 · json 14 · py 10 · html 7 · pdf 6 · 이미지 10 · pptx 2 · docx 3 · 영상/음성 3
- 한 폴더에 세 가지가 섞여 있다: (a) 동화를 만드는 도구·프롬프트, (b) 강의·실습 가이드와 발표 자료, (c) 카톡 캡처·음성 메모 같은 원자료.

## 2. 세 칸으로 나누기

| 칸 | 무엇을 넣나 | 지금 있는 것 (예) | 새 위치 |
|---|---|---|---|
| **A. 재료 (엔진)** | 동화를 만드는 프롬프트·스크립트·스타일·템플릿 | `children_story_harness/` (prompts step1~4, scripts, styles, templates), `harvard_medical_story_harness/`, `skills/` | `Brain-StoryBook\harness\` 아래로 모음 (폴더 이름만 정리, 내용 불변) |
| **B. 결과물** | 완성된 동화 1편 단위: 대본·캐릭터·씬 프롬프트·이미지·영상·음성 | `output/`, `step1-대본.pdf`, `step2-캐릭터.pdf`, `step3-씬프롬프트.pdf`, `차오름1~5.jpg`, `차오름 음성.m4a`, `STEP5_오디오_최종영상_헤이젠.md` | `Brain-StoryBook\stories\<동화제목>\` — 동화 하나 = 폴더 하나 (첫 후보: "차오름") |
| **C. 보관 (교육·원자료)** | 실습 가이드·발표 자료·블루프린트·카톡 캡처·음성 메모 | `AI_동화작가_실습가이드.*`, `AI_동화작가_New_실습가이드(260531)/`, `*.pptx`, `Gyeongnam_AI_Business_Blueprint_(6).pdf`, `KakaoTalk_*`, `음성 260529_*.m4a`, `ai_prompt_guide.html`, `수입번역 도서폐해…html` | `Brain-StoryBook\_archive\2026-05_교육자료\` |
| 확인 필요 | 정체 미확인 | `vercel_deploy/`, `[다음을 꼭 입력해주세요.].txt`, `.gitignore` 4개 | owner가 알려주면 배치 |

원칙: **삭제 없음, 이동만.** 옮기기 전 현재 목록을 `_archive\before-2026-09-12.txt`로 남긴다.

## 3. 플랫폼 CMS에 붙이는 순서 (정리 뒤)

1. B칸의 동화 1편(차오름)을 골라 플랫폼 `contents` 표에 1행 넣는다 — slug·type(story)·title·summary·body_md(대본)·external_url(영상 위치)·status(draft). 손으로 1회.
2. 그 행을 `/admin/social`(social_posts)에서 채널별 초안으로 변환해 본다 — 기존 SNS 흐름 그대로.
3. 1·2가 손으로 한 번 통과하면, `children_story_harness/scripts/run_pipeline.py` 끝에 "contents 1행 INSERT" 단계를 붙인다 (Supabase RPC, ENGINE_SECRET 방식은 방과후엔진 supabase_bridge 참고).
4. 영상 결과물은 새 표 대신 기존 `video_projects`(7/6 1건)를 재사용한다.

## 4. 하지 않는 것

- 원자료(카톡 캡처·음성)를 CMS에 올리지 않는다. 개인 얼굴·목소리가 들어 있을 수 있다.
- 폴더 정리와 CMS 연결을 한 번에 하지 않는다. 정리(2장) → 손으로 1편(3장 1·2) → 자동화(3장 3) 순서.

## 5. 다음 행동

- owner: "확인 필요" 3건의 정체, 첫 동화 제목이 "차오름"이 맞는지 확인.
- 확인되면 2장의 이동을 실행하고, 이동 결과를 실행 원장에 1행 기록.
