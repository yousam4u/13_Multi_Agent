# 슬라이드 JSON 스키마

희진클래스 강좌 파일의 기준은 `schemaVersion: 1`입니다. 검증 코드는 `src/lib/schema.ts`의 Zod 스키마이고, 화면에 쓰이는 타입은 `src/lib/types.ts`입니다. 가져오기와 저장은 같은 스키마를 통과합니다.

완성된 짧은 예시는 `examples/minimal-deck.json`입니다. 네 가지 템플릿의 실제 강좌는 `src/lib/seed-decks.ts`에 있습니다.

## 파일 형태

가져오기는 아래 중 하나를 받습니다.

- 강좌 객체 하나
- 강좌 객체 배열 (최대 20개)
- `{ "deck": { ... } }`
- `{ "decks": [ ... ] }`

모르는 필드는 무시됩니다. 필수 필드가 빠지거나 길이를 넘으면 가져오기가 거절되고, 어떤 경로가 틀렸는지 메시지로 돌아옵니다.

`category`는 넣어도 되고 빼도 됩니다. 저장할 때 항상 `template`에서 다시 정합니다.

화면 색, 글꼴, 가장자리 장식도 `template`만으로 정해집니다. 강좌 JSON에 테마 이름이나 색 코드를 넣지 않습니다. 모르는 필드는 버려지므로, 나중에 선택 필드를 추가해도 `schemaVersion: 1` 파일은 그대로 가져올 수 있습니다. 네 가지 보기와 대비 수치는 [design-themes.md](design-themes.md)에 있습니다.

| template | category |
| --- | --- |
| `drone` | 드론 |
| `coding` | 코딩 |
| `metaverse` | 메타버스 |
| `training` | 교사연수 |

`id`가 없거나, 이미 있는 강좌와 겹치면 새 id를 만듭니다. 비어 있는 id 자리는 유지해서 같은 파일을 다시 가져와도 충돌만 아니면 같은 id를 씁니다.

## 강좌 객체

| 필드 | 타입 | 제약 |
| --- | --- | --- |
| `schemaVersion` | `1` | 필수. 숫자 1만 허용 |
| `id` | string | 선택. 2–80자, 영문/숫자/`_`/`-` |
| `title` | string | 필수. 1–48자 |
| `summary` | string | 필수. 카드에 보이는 한 줄. 1–80자 |
| `template` | enum | `drone` `coding` `metaverse` `training` |
| `category` | string | 선택. 저장 시 템플릿 값으로 덮어씀 |
| `instructor` | string | 선택. 기본값 `희진 쌤`. 최대 40자 |
| `audience` | string | 선택. 기본값 빈 문자열. 최대 40자 |
| `slides` | array | 필수. 1–40장 |
| `createdAt` | string | 선택. ISO 8601. 없거나 잘못되면 지금 시각 |
| `updatedAt` | string | 선택. ISO 8601. 없거나 잘못되면 지금 시각 |

## 공통 슬라이드

모든 슬라이드는 `id`와 `layout`을 가집니다. `id`는 선택이며, 강좌 안에서 겹치면 새로 만듭니다.

`cover`를 제외한 레이아웃은 `kicker`(작은 윗글, 최대 24자, 기본값 빈 문자열)와 `title`(1–48자)을 가집니다.

### `cover` 표지

| 필드 | 제약 |
| --- | --- |
| `badge` | 1–24자 |
| `title` | 1–48자 |
| `subtitle` | 1–80자 |
| `instructor` | 1–40자 |
| `audience` | 1–40자 |

### `bullets` 핵심 포인트

`items`는 1–5개.

| 필드 | 제약 |
| --- | --- |
| `items[].title` | 1–24자 |
| `items[].body` | 1–80자 |

### `split` 2단 설명

| 필드 | 제약 |
| --- | --- |
| `body` | 1–180자 |
| `points` | 문자열 배열. 최대 4개, 각 1–40자. 기본값 `[]` |
| `visual.graphic` | 아래 그림 id |
| `visual.eyebrow` | 1–24자 |
| `visual.headline` | 1–28자 |
| `visual.caption` | 1–80자 |

`visual.graphic`: `quadcopter` `blocks` `avatar` `campus` `blueprint` `quizbot` `checklist` `signal`

### `mission` 실습 미션

`steps`는 1–5개. 학생 화면에서 각 단계는 체크할 수 있고, `tip`이 있으면 단계 아래에 보입니다. `caution`은 주의 문장입니다.

| 필드 | 제약 |
| --- | --- |
| `goal` | 1–120자 |
| `minutes` | 1–240 정수 또는 `null`. 기본값 `null` |
| `steps[].text` | 1–60자 |
| `steps[].tip` | 최대 60자. 기본값 빈 문자열 |
| `caution` | 최대 120자. 기본값 빈 문자열 |

### `code` 코드

| 필드 | 제약 |
| --- | --- |
| `language` | 1–24자. 화면 라벨. `python`, `block`, `text`처럼 자유 |
| `code` | 1–1200자. 줄바꿈은 `\n` |
| `explanation` | 1–180자 |
| `notes` | 문자열 배열. 최대 4개, 각 1–80자. 기본값 `[]` |

### `quiz` 퀴즈

`choices`는 2–4개. `correct: true`인 항목이 정답입니다. 학생과 강사 화면의 **정답 보기**는 그 기기에서만 토글되고, 다른 화면의 정답을 강제로 열지 않습니다.

| 필드 | 제약 |
| --- | --- |
| `prompt` | 1–120자 |
| `choices[].id` | 선택 |
| `choices[].text` | 1–80자 |
| `choices[].correct` | boolean. 기본값 `false` |
| `explanation` | 최대 180자. 정답을 연 뒤에 보임 |

## 최소 예시

```json
{
  "schemaVersion": 1,
  "title": "비행 전 3분",
  "summary": "이륙 전에 확인하는 거리, 배터리, 신호를 한 장씩 봐요.",
  "template": "drone",
  "instructor": "희진 쌤",
  "audience": "초등 5–6학년",
  "slides": [
    {
      "layout": "cover",
      "badge": "드론 실습",
      "title": "비행 전 3분",
      "subtitle": "띄우기 전에 같이 확인하는 짧은 루틴",
      "instructor": "희진 쌤",
      "audience": "초등 5–6학년"
    },
    {
      "layout": "bullets",
      "kicker": "확인",
      "title": "세 가지만 보면 돼요",
      "items": [
        { "title": "거리", "body": "반경 2미터 안에 사람이 없는지 봐요." },
        { "title": "배터리", "body": "부풀지 않았고 잔량이 충분한지 봐요." },
        { "title": "신호", "body": "이륙 전에 크게 이륙합니다라고 말해요." }
      ]
    }
  ]
}
```

AI가 강좌 JSON을 만들 때는 이 문서의 필드 이름과 길이만 맞추면 강좌 목록의 **JSON 가져오기**로 바로 들어갈 수 있습니다. 레이아웃 이름을 새로 만들거나 `schemaVersion`을 빼면 거절됩니다. 색과 글꼴은 JSON에 쓰지 않고 `template` 값(`drone`, `coding`, `metaverse`, `training`)에 맡깁니다. 새 강좌를 문장으로 만들 때는 [design-themes.md](design-themes.md)의 교실용 프롬프트를 같이 씁니다.
