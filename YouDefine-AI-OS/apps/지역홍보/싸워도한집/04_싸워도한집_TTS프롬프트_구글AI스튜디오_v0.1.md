---
id: one-house-60s-tts-prompts
title: 「싸워도 한 집」 구글 AI 스튜디오 TTS 상세 프롬프트 v0.1
type: output
status: draft
version: 0.1
created: 2026-12-18
updated: 2026-12-18
owner: You쌤
based_on:
  - 03_싸워도한집_60초_상세대본_v0.1 (§1 목소리 기준표, §4 녹음 대본)
sources:
  - "Google AI Studio 문서 Text-to-speech generation (aistudio.google.com/docs/speech-generation), 2026-12-18 확인"
tags: [지역홍보, 창원, 싸워도한집, TTS, 구글AI스튜디오, Gemini]
---

# 「싸워도 한 집」 구글 AI 스튜디오 TTS 상세 프롬프트 v0.1

## 0. 결론 먼저

1. **목소리 4개를 먼저 '보이스 디자인'으로 만든다**(§2). 한 번 만들면 15개 대사 내내 같은 목소리가 유지된다.
2. 대사는 **한 컷 묶음씩 따로** 만든다(§3, 15개 파일). 스타일 칸에는 연기 지시를, 대사 칸에는 **읽을 글자만** 넣는다.
3. **엄마 14번부터 시험**한다. 사투리 억양이 어색하면 §4 순서대로 고친다.

---

## 1. 꼭 알아야 할 규칙 (공식 문서 기준, 2026-12-18 확인)

| 규칙 | 뜻 | 이 작업에서 |
|---|---|---|
| 대사 칸 = 그대로 읽힘 | Gemini 3.8 TTS는 입력 글을 **한 글자도 빼지 않고 읽는다**. 괄호 지시를 넣으면 그것도 읽어 버림 | 대사 칸에는 경남 말투 대사만. "(낮게)" 같은 지시는 절대 넣지 않음 |
| 스타일(Style) 칸 = 한 대사 전체의 톤 | 감정 · 빠르기 · 음높이 · 말투를 여기에 씀 | 아래 표의 "Style" 문장을 그대로 붙여 넣기 |
| 꺾쇠 태그 `<...>` = 그 순간의 소리 · 쉼 | `<short pause>`, `<long pause>`, `<sigh>`, `<laugh>`, `<snort>` 등. **한국어 대사라도 태그는 영어로** | 쉼 `/`는 `<short pause>`, `//`는 `<long pause>`로 바꿈 |
| 강조 | 문장부호(쉼표 · 말줄임표 · 느낌표)로 리듬을 만든다 | 한국어는 대문자가 없으니 문장부호와 쉼 태그로 조절 |
| 다중 화자 | 한 번에 **최대 2명**, 그리고 미리 만든 기본 목소리만. 직접 디자인한 목소리는 **한 대사씩 따로** 만들어 이어 붙임 | 1번(형제 3명 동시)과 8번(형 2명 동시)은 각자 따로 만들어 편집에서 겹침 |
| 출력 | WAV, 24kHz, 모노 | 편집 프로그램에 바로 넣으면 됨 |

> 출처: Google AI Studio 문서 「Text-to-speech generation (TTS)」 — 대사는 그대로 읽힌다(verbatim transcript), style 칸과 꺾쇠 태그 구분, 다중 화자 2명 제한. 모델명은 문서 기준 `Gemini 3.8 Flash TTS`.
> **확인 필요**: AI 스튜디오 화면의 메뉴 이름(예: Voice design, Style instructions)은 화면 개편에 따라 다를 수 있다.

---

## 2. 목소리 4개 만들기 (보이스 디자인)

AI 스튜디오 → **Generate speech(음성 생성)** → **Voice design(보이스 디자인)** 에서 아래 영문 설명을 붙여 넣고 미리듣기 → 마음에 들면 저장. 이름은 아래 "저장 이름"으로 통일한다.

> 영어로 쓰는 이유: 목소리 묘사는 영어 지시가 더 안정적이다. 실제 대사는 한국어로 넣으면 자동으로 한국어로 읽는다.

### ① 첫째 마산 — 저장 이름 `masan_v1`

```
A Korean man in his mid-30s from Masan, South Gyeongsang Province. Low, thick, chesty voice with a warm rasp. Loud and boastful but lovable, like a big brother who brags but always feeds his younger siblings. Strong natural Gyeongsang dialect intonation with rising sentence endings. Medium pace that speeds up when excited.
```

### ② 둘째 창원 — 저장 이름 `changwon_v1`

```
A Korean man in his early 30s from Changwon, South Gyeongsang Province. Clear, crisp, slightly nasal mid-range voice. Calm, precise and emotionless, like an engineer giving a short briefing. Speaks fast in short clipped phrases. Mild, flat Gyeongsang dialect intonation, the most standard-sounding of the brothers.
```

### ③ 막내 진해 — 저장 이름 `jinhae_v1`

```
A Korean man in his mid-20s from Jinhae, South Gyeongsang Province. Bright, light, slightly high-pitched youthful voice. Cheerful and bouncy, playful like a younger brother, becomes cutely indignant when teased. Natural Gyeongsang dialect with lively pitch jumps at the ends of sentences. Fast, springy pace.
```

### ④ 엄마 — 저장 이름 `mom_v1`

```
A Korean woman in her early 60s from South Gyeongsang Province. Low, calm, slightly husky and warm voice. Says few words, never shouts; a single quiet word is enough to stop her sons. Deeply affectionate toward guests. Natural Gyeongsang dialect with falling sentence endings. Slow pace with pauses between phrases.
```

### 보이스 디자인을 못 쓸 때: 기본 목소리 후보

공식 기본 목소리 30개 중 성격이 맞는 것. **성별 · 나이는 목록에 표시되지 않으니 반드시 미리듣기로 확인**한다.

| 인물 | 1순위 | 2순위 | 고른 이유(공식 설명) |
|---|---|---|---|
| 마산 | Algenib | Orus | Gravelly(거친 결) / Firm(단단함) |
| 창원 | Iapetus | Charon | Clear(또렷함) / Informative(설명조) |
| 진해 | Puck | Fenrir | Upbeat(밝음) / Excitable(들뜸) |
| 엄마 | Sulafat | Gacrux | Warm(따뜻함) / Mature(성숙함) |

---

## 3. 대사별 프롬프트 (15개)

공통 설정: 모델 **Gemini 3.8 Flash TTS**, 단일 화자(Single speaker), 출력 WAV.
작업 순서: 목소리 선택 → **Style 칸**에 Style 문장 → **대사 칸**에 Transcript → 생성 → 파일명대로 저장.

공통 말투 문구(모든 Style 끝에 이미 포함): `natural South Gyeongsang Korean dialect`

| 파일명 | 컷 · 목표 길이 | 목소리 | Style (스타일 칸) | Transcript (대사 칸, 그대로) |
|---|---|---|---|---|
| **01a_마산_니는어디가볼래.wav** | 1-1 · 1.5초 | masan_v1 | `playful and challenging, pointing at the listener, quick and punchy, natural South Gyeongsang Korean dialect` | `니는 어디 가 볼래?` |
| **01b_창원_니는어디가볼래.wav** | 1-1 · 1.5초 | changwon_v1 | `deadpan and matter-of-fact, quick, natural South Gyeongsang Korean dialect` | `니는 어디 가 볼래?` |
| **01c_진해_니는어디가볼래.wav** | 1-1 · 1.5초 | jinhae_v1 | `excited and teasing, bright, quick, natural South Gyeongsang Korean dialect` | `니는 어디 가 볼래?` |
| **02_마산_형이원조다.wav** | 2-1 · 2.5초 | masan_v1 | `boastful and proud, chest out, the first word short and strong, natural South Gyeongsang Korean dialect` | `마, <short pause> 형이 원조다.` |
| **03_마산_바다도아구찜도.wav** | 2-2~2-3 · 3초 | masan_v1 | `proudly listing things one by one with a bouncy rhythm, natural South Gyeongsang Korean dialect` | `바다도, <long pause> 아구찜도,` |
| **04_마산_시작됐다아이가.wav** | 2-4 · 3초 | masan_v1 | `smug and drawn-out, stretching the last word with a rising ending, natural South Gyeongsang Korean dialect` | `다 내한테서 <short pause> 시작됐다 <short pause> 아이가.` |
| **05_창원_정리하면.wav** | 3-1~3-4 · 8초 | changwon_v1 | `calm, flat and precise like a short briefing, clipped phrases, emotionless, a firm full stop at the end, natural South Gyeongsang Korean dialect` | `정리하면, <long pause> 길 반듯하고, <long pause> 호수 있고, <long pause> 자전거 있다. <short pause> 끝.` |
| **06_마산_그기다가.wav** | 3-5 · 0.9초 | masan_v1 | `dismissive and unimpressed, speaking rapidly, natural South Gyeongsang Korean dialect` | `<snort> 그기 다가?` |
| **07_진해_사진은.wav** | 4-1 · 2.5초 | jinhae_v1 | `cheerful and pleased with himself, bright and bouncy, natural South Gyeongsang Korean dialect` | `사진은 <short pause> 내가 제일 잘 나온다.` |
| **08a_마산_벚꽃.wav** | 4-2 · 0.7초 | masan_v1 | `delighted, like spotting something obvious, short` | `벚꽃!` |
| **08b_창원_벚꽃.wav** | 4-2 · 0.7초 | changwon_v1 | `mildly pleased, short and flat` | `벚꽃!` |
| **09_진해_벚꽃만.wav** | 4-3 · 2.2초 | jinhae_v1 | `cutely indignant and wronged, high pitch, the ending pitched up sharply, natural South Gyeongsang Korean dialect` | `나 벚꽃만 <short pause> 있는 거 아이다!` |
| **10_진해_바다도골목도.wav** | 4-4~4-5 · 4초 | jinhae_v1 | `soft and proud, warm, the second sentence more satisfied, natural South Gyeongsang Korean dialect` | `바다도 있고, <long pause> 골목도 있다.` |
| **11_마산_난장.wav** | 5-1 · 3초 | masan_v1 | `heated and loud, speaking rapidly, arguing, natural South Gyeongsang Korean dialect` | `내가 원조라 캤제! 내가 원조라 캤제!` |
| **12_창원_난장.wav** | 5-1 · 3초 | changwon_v1 | `frustrated, speaking rapidly, voice rising, natural South Gyeongsang Korean dialect` | `동선이 안 맞다고! 동선이 안 맞다고!` |
| **13_진해_난장.wav** | 5-1 · 3초 | jinhae_v1 | `pleading and whiny, high pitch, speaking rapidly, natural South Gyeongsang Korean dialect` | `사진 찍자니까! 사진 찍자니까!` |
| **14_엄마_고마해라.wav** | 6-2~6-3 · 4초 | mom_v1 | `low, calm and quiet, never shouting, heavy weight on the first syllable, speaking slowly, a single word is enough to silence everyone, natural South Gyeongsang Korean dialect` | `고마해라. <long pause> <long pause> 손님 왔다.` |
| **15_엄마_어서온나.wav** | 7-1~7-2 · 4.5초 | mom_v1 | `warm and welcoming to a guest, gentle smile in the voice, falling endings, speaking slowly, natural South Gyeongsang Korean dialect` | `어서 온나. <long pause> 마이 <short pause> 무라.` |

> 1번 · 8번은 형제들이 **동시에** 말하는 장면이다. 한 번에 여러 명을 겹쳐 말하게 할 수 없으니 a · b · c를 따로 만들고 편집에서 같은 시점에 겹친다(볼륨은 각각 -3dB).
> 3번은 화면이 2-2 → 2-3으로 바뀌는 지점(0:09.5)에 `<long pause>`가 오도록 편집에서 맞춘다. 5번 · 10번 · 14번 · 15번도 같은 방식.

---

## 4. 시험 → 고치기 순서

**먼저 14번(엄마)으로 시험**한다. 가장 짧고, 사투리 억양 차이가 가장 잘 드러난다.

| 문제 | 고치는 방법 (위에서부터 하나씩) |
|---|---|
| 표준어처럼 들림 | ① Style에 `strong` 추가: `strong natural South Gyeongsang Korean dialect` ② Style에 `like an older woman from Changwon or Masan` 추가 ③ 보이스 디자인 설명에 사투리 문장을 한 줄 더 강조 |
| 사투리가 과장돼 우스꽝스러움 | `subtle` 로 바꿈: `subtle, natural South Gyeongsang Korean dialect, not exaggerated` |
| 태그를 읽어 버림 (`쇼트 퍼즈`처럼) | 꺾쇠 앞뒤 띄어쓰기 확인. 그래도 읽으면 태그를 지우고 쉼표 · 마침표로 대신함 |
| 너무 빠름 / 느림 | Style 끝에 `speaking slowly` 또는 `speaking rapidly` |
| 엄마가 화난 것처럼 들림 | `not angry, no raised voice, almost a murmur` 추가 |
| 글자를 잘못 읽음 ("캤제", "무라" 등) | 같은 설정으로 2~3번 다시 생성해 가장 나은 것 선택. 그래도 틀리면 해당 단어만 띄어 쓰기(예: `캤 제`)로 시험 |
| 목소리가 대사마다 달라짐 | 기본 목소리 대신 §2 보이스 디자인 목소리 사용 |

**판정 기준**: 경남 출신이 들었을 때 "어색하지 않다"면 통과. 상세 대본 HOLD 2(사투리 검수)와 함께 확인한다.

---

## 5. (선택) API로 15개를 한 번에 만들기

AI 스튜디오 화면에서 하나씩 만드는 게 기본이다. 반복 제작이 많아지면 아래 파이썬 코드로 한 번에 만든다. 공식 문서 예시 형식을 따랐다. `voice_...` 자리에는 §2에서 저장한 목소리 ID를 넣는다.

```python
# pip install "google-genai>=2.25.0"   (환경변수 GEMINI_API_KEY 필요)
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})  # TTS는 v1beta 필수

VOICES = {"masan": "voice_마산ID", "changwon": "voice_창원ID",
          "jinhae": "voice_진해ID", "mom": "voice_엄마ID"}

CLIPS = [  # (파일명, 목소리, style, 대사) — §3 표와 같음
    ("14_엄마_고마해라.wav", "mom",
     "low, calm and quiet, never shouting, heavy weight on the first syllable, speaking slowly, natural South Gyeongsang Korean dialect",
     "고마해라. <long pause> <long pause> 손님 왔다."),
    # ... 나머지 14개를 같은 형식으로 추가
]

for name, who, style, text in CLIPS:
    r = client.interactions.create(
        model="gemini-3.8-flash-tts",
        input=[{"type": "user_input", "content": [{
            "type": "text", "text": text,
            "annotations": [{"type": "speech_metadata", "style": style}],
        }]}],
        response_format={"type": "audio"},
        generation_config={"speech_config": [{"voice": VOICES[who]}]},
    )
    with open(name, "wb") as f:
        f.write(base64.b64decode(r.output_audio.data))
    print("저장:", name)
```

---

## 🔴 확인 필요

1. AI 스튜디오 화면의 실제 메뉴 이름과 보이스 디자인 사용 가능 여부(요금제 · 지역 제한) — 화면에서 확인.
2. 기본 목소리 후보의 성별 · 나이 — 미리듣기로 확인.
3. 경남 사투리 억양 품질 — 14번 시험 녹음 후 판단, 지역 출신 검수.
4. AI 음성 사용 표기 — 공모전 · 공공 홍보물이면 AI 생성 음성 표기 규정 확인.
