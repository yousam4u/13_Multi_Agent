# 강의 종류별 슬라이드 테마

색과 배치는 [SlideSpeak Slide Design Prompts](https://slidespeak.co/slide-design-prompts)에서 골랐습니다. 원문은 [GitHub](https://github.com/SlideSpeak/slide-design-prompts)의 `prompts/<slug>/PROMPT.md`이고, 라이선스는 [MIT](https://github.com/SlideSpeak/slide-design-prompts/blob/main/LICENSE)입니다. 개인·상업 사용이 허용됩니다. 이 앱은 그 프롬프트를 교실 화면에 맞게 고친 것이며, SlideSpeak이나 아래 테마가 언급하는 학교·회사와 관련이 없습니다.

글꼴은 모두 한글이 되는 **Pretendard Variable**입니다. 제목은 굵기 800, 본문은 650 이상입니다. 가는 글꼴, 손글씨, 세리프는 쓰지 않습니다. 장식은 위쪽 막대, 아래쪽 막대, 칩, 카드 왼쪽 선처럼 글자 밖에만 둡니다. 글자 뒤의 그라데이션, 격자, 형광펜, 흐린 글자는 없습니다.

대비는 WCAG 상대 휘도로 계산했습니다. 아래 표의 글자/배경 쌍은 모두 **7:1 이상**입니다. 본문 목표 4.5:1보다 높게 잡았습니다.

강좌 JSON에는 색을 넣지 않습니다. `template`이 `drone`, `coding`, `metaverse`, `training`이면 아래 테마가 붙습니다.

## 고른 이유

| 강의 | 대상 | SlideSpeak | 이유 |
| --- | --- | --- | --- |
| 드론 | 초등, 일부 중등 | Lesson Plan | 초등 교사가 반에 띄우는 수업 보드입니다. 흰 바탕이고, 준비·배우기·연습·확인이 매번 같은 색입니다. |
| 코딩 | 초등, 일부 중등 | Level Up | 밝은 학습 게임입니다. 미션과 퀴즈가 단계 배지처럼 보이고, 어두운 터미널 화면은 피합니다. |
| 메타버스 | 초등, 중등 진로는 조금 더 단정하게 | Metro | 역 안내판처럼 길 찾기 문장에 맞습니다. 초등 드론·코딩보다 장식이 적고, 글자는 더 크고 검습니다. |
| 교사연수 | 교사 | Seminar | 흰 강의 슬라이드입니다. 남색 머리줄과 왼쪽 선만 있고, 게임 칩은 없습니다. |

고르지 않은 것: Notebook·Chalkboard·Field Notes는 줄이나 손글씨가 글자 뒤에 있습니다. Billboard는 한 장에 한 문장만 가능해 미션·퀴즈를 담지 못합니다. Quiz Night·Drafting Room은 어두운 배경과 조명이 글자 뒤에 있습니다. Seminar의 원문 세리프는 한글 프로젝터에서 빼고 Pretendard로 바꿨습니다.

## 대비

비율은 `(밝은 휘도 + 0.05) / (어두운 휘도 + 0.05)`입니다.

### 드론 · Lesson Plan

| 글자 | 배경 | 쓰는 곳 | 비율 |
| --- | --- | --- | --- |
| `#1e2b4a` | `#ffffff` | 제목 | 14.00 |
| `#3b4763` | `#ffffff` | 본문, 보조 글자 | 9.26 |
| `#1e2b4a` | `#f1f5fb` | 카드 안 제목 | 12.80 |
| `#3b4763` | `#f1f5fb` | 카드 안 본문 | 8.47 |
| `#1e2b4a` | `#ffb020` | 준비 칩 | 7.66 |
| `#ffffff` | `#1e40af` | 배우기 칩, 배지, 미션 칸 | 8.72 |
| `#ffffff` | `#0b5c3b` | 연습 칩 | 8.05 |
| `#ffffff` | `#9f1d14` | 확인 칩 | 7.89 |
| `#0f5130` | `#E5F2EA` | 퀴즈 정답 | 8.13 |
| `#F7FAFC` | `#102033` | 코드 | 15.70 |
| `#C5D0DE` | `#102033` | 코드 줄 번호 | 10.54 |

원문의 `#6e7891` 보조 글자는 흰 바탕에서 4.41:1이라 `#3b4763`으로 바꿨습니다. 배우기·연습·확인의 원색(`#2e6bd9`, `#16a06f`, `#e4483f`)에 흰 글자를 올리면 4.97, 3.34, 3.96이라 칠을 `#1e40af`, `#0b5c3b`, `#9f1d14`로 어둡게 했습니다. 준비 칩의 노랑 `#ffb020`에는 남색 글자를 그대로 둡니다.

### 코딩 · Level Up

| 글자 | 배경 | 쓰는 곳 | 비율 |
| --- | --- | --- | --- |
| `#1E1B2E` | `#F7F9FF` | 제목, 본문 | 15.94 |
| `#4C1D95` | `#F7F9FF` | 작은 제목 | 10.41 |
| `#1E1B2E` | `#ffffff` | 카드 안 글자 | 16.78 |
| `#ffffff` | `#5B21B6` | 배지, 미션 칸 | 8.98 |
| `#0f5130` | `#E5F2EA` | 퀴즈 정답 | 8.13 |
| `#F7FAFC` | `#102033` | 코드 | 15.70 |
| `#C5D0DE` | `#102033` | 코드 줄 번호 | 10.54 |

연두 `#84CC16`와 금색 `#F5B80B`는 막대와 가장자리에만 씁니다. 그 위에 흰 글자를 올리면 연두는 1.98:1입니다. 막대 위에는 글자를 두지 않습니다. 잠금 상태를 40% 투명으로 흐리게 하지 않습니다.

### 메타버스 · Metro

| 글자 | 배경 | 쓰는 곳 | 비율 |
| --- | --- | --- | --- |
| `#1A1A1A` | `#ffffff` | 제목, 역 번호 | 17.40 |
| `#3F3F3F` | `#ffffff` | 본문 | 10.53 |
| `#004E86` | `#ffffff` | 작은 제목 | 8.63 |
| `#ffffff` | `#004E86` | 배지, 미션 칸 | 8.63 |
| `#0f5130` | `#E5F2EA` | 퀴즈 정답 | 8.13 |
| `#F7FAFC` | `#102033` | 코드 | 15.70 |
| `#C5D0DE` | `#102033` | 코드 줄 번호 | 10.54 |

맨 위 노선 `#9f1d14`, `#004E86`, `#0b5c3b`, `#F8B500`에는 글자가 없습니다. 원문 보조색 `#5A5A5A`는 6.90:1이라 `#3F3F3F`로 바꿨습니다. 원문 빨강·초록 배지에 흰 글자를 올리면 4.34, 3.18이라, 글자가 있는 파랑만 `#004E86`을 씁니다.

### 교사연수 · Seminar

| 글자 | 배경 | 쓰는 곳 | 비율 |
| --- | --- | --- | --- |
| `#1C3F6E` | `#ffffff` | 제목, 본문 | 10.58 |
| `#374151` | `#ffffff` | 보조 글자 | 10.31 |
| `#ffffff` | `#1C3F6E` | 머리줄, 배지 | 10.58 |
| `#1C3F6E` | `#E8EEF7` | 미션 칸 | 9.07 |
| `#1C3F6E` | `#F4F7FB` | 강좌 카드 제목 | 9.84 |
| `#374151` | `#F4F7FB` | 강좌 카드 설명 | 9.59 |
| `#0f5130` | `#E5F2EA` | 퀴즈 정답 | 8.13 |
| `#F7FAFC` | `#102033` | 코드 | 15.70 |
| `#C5D0DE` | `#102033` | 코드 줄 번호 | 10.54 |

원문 보조색 `#6B7280`은 4.83:1이라 `#374151`로 바꿨습니다. 원문 각주 9px는 쓰지 않습니다. 예시 초록 `#2F7D4F`와 비고 호박색 `#B07D2B`는 옅은 칸 위에서 4.37, 3.16이라, 그 칸을 본문 색으로 쓰지 않습니다.

## 교실용으로 고친 프롬프트

새 강좌 문장을 만들 때 아래를 붙입니다. 레이아웃 이름과 글자 수 제한은 [slide-schema.md](slide-schema.md)를 따릅니다.

### 드론

초등 드론 수업을 위한 슬라이드. 바탕은 흰색 `#ffffff`, 카드는 `#f1f5fb`, 선은 `#d6deea`. 제목 `#1e2b4a`, 본문 `#3b4763`, 둘 다 굵은 Pretendard. 칩은 준비 `#ffb020` 위 남색, 배우기 `#1e40af`, 연습 `#0b5c3b`, 확인 `#9f1d14` 위 흰색. 내용 장마다 이 네 칩을 제목 위에 두고, 글자 뒤는 비운다. 미션 칸은 `#1e40af`에 흰 글자. 한 장에 생각을 하나, 문장은 짧게. 그라데이션, 형광펜, 손글씨, 13px 미만, 글자 뒤 장식은 쓰지 않는다.

### 코딩

초등 코딩 수업을 위한 밝은 게임 슬라이드. 바탕 `#F7F9FF`, 카드 `#ffffff`, 글자 `#1E1B2E`, 작은 제목 `#4C1D95`, 배지와 미션 칸은 `#5B21B6`에 흰 글자. 맨 아래 8px 연두 `#84CC16` 막대만 두고 그 위에는 글자를 올리지 않는다. 번호는 보라 네모 배지. 코드 창은 `#102033`에 `#F7FAFC`, 줄 번호 `#C5D0DE`. 어두운 전체 화면, 격자, 그라데이션, 40% 투명 글자는 쓰지 않는다.

### 메타버스

초등과 중학교 진로 월드를 위한 안내판 슬라이드. 바탕과 카드는 흰색, 제목 `#1A1A1A`, 본문 `#3F3F3F`, 작은 제목과 배지는 `#004E86`과 흰색. 맨 위 8px만 빨강 `#9f1d14`, 파랑 `#004E86`, 초록 `#0b5c3b`, 노랑 `#F8B500` 노선이고 노선 위 글자는 없다. 번호는 흰 원과 검은 테두리. 중등 진로 장은 칩을 늘리지 않고 문장만 단정하게. 사진, 그라데이션, 글자 뒤 지도 무늬는 쓰지 않는다.

### 교사연수

교사를 위한 강의 슬라이드. 바탕 흰색, 제목과 본문 `#1C3F6E`, 보조 `#374151`. 맨 위 남색 `#1C3F6E` 막대에 흰 글자. 카드는 각지지 않고 왼쪽에 4px 남색 선. 미션 칸은 `#E8EEF7`에 남색 글자. 코드 창은 `#102033`에 `#F7FAFC`. 게임 배지, 그라데이션, 세리프, 9px 각주, 글자 뒤 장식은 쓰지 않는다.

## 원문 프롬프트

### Lesson Plan

```
Create a presentation in the 'Lesson Plan' theme, a daily lesson deck an elementary teacher projects for the class. Background: white (#ffffff); soft panels in pale blue #f1f5fb; hairline borders #d6deea. Ink navy #1e2b4a for titles and key text, #3b4763 body, #6e7891 muted. Typography: 'Fredoka' (Google Fonts) 600 for titles, 64px on the title slide and 36px on content slides; 'Andika' (Google Fonts) 400/700 for everything else, 17 to 20px, for its early-reader single-story a and g. Nothing under 13px. Four phase colors run the whole deck and mean the same thing everywhere: Warm-up marigold #ffb020 (soft #fff1d2), Learn blue #2e6bd9 (soft #e4edfc), Practice green #16a06f (soft #ddf4ea), Exit ticket red #e4483f (soft #fce3e1). Text on marigold is navy; text on the other three is white. Signature: every content slide opens with a lesson progress track across the top, four 8px rounded bars labeled Warm-up, Learn, Practice, Exit ticket. Finished phases show their color at 35 percent with a small check, the current phase is full color with a bold label and the word 'now', later phases are gray #e6ebf2. Title slide: grade, subject and date in one line, the lesson title large in Fredoka, then a drawn number line or similar subject sketch; a pale blue right panel holds 'Today's plan', a visual schedule of four cards with 2px navy borders, each with a phase-colored tab showing the minutes. Warm-up: a 'Which one doesn't belong?' grid of four lettered figures, a small visual timer and a turn-and-talk sentence stem with blanks on a marigold soft panel. Learning target: the 'I can...' statement written large in Andika on primary handwriting lines (solid top line and dashed midline in #9db4de, red baseline #e4483f), then three success criteria as empty tick boxes on blue soft panels, each with a tiny sketch. Vocabulary: a Frayer model, the word in a white oval with a 3px navy border and a pronunciation line, surrounded by four pale blue quadrants: what it means, what to notice, examples, not examples. Activity: numbered steps in green circles only when the steps happen in order; a visual countdown timer (white 60-minute face, navy ticks, red #e4483f wedge for the minutes left) with the minutes in bold, and a five-bar voice level meter. Exit ticket: a ticket with a 2.5px navy border and a dashed tear-off name stub, two short questions with answer lines, plus a 4-to-1 self-check scale in the phase colors. Footer: teacher and room bottom-left, lesson name bottom-right, 13px #6e7891. Strictly avoid: clipart, cartoon mascots, emoji, rainbow backgrounds, Comic Sans, chalkboard or lined-notebook textures, drop shadows, gradients, all-caps labels, dense paragraphs, more than one idea per slide, text under 13px, decorative numbering on lists that are not steps.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

### Level Up

```
Create a presentation styled as a modern gamified learning app, the 'Level Up' theme. Background: cool near-white (#F7F9FF). Typography: the bold friendly sans 'Baloo 2' for headings and body, with ink headings (#1E1B2E); 'JetBrains Mono' for all XP numbers (both Google Fonts). Cards: white, 16px rounded corners, very soft shadows (rgba(30,27,46,0.07), large blur, no hard edges). Signature motifs: XP progress bars with a rounded #E9ECF8 track, a lime fill (#84CC16) and a mono label like '1,250 / 2,000 XP'; pointy-top hexagonal level badges in violet (#6D28D9) with bold white text ('LV.4'); achievement chips as rounded pills with a small star icon, unlocked ones filled violet or gold (#F5B80B) with white text, locked ones gray at 40 percent opacity; a gold flame icon beside a streak counter ('12-day streak'). Render teams as leaderboard rows in white cards with circled rank numbers, hex badges and right-aligned mono XP, the leader outlined in gold. Strictly avoid: pixel art or retro 8-bit styling, dark backgrounds, gradients, harsh borders, photographs, accent colors beyond violet, lime and gold.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

### Metro

```
Create a presentation in the 'Metro' theme, built from transit-map design language. Background: pure white (#FFFFFF). Typography: headlines in bold 'Barlow Condensed' like station signage, body in 'Barlow' (both Google Fonts), ink #1A1A1A, secondary text #5A5A5A. Signature motifs: thick 10px route lines with rounded caps and clean 45 or 90 degree bends in four metro colors, red #E03A3E, blue #0072BC, green #00A65A, yellow #F8B500; station dots, 18px white circles with 3px #1A1A1A rings, sitting directly on the lines; interchanges drawn as a larger double ring, a 30px circle with a concentric 16px inner ring; circular line badges, 30px solid-color circles with one bold white character. Draw the agenda and the timeline AS metro lines: one horizontal route with evenly spaced stations, bold labels alternating above and below the line. Section slides: two routes crossing at an interchange, the section name in a white box with a 3px #1A1A1A border. Strictly avoid: gradients, shadows, photographs, thin or wavy lines, stations floating off their lines, more than four route colors.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

### Seminar

```
Create a lecture deck in the 'Seminar' theme, an academic LaTeX Beamer style. Background: pure white #FFFFFF. Every slide carries a full-width navy #1C3F6E header bar about 40px tall, lecture title on the left and the institution name on the right in small white text. Typography: 'Source Serif 4' (a Google Font) for everything; body text in #2B2B2B at 13 to 16px; semibold headings in navy #1C3F6E. Signature motif: theorem boxes, light tinted panels with a 4px solid left border and a bold small-caps label. Blue #1C3F6E on #E8EEF7 for Definition, green #2F7D4F on #E5F2EA for Example, amber #B07D2B on #F8EFDD for Remark. Near the bottom of relevant slides, a thin 180px footnote rule with 9px 'Source Serif 4' footnotes, then a footer with the course code and lecture number left and the slide number right in #6B7280. Charts are flat navy bars on one hairline axis, the key bar in green. Strictly avoid: gradients, drop shadows, rounded corners, decorative icons, photography, sans-serif body text.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```
