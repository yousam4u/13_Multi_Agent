# You쌤융합교육원 by YouDefine — 강의 슬라이드

You쌤 유희진이 강의 슬라이드를 만들고, 수업 중에 학생 화면을 같은 장으로 맞추거나 자유롭게 넘겨 주는 웹 앱입니다. 학생은 로그인하지 않습니다. QR 또는 숫자 4자리로 들어옵니다.

슬라이드 색과 배치는 [SlideSpeak Slide Design Prompts](https://slidespeak.co/slide-design-prompts)의 **Atlassian Style**을 YouDefine 브랜드 색에 맞춘 **YouDefine Playbook** 테마입니다. 원문과 우리 교실용으로 고친 문장은 [docs/design-themes.md](docs/design-themes.md)에 있습니다. 프롬프트는 [MIT](https://github.com/SlideSpeak/slide-design-prompts/blob/main/LICENSE)이며 상업적 사용이 가능합니다. 출처는 [SlideSpeak/slide-design-prompts](https://github.com/SlideSpeak/slide-design-prompts)입니다.

## 데모 계정

강사 로그인에 쓰는 기본값입니다. 환경 변수로 바꿀 수 있습니다.

| 항목 | 기본값 | 환경 변수 |
| --- | --- | --- |
| 강사 아이디 | `heejin` | `INSTRUCTOR_ID` |
| 비밀번호 | `class2026` | `INSTRUCTOR_PASSWORD` |
| 표시 이름 | `You쌤 유희진` | `INSTRUCTOR_NAME` |

로그인 화면에는 이 계정이 안내로 나옵니다. 숨기려면 `SHOW_DEMO_HINT=false`. 배포 환경에서는 `AUTH_SECRET`을 긴 임의 문자열로 바꾸고, HTTPS라면 `COOKIE_SECURE=true`로 둡니다. 예시는 `.env.example`에 있습니다.

로컬에서는 환경 변수가 없어도 위 기본값으로 바로 로그인됩니다.

## 실행

수업할 때는 개발 서버 대신 프로덕션 모드를 씁니다. 화면이 중간에 로딩으로 멈추지 않고, 폰에서도 안정적입니다.

Windows PowerShell:

```powershell
cd C:\dev\web_slide
npm.cmd install
npm.cmd run classroom
```

`npm run classroom`은 빌드한 뒤 `next start -H 0.0.0.0 -p 43123`으로 모든 네트워크 인터페이스에서 엽니다. 브라우저에서 [http://localhost:43123](http://localhost:43123) 을 엽니다.

슬라이드를 고치며 확인할 때만 개발 서버를 켭니다.

```powershell
npm.cmd run dev
```

처음 실행하면 Windows 방화벽이 Node.js의 사설 네트워크 허용을 물을 수 있습니다. **허용**을 누르세요. 허용하지 않으면 폰에서 주소가 맞아도 열리지 않습니다.

## 같은 Wi-Fi에서 폰으로 확인하기

브라우저 주소가 `localhost`나 `127.0.0.1`이어도 QR과 복사되는 참여 링크는 이 PC의 LAN IPv4와 현재 포트를 씁니다. Wi-Fi 주소를 Hyper-V나 WSL 주소보다 먼저 고릅니다. 예를 들어 `http://192.168.0.12:43123/live/1234`입니다. 학생 폰은 선생님 컴퓨터와 같은 Wi-Fi에 있어야 합니다.

직접 주소를 정하려면 `.env.local`에 다음처럼 넣습니다. `PUBLIC_BASE_URL`이 있으면 QR은 그 주소만 씁니다.

```
PUBLIC_BASE_URL=http://192.168.0.12:43123
```

## 화면

| 경로 | 누가 | 하는 일 |
| --- | --- | --- |
| `/login` | 강사 | 아이디와 비밀번호 |
| `/` | 강사 | 카드뉴스 강좌 목록, 분류, 검색, 가져오기, 새 강좌, 템플릿 |
| `/editor/[deckId]` | 강사 | 템플릿, 슬라이드 편집, 미리보기, 자동 저장, JSON 보내기 |
| `/present/[code]` | 강사 | 수업 진행, QR, 따라오기/자유보기, 종료 |
| `/join` | 학생 | 숫자 4자리 입력 |
| `/live/[code]` | 학생 | 슬라이드 보기. 로그인 없음 |

처음 실행하면 드론, 코딩, 메타버스, 교사연수 샘플 강좌 4개가 만들어집니다. 강좌와 수업 기록은 `data/` 아래 JSON 파일에 저장되며, 그 파일은 git에 올리지 않습니다. 폴더가 없으면 샘플로 다시 채워집니다.

## 수업 동기화

**수업 시작**은 그 강좌의 진행 중인 수업이 있으면 같은 4자리 코드로 돌아가고, 없으면 새 코드를 만듭니다. 코드가 만들어질 때의 슬라이드가 수업 스냅샷입니다. 수업 중에 편집기에서 고친 내용은 다음 수업에 반영됩니다.

- **강사 화면 따라오기**: 강사가 장을 넘기면 학생 화면도 바로 그 장으로 바뀝니다. 학생은 직접 넘길 수 없고, "강사 화면 따라가는 중"이 보입니다.
- **자유보기**: 학생은 앞뒤 장을 직접 넘깁니다. 강사가 장을 바꿔도 학생의 현재 장은 유지됩니다. 강사 화면의 **진행한 곳까지만 자유보기**가 켜져 있으면(기본값) 이번 수업에서 강사가 연 가장 먼 장까지만 갈 수 있고, 끄면 전체 장을 볼 수 있습니다. "자유보기 모드"와 **강사 화면으로 돌아가기**가 보입니다.
- 자유보기에서 다시 따라오기로 바꾸면 학생 화면은 강사의 현재 장으로 즉시 붙습니다.
- **수업 종료** 이후 그 코드는 슬라이드를 더 보여 주지 않고 "수업이 종료되었습니다"를 보여 줍니다.

실시간 경로는 `src/lib/sync/types.ts`의 `LiveSyncPort` 하나뿐입니다. 지금 구현(`src/lib/sync/local-sync.ts`)은 세션 JSON 파일과 프로세스 안 pub/sub이고, 학생과 강사 화면은 SSE(`/api/live/[code]/stream`)로 이벤트를 받습니다. 슬라이드 변경을 데이터베이스에 폴링하지 않습니다.

나중에 Supabase로 바꿀 때는 이 포트만 교체하면 됩니다.

- `start` / `update`는 `live_sessions` 한 행을 갱신합니다.
- `subscribe`는 채널 `live:{code}`의 Realtime Broadcast를 듣습니다.
- 접속 인원은 Realtime Presence로 옮길 수 있습니다.

로컬 어댑터의 이벤트는 서버 프로세스 메모리에 있으므로, `next dev` 또는 `next start`처럼 프로세스가 하나인 실행에서 동작합니다.

## 슬라이드 JSON

스키마 설명은 [docs/slide-schema.md](docs/slide-schema.md)입니다. 강좌 목록의 **JSON 가져오기**와 편집기의 **JSON** 버튼이 같은 형식을 주고받습니다. AI가 강좌를 만들 때도 그 문서의 필드와 길이만 맞으면 됩니다.

강의 종류별 템플릿은 `src/templates/`에 있고, `npm run check:templates`가 같은 스키마로 검사한 뒤 `src/templates/json/`에 저장합니다. 목록의 **템플릿으로 새 강의 만들기**는 그 파일을 복사해 새 강좌로 만듭니다. 빌드(`npm run build`) 때도 이 검사를 먼저 합니다.

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run classroom` | 빌드 후 수업용 서버, 포트 43123. Windows에서는 `npm.cmd run classroom` |
| `npm run dev` | 개발 서버, 포트 43123. Windows에서는 `npm.cmd run dev` |
| `npm run start` | 이미 빌드된 서버 실행, 포트 43123 |
| `npm run typecheck` | TypeScript 검사 |
| `npm run lint` | ESLint |
| `npm run build` | 템플릿 검사 후 프로덕션 빌드 |
| `npm run check:templates` | 강의 템플릿 JSON을 스키마로 검사 |
