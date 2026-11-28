# 슬라이드 테마 — Audit (KPMG Style)

색과 배치는 [SlideSpeak Slide Design Prompts](https://slidespeak.co/slide-design-prompts)의 **KPMG Style**(`prompts/kpmg-style/PROMPT.md`)을 교실 화면에 맞춘 것입니다. 2026-11-28 사용자가 프롬프트를 직접 지정했습니다. 원문 라이선스는 [MIT](https://github.com/SlideSpeak/slide-design-prompts/blob/main/LICENSE)입니다. 비공식 오마주이며 KPMG와 관련이 없고, KPMG 로고·네 칸 마크·태그라인은 쓰지 않습니다. 표지 오른쪽 아래 남색 정사각형에는 YouDefine 심볼(흰색)을 넣습니다.

드론·코딩·메타버스·교사연수 네 템플릿이 모두 이 테마를 씁니다 (`src/lib/themes.ts`의 `audit`, motif `audit`). 앱 화면(로그인·목록·편집·강사 화면)은 YouDefine 브랜드 색 그대로입니다.

## 교실용으로 바꾼 점

| 원문 | 바꾼 것 | 이유 |
| --- | --- | --- |
| Barlow Condensed·Arimo | Pretendard Variable 하나 | 한글이 없는 글꼴. 크기는 `web-slide-typography` 기준(제목 40pt, 본문 26pt, 꼬리말 20pt) |
| 꼬리표 글자 연파랑 `#0091da` | 꼬리표 글자는 `#00338D`, 앞에 `#0091da` 짧은 선 | 흰 바탕 3.46:1 |
| 캡션·부제 `#697280` | `#4A5260` | 4.86:1 → 7.87:1 |
| 정답(긍정) 청록 `#00a3a1` 글자 | 글자 `#005553` on `#E0F4F4` | 3.11:1 → 7.60:1 |
| 본문 14~15px, 꼬리말 9px | 본문 26pt, 꼬리말 20pt | 교실 프로젝터 |
| 꼬리말 'Document classification: Public' | "You쌤융합교육원 · You쌤 유희진" 왼쪽, 쪽수 오른쪽 | 수업 자료 |
| 표지 날짜·분류 | 강사·대상·수업 유형 | 강좌 데이터에 있는 값 |

## 화면 구성

- **표지**: 맨 위 6px 남색 막대, 꼬리표, 왼쪽 정렬 두 줄 제목(남색), 부제, 아래 가는 선 한 줄에 강사·대상·유형과 남색 정사각형(YouDefine 심볼).
- **내용 장 머리**: 대문자·자간 0.08em 꼬리표(앞에 연파랑 선) → 남색 제목 → 전체 폭 1px `#D8DFE9` 선.
- **칸**: 모서리 0, 그림자 없음, `#F4F6FA` 판 + 1px `#D8DFE9` 선. 번호는 남색 정사각형에 흰 숫자.
- **미션**: 남색 `#00338D` 패널에 흰 글자, 제목 아래 연파랑 선.
- **퀴즈 정답**: `#E0F4F4` 칸에 `#005553` 글자. 빨강은 쓰지 않습니다.
- **꼬리말**: 1px 선 위, 왼쪽 "You쌤융합교육원 · 강사명", 오른쪽 쪽수.

## 대비

| 글자 | 배경 | 쓰는 곳 | 비율 |
| --- | --- | --- | --- |
| `#00338D` | `#FFFFFF` | 제목, 꼬리표 | 11.30 |
| `#333940` | `#FFFFFF` | 본문 | 11.67 |
| `#4A5260` | `#FFFFFF` | 부제, 꼬리말 | 7.87 |
| `#333940` | `#F4F6FA` | 칸 안 글자 | 10.78 |
| `#00338D` | `#E6ECF6` | 배지 | 9.52 |
| `#FFFFFF` | `#00338D` | 미션 패널, 번호, 버튼 | 11.30 |
| `#005553` | `#E0F4F4` | 퀴즈 정답 | 7.60 |
| `#F7FAFC` | `#102033` | 코드 | 15.70 |

연파랑 `#0091da`(3.46:1)와 청록 `#00a3a1`(3.11:1)은 선·가장자리에만 씁니다.

## 원문 프롬프트 — KPMG Style

```
Create a presentation in the 'KPMG Style' theme, an unofficial homage to the audit and advisory deck tradition. Background: white (#ffffff). Typography: headlines in 'Barlow Condensed' SemiBold, everything else in 'Arimo' (both Google Fonts); body copy 14 to 15px #333940, never blue; captions and sources 10 to 11px #697280. The signature header: an uppercase Arimo 11px kicker, 0.08em letter-spacing, light blue (#0091da), then a declarative headline in Barlow Condensed 30 to 34px, sentence case, KPMG blue (#00338d), top-left, closed by a full-width 1px #d8dfe9 hairline plus 32px clear space. Geometry is hard-edged: zero border-radius, no drop shadows; separation is 1px #d8dfe9 hairlines and flat #f4f6fa panels inside 48px slide padding. The blue ladder is strict: #00338d first, #005eb8 second, #0091da third, teal #00a3a1 only as a fourth series or lone positive accent. Title slide: a 6px #00338d top bar, kicker, a 54px two-line title, a 16px #697280 subtitle, and a bottom hairline row with date, classification and a square #00338d monogram block. Agenda items number 01, 02, 03 in Barlow Condensed 22px #0091da between hairline rows, descriptions 13px #697280. The signature exhibit is the understated table: white rows split by hairline horizontals only, a #00338d header row in white 12px Arimo Bold, right-aligned numerals, a bold totals row closed by a 2px #00338d rule; favourable variances in #00a3a1, unfavourable in #697280, never red. Charts carry one message each: solid bars in #00338d, #005eb8 and #0091da, no gridlines, direct Arimo 12px value labels at bar ends, axis labels #697280. Framework slides use equal flat white rectangles with 1px #d8dfe9 borders and 4px top edges stepping down the ladder; key stats sit on #e6ecf6 chips with a 3px #00338d left edge in Barlow Condensed 40 to 56px. Every content slide footer: a 1px #d8dfe9 rule 40px from the bottom, 'Document classification: Public' left, page number right, 9px #697280. Section dividers and the closing slide flood the canvas with solid #00338d, oversized white Barlow Condensed type above a thin #0091da rule. Strictly avoid: rounded corners, pill buttons or drop shadows; warm or rainbow chart palettes; zebra-striped or vertically ruled tables; gradients, glassmorphism or background photos; blue body copy or all-caps paragraphs; the actual KPMG logo, four-square mark or 'Cutting through complexity' tagline; charts with legends, gridlines or 3D effects; centered layouts and script or serif display fonts; red as a negative-variance color; claiming affiliation with KPMG International Limited or any KPMG member firm.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

## 이전 테마 — YouDefine Playbook (Atlassian Style)

2026-11-28 오전에 쓰던 테마입니다. 코드(`playbook` motif, `PlaybookCover`, `BrandBlocks`)는 남아 있어 `themes.ts`에서 다시 고를 수 있습니다. 그보다 앞선 템플릿별 테마(Lesson Plan·Level Up·Metro·Seminar)는 git `662a72c`에 있습니다.

색과 배치는 [SlideSpeak Slide Design Prompts](https://slidespeak.co/slide-design-prompts)의 **Atlassian Style**(`prompts/atlassian-style/PROMPT.md`)을 YouDefine 브랜드 색에 맞춘 것입니다. 원문 라이선스는 [MIT](https://github.com/SlideSpeak/slide-design-prompts/blob/main/LICENSE)이며 개인·상업 사용이 허용됩니다. 이 앱은 SlideSpeak·Atlassian과 관련이 없고, Atlassian 로고·이름은 화면에 쓰지 않습니다.

드론·코딩·메타버스·교사연수 네 템플릿이 모두 이 테마 하나를 씁니다. 강좌 JSON에는 색을 넣지 않습니다.

### 고른 이유

SlideSpeak 129개 중 교육·브랜드에 가까운 후보(Spark, Syllabus, Fluent, Material, Bento, Atlassian Style, Keynote Minimal, Trailhead)를 비교했습니다.

| 후보 | 판단 |
| --- | --- |
| **Atlassian Style** | **채택.** 흰 바탕 + 행동 파랑 + 남색 제목 + 연파랑 칸이 YouDefine 팔레트(#1463FF·#0A1B3A·#E9EEF5)와 그대로 겹칩니다. 평면 블록 모양(네모·원·반원·사분원)이 YouDefine Y·D 심볼의 조형과 맞고, "단계마다 예상 시간이 붙은 플레이" 구조가 미션 슬라이드(20분, 단계 1~4)와 같습니다. |
| Syllabus | 강좌 개요에는 좋지만 남보라·민트가 브랜드 파랑과 어긋납니다. |
| Fluent / Material | 정돈됐지만 회색·보라 계열이고 브랜드 개성이 약합니다. Material은 보라 시드가 고정입니다. |
| Bento | 타일 격자가 강해 미션·코드·퀴즈 배치를 매번 바꿔야 합니다. |
| Keynote Minimal | 어두운 그라데이션 바탕에 한 장 일곱 단어라 수업 내용을 담지 못합니다. |
| Spark / Trailhead | 분홍·크림·세리프로 브랜드와 멉니다. |

교실 화면에 맞춰 바꾼 점: 글꼴은 원문 Bricolage Grotesque·Inter 대신 한글이 되는 **Pretendard Variable**(크기는 `web-slide-typography` 기준), 원문 11px 각주·꼬리말은 20pt로 키움, 글자가 올라가는 파랑은 7:1을 넘기도록 더 진한 `#0A47C2`로 바꿈.

### 색과 대비

비율은 `(밝은 휘도 + 0.05) / (어두운 휘도 + 0.05)`입니다. 글자가 올라가는 쌍은 모두 **7:1 이상**입니다.

| 글자 | 배경 | 쓰는 곳 | 비율 |
| --- | --- | --- | --- |
| `#0A1B3A` 딥 네이비 | `#FFFFFF` | 제목, 본문 | 17.06 |
| `#3A4560` | `#FFFFFF` | 보조 글자, 쪽수·강사명 | 9.55 |
| `#0A47C2` 진한 브랜드 파랑 | `#FFFFFF` | 꼬리표, 표지 정보 칸 이름 | 7.80 |
| `#FFFFFF` | `#0A47C2` | 미션 패널, 버튼, 번호 원 | 7.80 |
| `#0A1B3A` | `#CFE1FD` | 배지(로젠지) | 12.87 |
| `#0A1B3A` | `#F5F8FC` | 카드 안 글자 | 16.2 이상 |
| `#0A1B3A` | `#FFC400` 골드 | 번호 원 | 10.68 |
| `#FFFFFF` | `#0A1B3A` | 번호 원, 강사 화면 머리줄 | 17.06 |
| `#FFFFFF` | `#0B5C3B` | 번호 원 | 8.05 |
| `#0f5130` | `#E5F2EA` | 퀴즈 정답 | 8.13 |
| `#F7FAFC` | `#102033` | 코드 | 15.70 |

브랜드 블루 `#1463FF`(흰 글자 4.93:1), 일렉트릭 블루 `#0AA3FF`, 골드 `#FFC400`, 연파랑 `#CFE1FD`는 **블록 모양에만** 씁니다. 그 위에 글자를 두지 않습니다.

### 화면 구성

- **표지**: 왼쪽에 배지·제목·부제, 아래 정보 칸 세 개(강사·대상·수업 유형). 오른쪽 연파랑 `#EEF4FF` 기둥에 3×3 블록 그림. 폰 화면에서는 블록 기둥을 숨기고 정보 칸을 세로로 쌓습니다.
- **내용 장**: 흰 바탕, 카드 `#F5F8FC` + 1px `#DDE3EC` 선, 모서리 12px. 번호는 파랑·남색·골드·초록 원을 차례로 씁니다.
- **미션**: 왼쪽 `#0A47C2` 패널(흰 글자)에 미션 이름·목표·시간, 오른쪽 단계 목록.
- **꼬리말**: 1px 선 위, 왼쪽에 작은 블록 네 개 + 쪽수, 오른쪽에 강사명.
- **앱 화면**(로그인·강좌 목록·편집·강사 화면): 바탕 `#F5F8FC`, 주 버튼 `#0A47C2`, 강사 화면 바탕 `#0A1B3A`, 로그인 왼쪽은 남색 바탕에 블록 그림.

### 교실용으로 고친 프롬프트

새 강좌 문장이나 슬라이드를 만들 때 붙입니다. 레이아웃 이름과 글자 수 제한은 [slide-schema.md](slide-schema.md)를 따릅니다.

```
'YouDefine Playbook' 테마로 수업 슬라이드를 만든다 (SlideSpeak Atlassian Style을 YouDefine 색에 맞춤).
바탕은 흰색 #FFFFFF, 카드 #F5F8FC, 연한 칸 #EEF4FF, 선 1px #DDE3EC.
제목·본문은 딥 네이비 #0A1B3A, 보조 글자 #3A4560, 꼬리표와 강조는 진한 브랜드 파랑 #0A47C2.
글꼴은 Pretendard Variable 하나. 제목 800, 본문 600 이상. 크기는 web-slide-typography 기준(제목 40pt, 본문 26pt, 꼬리말 20pt).
상징은 평면 블록 모양(네모·원·반원·사분원)을 칸에 맞춰 붙인 묶음. 색은 #1463FF, #0AA3FF, #FFC400, #CFE1FD, #0A1B3A. 블록 위에는 글자를 두지 않는다.
표지: 왼쪽에 배지·제목·부제와 정보 칸 세 개(강사·대상·수업 유형), 오른쪽에 #EEF4FF 기둥과 3×3 블록.
미션: #0A47C2 패널에 흰 글자로 미션·목표·시간, 옆에 번호 원(파랑·남색·골드·초록 차례)과 단계.
꼬리말: 1px 선, 작은 블록 네 개와 쪽수 왼쪽, 강사명 "You쌤 유희진" 오른쪽.
브랜드: You쌤융합교육원 by YouDefine.
쓰지 않는 것: 그라데이션, 그림자, 사진, 클립아트, 이모지, 어두운 슬라이드 바탕, 가운데 정렬 본문, 모든 상자에 같은 모서리, 7:1 미만 글자, 블록 위 글자.
```

### 원문 프롬프트 — Atlassian Style

```
Create a presentation in the 'Atlassian Style' theme, an unofficial homage to the Atlassian design system and the Team Playbook format, where the deck runs like a play. Background white #FFFFFF; surfaces #F0F1F2, tinted panels #E9F2FE, hairlines 1px #DDDEE1. Atlassian Blue #1868DB for actions and issue keys, navy #1C2B42 headlines, text #292A2E, secondary text #505258. Accent shapes: orange #FCA700, lime #94C748, purple #C97CF4, light blue #CFE1FD, navy. Typography: 'Bricolage Grotesque' (Google Fonts) 700 for headlines tracked tight: 46px on the cover, 28 to 34px on content slides, 18 to 19px for sub-heads; 'Inter' 400/600 for body 14 to 16px, secondary lines 12 to 13px, footers 11px. Sentence case; headlines state the result. Signature motif: flat building-block shapes (squares, circles, half and quarter circles) in the accent colors, packed edge to edge on a grid so the pieces read as one team. Flat SVG fills only. Cover: left, team name, headline, subtitle and three metadata tiles (Prep time, Run time, People) each with a 1.5px-stroke #1868DB line icon; right, a #E9F2FE column holding a 3x3 block composition. Play overview: a #1868DB panel with 16px radius holding the play name, a '5-second summary' and the three tiles in white; beside it a 'What you'll need' checklist with filled blue check squares and hairline dividers. Run steps (signature): a 60-minute run clock, one horizontal bar with 8px radius split into colored segments sized to each step's estimated minutes, ticks 0/15/30/45/60 above, numbered steps below in matching color circles with 'Est. X min', a bold name and one sentence. DACI decision: a status lozenge and due date over the decision question, four columns (Driver, Approver, Contributors, Informed) each topped by its own block shape with the letter inside, people as colored initial avatars with name and role, options in bordered boxes, the recommended one tinted #E9F2FE with a #1868DB border. Health monitor: attributes as rows, check-ins as columns, cells filled green #22A06B, orange #FCA700 or red #E2483D with 'Healthy', 'Watch' or 'At risk' written inside, plus a #E9F2FE panel naming what to fix. Action items: an issue list with blue keys like ORC-418, summary, avatar and owner, due date and lozenges (To do #DDDEE1/#292A2E, In progress #CFE1FD/#144794, Done #BAF3DB/#164B35) in 11px bold uppercase with 3px radius. Footer: 1px #DDDEE1 rule, a tiny four-shape block cluster, team and play name in 11px #505258 left, page number right. Strictly avoid: Atlassian or product logos, wordmarks or the mountain mark, claiming affiliation with Atlassian, drop shadows, gradients, stock photos, clipart characters, emoji, dark backgrounds, all-caps text outside lozenges, centered body text, one radius on every box.

Use this theme for my slides. Ask me what the presentation is about first, then apply the theme to every slide.
```

