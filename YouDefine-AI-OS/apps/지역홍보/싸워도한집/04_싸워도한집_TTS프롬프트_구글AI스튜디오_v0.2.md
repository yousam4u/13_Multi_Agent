---
id: one-house-60s-tts-prompts
title: 「싸워도 한 집」 구글 AI 스튜디오 TTS 프롬프트 v0.2 — 사투리 자연스럽게
type: output
status: draft
version: 0.2
created: 2026-12-18
updated: 2026-12-18
owner: You쌤
change_note: "v0.2 — 사투리를 자연스럽게 내기 위해 ① 대사 자체를 경남 어법으로 다듬고 ② 스타일 지시를 '억양 규칙' 중심으로 다시 씀 ③ 보이스 디자인에 출신·생활 배경을 넣음"
based_on:
  - 04_싸워도한집_TTS프롬프트_구글AI스튜디오_v0.1
sources:
  - "Google AI Studio 문서 Text-to-speech generation, 2026-12-18 확인 (대사는 그대로 읽힘, 지시는 style 칸, 꺾쇠 태그는 영어)"
tags: [지역홍보, 창원, 싸워도한집, TTS, 사투리, 구글AI스튜디오]
---

# 「싸워도 한 집」 TTS 프롬프트 v0.2 — 사투리 자연스럽게

## 0. 결론 먼저

AI 음성이 사투리를 어색하게 내는 이유는 대부분 **세 가지**다. 이번 버전은 셋을 다 고쳤다.

| 원인 | v0.1 | v0.2에서 바꾼 것 |
|---|---|---|
| ① 대사 글자가 표준어에 가깝다 | "니는 어디 가 볼래?" | **글자부터 경남 어법으로**: "니 어데 가 볼끼고?" (§2) |
| ② 지시가 막연하다 ("경상도 말투로") | `natural South Gyeongsang Korean dialect` | **억양 규칙을 구체적으로**: 높낮이 차이, 문장 끝 처리, 서울 억양 금지 (§3) |
| ③ 목소리에 '출신'이 없다 | 성격만 설명 | **태어나고 자란 곳 · 서울에 살아 본 적 없음 · 평소 쓰는 말**까지 넣음 (§4) |

> 사투리 대사안(§2)은 지역 출신 검수 전 **제안**이다. 채택하면 대본 v0.2 · 상세 대본 v0.1의 자막도 같이 고쳐야 한다(§2 끝 표).

---

## 1. 경남 말투를 AI에게 설명하는 법 (원리)

| 특징 | 설명 | 프롬프트에서 쓰는 말 |
|---|---|---|
| 높낮이 말투 | 경상도 말은 **음의 높낮이(고저)** 로 뜻과 감정을 싣는다. 서울말처럼 평평하지 않다 | `pitch-accent based intonation with clear high-low pitch contrast` |
| 문장 끝 | 끝을 길게 끌지 않고 **짧고 단단하게** 끊는다. 질문은 끝이 내려가는 경우가 많다 | `short, firm sentence endings`, `questions often fall at the end instead of rising` |
| 리듬 | 음절이 빠르게 붙어 나오고 중간에 힘이 실린다 | `quick, compact rhythm` |
| 의문문 | 무엇 · 어디 등 의문사가 있으면 **-노 / -고**, 예 · 아니오 질문은 **-나 / -가** | 대사 글자로 처리 (§2) |
| 금지 | 서울 억양, 과장된 코미디 사투리 | `never standard Seoul intonation, not a caricature or comedy accent` |

> 위 특징은 경상 방언의 일반적인 특징을 정리한 것이다. 마산 · 창원 · 진해 사이의 미세한 차이는 **확인 필요**(지역 출신 검수).

---

## 2. 사투리 강화 대사안 (대사 칸에 넣는 글자)

기준: 컷 길이 안에 들어가도록 음절 수를 유지하거나 줄였다(허용치 = 컷 길이 × 4).

| 파일 | 컷 | v0.1 대사 | **v0.2 대사 (사투리 강화)** | 바꾼 이유 |
|---|---|---|---|---|
| 01a·b·c | 1-1 | 니는 어디 가 볼래? | **니 어데 가 볼끼고?** | '어데', 의문사 질문 끝 '-고' (7음절) |
| 02 | 2-1 | 마, 형이 원조다. | **마, 행님이 원조다.** | 맏형이 스스로를 '행님'이라 부르는 허세 (6음절) |
| 03 | 2-2~2-3 | 바다도, 아구찜도, | 바다도, 아구찜도, | 그대로 |
| 04 | 2-4 | 다 내한테서 시작됐다 아이가. | **다 내한테서 시작된 기다 아이가.** | '-ㄴ 기다(-ㄴ 거다)'로 자랑을 굳힘 (13음절, 3.5초 허용 14) |
| 05 | 3-1~3-4 | 정리하면, 길 반듯하고, 호수 있고, 자전거 있다. 끝. | **정리하모, 길 반듯하고, 호수 있고, 자전거 있다. 끝.** | '-하면 → -하모' 한 군데만. 둘째는 가장 덜 사투리 쓰는 인물 |
| 06 | 3-5 | 그기 다가? | 그기 다가? | 그대로 (예·아니오 질문 '-가', 이미 자연스러움) |
| 07 | 4-1 | 사진은 내가 제일 잘 나온다. | **사진은 내가 젤로 잘 나온다.** | '젤로' (11음절) |
| 08a·b | 4-2 | 벚꽃! | 벚꽃! | 그대로 |
| 09 | 4-3 | 나 벚꽃만 있는 거 아이다! | **내 벚꽃만 있는 기 아이다!** | '나 → 내', '거 → 기' (10음절) |
| 10 | 4-4~4-5 | 바다도 있고, 골목도 있다. | 바다도 있고, 골목도 있다. | 그대로 |
| 11 | 5-1 | 내가 원조라 캤제! | 내가 원조라 캤제! | 그대로 |
| 12 | 5-1 | 동선이 안 맞다고! | **동선이 안 맞다 안 카나!** | '안 카나(했잖아)' |
| 13 | 5-1 | 사진 찍자니까! | **사진 찍자 카이!** | '카이(하니까)' |
| 14 | 6-2~6-3 | 고마해라. 손님 왔다. | 고마해라. 손님 왔다. | 그대로 (이미 자연스러움) |
| 15 | 7-1~7-2 | 어서 온나. 마이 무라. | **어서 온나. 마이 묵으래이.** | 끝의 '-래이'로 정을 더함 (선택. 원래대로 '마이 무라'도 가능) |

**채택 시 자막(표준어 병기) 변경**

| 대사 | 표준어 병기 |
|---|---|
| 니 어데 가 볼끼고? | 너는 어디 가 볼 거야? |
| 마, 행님이 원조다. | 형님이 원조야. |
| 다 내한테서 시작된 기다 아이가. | 다 나한테서 시작된 거잖아. |
| 사진은 내가 젤로 잘 나온다. | 사진은 내가 제일 잘 나와. |
| 내 벚꽃만 있는 기 아이다! | 나 벚꽃만 있는 거 아니야! |
| 동선이 안 맞다 안 카나! | 동선이 안 맞는다니까! |
| 사진 찍자 카이! | 사진 찍자니까! |
| 마이 묵으래이. | 많이 먹어. |

---

## 3. 대사별 스타일(Style) 프롬프트 — 억양 규칙 중심

### 3-1. 인물별 공통 꼬리말 (모든 Style 끝에 붙임)

| 인물 | 꼬리말 (그대로 복사) |
|---|---|
| 마산 | `Native Masan speaker from South Gyeongsang, Korea. Pitch-accent based intonation with strong high-low contrast, quick compact rhythm, short firm sentence endings. Never standard Seoul intonation, not a caricature.` |
| 창원 | `Native Changwon speaker from South Gyeongsang, Korea. Mild but clearly local pitch-accent intonation, flat and controlled, short clipped endings. Never standard Seoul intonation, not a caricature.` |
| 진해 | `Native Jinhae speaker from South Gyeongsang, Korea. Lively pitch-accent intonation with playful high-low jumps, quick rhythm, short endings. Never standard Seoul intonation, not a caricature.` |
| 엄마 | `Native South Gyeongsang woman in her sixties who has lived in Masan all her life. Low, steady pitch-accent intonation, endings fall and stop short, unhurried. Never standard Seoul intonation, not a caricature.` |

### 3-2. 대사별 표 (Style = 앞부분 + 꼬리말)

| 파일명 | 목소리 | Style 앞부분 (감정 · 빠르기) | Transcript (대사 칸) |
|---|---|---|---|
| 01a_마산_어데가볼끼고.wav | masan_v2 | `Playfully challenging the listener, punchy.` + 마산 꼬리말 | `니 어데 가 볼끼고?` |
| 01b_창원_어데가볼끼고.wav | changwon_v2 | `Deadpan, matter-of-fact.` + 창원 꼬리말 | `니 어데 가 볼끼고?` |
| 01c_진해_어데가볼끼고.wav | jinhae_v2 | `Excited and teasing.` + 진해 꼬리말 | `니 어데 가 볼끼고?` |
| 02_마산_행님이원조다.wav | masan_v2 | `Boastful, chest out. "마" is one short, strong syllable.` + 마산 꼬리말 | `마, <short pause> 행님이 원조다.` |
| 03_마산_바다도아구찜도.wav | masan_v2 | `Proudly counting things off, bouncy.` + 마산 꼬리말 | `바다도, <long pause> 아구찜도,` |
| 04_마산_시작된기다.wav | masan_v2 | `Smug, the final "아이가" rises then drops, as if stating the obvious.` + 마산 꼬리말 | `다 내한테서 <short pause> 시작된 기다 <short pause> 아이가.` |
| 05_창원_정리하모.wav | changwon_v2 | `Calm and precise like a short briefing, each phrase clipped, emotionless, a firm stop on "끝".` + 창원 꼬리말 | `정리하모, <long pause> 길 반듯하고, <long pause> 호수 있고, <long pause> 자전거 있다. <short pause> 끝.` |
| 06_마산_그기다가.wav | masan_v2 | `Dismissive, speaking rapidly; the question falls at the end.` + 마산 꼬리말 | `<snort> 그기 다가?` |
| 07_진해_젤로잘나온다.wav | jinhae_v2 | `Pleased with himself, bright.` + 진해 꼬리말 | `사진은 <short pause> 내가 젤로 잘 나온다.` |
| 08a_마산_벚꽃.wav | masan_v2 | `Delighted, short.` + 마산 꼬리말 | `벚꽃!` |
| 08b_창원_벚꽃.wav | changwon_v2 | `Mildly pleased, short and flat.` + 창원 꼬리말 | `벚꽃!` |
| 09_진해_벚꽃만있는기아이다.wav | jinhae_v2 | `Cutely indignant and wronged, high pitch; "아이다" jumps up then snaps short.` + 진해 꼬리말 | `내 벚꽃만 <short pause> 있는 기 아이다!` |
| 10_진해_바다도골목도.wav | jinhae_v2 | `Soft and proud, the second sentence more satisfied.` + 진해 꼬리말 | `바다도 있고, <long pause> 골목도 있다.` |
| 11_마산_난장.wav | masan_v2 | `Heated and loud, speaking rapidly, arguing.` + 마산 꼬리말 | `내가 원조라 캤제! 내가 원조라 캤제!` |
| 12_창원_난장.wav | changwon_v2 | `Frustrated, voice rising, speaking rapidly.` + 창원 꼬리말 | `동선이 안 맞다 안 카나! 동선이 안 맞다 안 카나!` |
| 13_진해_난장.wav | jinhae_v2 | `Pleading and whiny, high pitch, speaking rapidly.` + 진해 꼬리말 | `사진 찍자 카이! 사진 찍자 카이!` |
| 14_엄마_고마해라.wav | mom_v2 | `Quiet, low and calm, never shouting. Heavy weight on the first syllable "고". One word is enough to silence everyone. Speaking slowly.` + 엄마 꼬리말 | `고마해라. <long pause> <long pause> 손님 왔다.` |
| 15_엄마_어서온나.wav | mom_v2 | `Warm and welcoming to a guest, a smile in the voice, speaking slowly; "묵으래이" softly drawn out at the end.` + 엄마 꼬리말 | `어서 온나. <long pause> 마이 묵으래이.` |

> 따옴표 안 한국어(`"마"`, `"아이가"`)는 Style 칸에만 쓴다. Style 칸은 읽히지 않으므로 어느 음절에 힘을 줄지 한국어로 짚어 줘도 된다.

---

## 4. 보이스 디자인 v2 — '출신'을 넣은 설명

v0.1에서 만든 목소리를 지우지 말고, 아래 설명으로 **새로 만들어** `_v2`로 저장한 뒤 들어 보고 비교한다.

### ① 마산 — `masan_v2`

```
A 34-year-old Korean man born and raised in Masan, South Gyeongsang. He has never lived in Seoul and speaks only in his local dialect, the way men talk at the Masan fish market. Low, thick, chesty voice with a slight rasp. Loud, boastful big-brother energy but warm underneath. Strong pitch-accent intonation with clear high-low contrast, quick compact rhythm, short firm sentence endings. Never a Seoul accent, never a comedy caricature.
```

### ② 창원 — `changwon_v2`

```
A 31-year-old Korean man born and raised in Changwon, South Gyeongsang, working as a factory planning engineer. He speaks his local dialect but keeps it controlled and tidy, like someone giving a short report to his team. Clear, crisp mid-range voice, calm and unemotional. Mild but unmistakably Gyeongsang pitch-accent intonation, clipped short endings. Never a Seoul accent, never a caricature.
```

### ③ 진해 — `jinhae_v2`

```
A 24-year-old Korean man born and raised in Jinhae, South Gyeongsang, who loves photography and old alleys. He speaks his hometown dialect naturally with friends and family. Bright, light, slightly high-pitched youthful voice, cheerful and bouncy, cutely indignant when teased. Lively Gyeongsang pitch-accent intonation with playful high-low jumps and short endings. Never a Seoul accent, never a caricature.
```

### ④ 엄마 — `mom_v2`

```
A 62-year-old Korean woman who has lived her whole life in Masan, South Gyeongsang, raising three sons and cooking for the whole family. She speaks only in the local dialect. Low, calm, slightly husky and warm voice. Few words, never shouts; one quiet word stops everyone. Deeply kind to guests. Steady Gyeongsang pitch-accent intonation, endings fall and stop short, unhurried pace. Never a Seoul accent, never a caricature.
```

### 4-1. 목소리 라이브러리에서 찾아보기 (선택)

공식 문서에 따르면 기본 목소리 30개 외에 **언어 · 지역 억양별로 수백 개의 확장 목소리(Extended Voice Library)** 가 있고, AI 스튜디오에서 걸러 듣기가 된다. 언어를 한국어로 걸러 **경상도 억양 목소리가 있는지 확인**해 본다(있는지 여부는 확인 필요). 있다면 그 목소리를 바탕으로 보이스 리믹스(Voice remixing)하는 것이 가장 자연스럽다.

---

## 5. 시험 순서와 판정

1. **엄마 14번**: v0.1 목소리와 v2 목소리로 각각 3번씩 생성 → 가장 자연스러운 것 고르기.
2. **마산 04번**("시작된 기다 아이가"): 사투리 끝맺음이 가장 많이 들어간 대사라 억양 시험에 좋다.
3. **진해 09번**: 높낮이가 튀는지, 너무 과장되지 않은지 확인.
4. 고른 목소리 · 설정으로 나머지를 만든다.

| 들리는 문제 | 고치는 방법 |
|---|---|
| 아직 서울말처럼 평평함 | Style 앞부분에 `Exaggerate the high-low pitch contrast slightly.` 추가 |
| 너무 과장됨(개그 사투리) | `Keep it subtle and everyday, like talking to family at home.` 추가 |
| 질문 끝이 서울식으로 올라감 | 해당 대사 Style에 `The question ends with a falling pitch, not rising.` 추가 |
| '기', '카이', '래이' 등을 어색하게 읽음 | 같은 설정으로 2~3번 더 생성. 그래도 어색하면 v0.1 대사로 되돌림 |
| 컷 길이를 넘김 | `<long pause>` → `<short pause>`로 줄이고, 그래도 길면 Style에 `speaking a bit faster` |

**최종 판정**: 경남 출신 1~2명이 들었을 때 "우리 동네 사람 같다"가 나오면 통과(상세 대본 HOLD 2와 같은 검수).

---

## 🔴 확인 필요

1. §2 사투리 대사안의 자연스러움과 마산 · 창원 · 진해 간 차이 — 지역 출신 검수.
2. 확장 목소리 라이브러리에 경상도 억양 한국어 목소리가 있는지 — AI 스튜디오에서 확인.
3. 대사안 채택 시 대본 · 상세 대본 · 자막을 함께 고칠지 결정.
