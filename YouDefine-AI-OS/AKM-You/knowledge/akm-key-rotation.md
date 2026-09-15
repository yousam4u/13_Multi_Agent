---
id: akm-key-rotation
type: knowledge
status: draft
scope: 전역(프로젝트 초월) — AKM-You 인스턴스
origin: D:\Project\AKM-You (2026-08-03 이관)
updated: 2026-09-12
relations:
  related: [youdefine-ai-os]
---
# 키 회전(rotation) 체크리스트
> 상태: 활성(3종 회전 완료, 나머지 대기) · 최종갱신: 2026-09-12 · 다음점검: 2026-12-12
> 근거: 아카이브 `.env` 전수 조사 + 로컬 값 마스킹 직후 작성

관련: [[akm-operating-pointers]] 보안 포인터, INDEX.md 정리 이력

## 왜 이 문서가 있나

2026-07-23 `D:\_archive` + `D:\Project\_archive` 전수 조사에서 죽은 아카이브 프로젝트의
`.env` 28개에 라이브 키가 평문으로 흩어져 있었다. 로컬 값은 `<REDACTED-20260723>`로 마스킹했다.

**중요한 사실 2가지:**
1. **유출 벡터는 로컬 디스크 전용** — 아카이브 어떤 `.env`도 git에 추적/푸시되지 않음(확인함). 원격 공개 유출 없음.
2. **마스킹은 로컬 파일에서 값을 지운 것뿐** — 키 자체는 각 서비스에서 아직 유효(live)하다.
   완전 무효화는 각 서비스 콘솔에서 You쌤이 직접 회전해야 한다(아래 절차).

로컬 전용이라 회전이 "필수"는 아니지만, 같은 키가 여러 곳에 재사용됐고(아래) 오래된 죽은
프로젝트 키이므로 **재사용된 고가치 키부터 회전 권장**. 실제 옛 키 값은 마스킹돼 파일엔 없으니,
회전은 "새 키 발급 + 옛 키 폐기"로 콘솔에서 진행한다.

## 회전 대상 (우선순위 순)

보안 포인터 원칙대로 값은 적지 않는다. "무엇을 / 어디서 / 몇 곳에 있었나"만 기록.

| 우선 | 서비스 | 변수명 | 발견 위치(대표) | 재사용 정황 |
|---|---|---|---|---|
| 🔴1 | Supabase | `SUPABASE_SERVICE_ROLE_KEY` | `_archive/OpenClawData/Projects/AfterSchool-Pro/.env` | 서비스롤=RLS 우회, DB 전권 |
| 🔴1 | Supabase | `SUPABASE_KEY` / `VITE_SUPABASE_ANON_KEY` | OpenClawData/.env, Career, Family, AfterSchool-Pro | 프로젝트별 상이 추정 |
| 🔴2 | OpenAI | `OPENAI_API_KEY` | 8개 파일(len 동일) | **동일 키 재사용 강력 추정** — 1회 회전으로 다수 무효화 |
| 🔴2 | Anthropic | `CLAUDE_API_KEY` | OpenClawData/.env, Career, pinix-ai | 동일 키 재사용 추정 |
| 🟡3 | Google AI | `GEMINI_API_KEY` / `GOOGLE_AI_API_KEY` / `VITE_GEMINI_API_KEY` | 20+개 파일 | 광범위 재사용 |
| 🟡3 | Slack | `SLACK_BOT_TOKEN` / `SLACK_APP_TOKEN` | Aiagent/yousam_agents/.env | |
| 🟡3 | Netlify | `NETLIFY_AUTH_TOKEN` | pinix-ai/Landing-Item-Pay-Subscription/.env | |
| 🟡3 | Google OAuth | `client_id` / `client_secret` | OpenClawData/.env, Career | |
| 🟡3 | Google | `GOOGLE_CALENDAR_CREDENTIALS` | YouDefine_ai_agent 복사본/config/.env | 파일 경로 참조일 수 있음 — 확인 |
| 🟢4 | Telegram | `TELEGRAM_BOT_TOKEN` (봇 10+개) | Telegram/Bots 계열, afterschool-engine, personal_bot | 죽은 봇이면 BotFather에서 삭제 |

## 서비스별 회전 절차

각 항목: ① 콘솔에서 새 키 발급 → ② 살아있는 프로젝트가 쓰면 새 키로 교체 → ③ 옛 키 폐기(revoke).

- [ ] **Supabase** (platform.supabase.com → 프로젝트 → Settings → API)
  - service_role/anon 키 확인. anon은 원래 클라이언트 공개용이지만 RLS 미흡 시 위험 → RLS 점검.
  - service_role 유출이 진짜 위험 → JWT secret 회전(모든 키 무효화됨) 고려. 죽은 프로젝트면 프로젝트 자체 일시정지/삭제가 가장 확실.
- [ ] **OpenAI** (platform.openai.com → API keys) — 옛 키 Revoke, 새 키 발급. 재사용됐으니 살아있는 사용처(있으면) 일괄 교체.
- [ ] **Anthropic** (console.anthropic.com → API Keys) — 동일.
- [ ] **Google AI / Gemini** (aistudio.google.com → Get API key) — 옛 키 삭제, 새 키 발급.
- [ ] **Slack** (api.slack.com/apps → 해당 앱 → OAuth / App-Level Tokens) — 토큰 Revoke/재발급. 앱이 죽었으면 앱 삭제.
- [ ] **Netlify** (app.netlify.com → User settings → Applications → Personal access tokens) — 옛 토큰 삭제.
- [ ] **Google OAuth client** (console.cloud.google.com → APIs & Services → Credentials) — client_secret 재설정 또는 클라이언트 삭제.
- [ ] **Telegram** (BotFather) — 죽은 봇: `/deletebot`. 유지할 봇: `/revoke` 후 새 토큰.

## 재발 방지

- [ ] 앞으로 `.env`는 항상 `.gitignore`에 등록(대부분 이미 됨 — 그래서 원격 유출 0).
- [ ] 살아있는 프로젝트는 키를 하나의 출처에서만 관리하고 죽을 때 `.env`를 지우거나 마스킹.
- [ ] 정기 점검: `AKM-You/tools/check-secrets.ps1`(있으면) 또는 이 조사 절차를 반기 1회 반복.
- [ ] 보안 원칙은 [[akm-operating-pointers]] 참조: 값이 아니라 위치·변수명만 기록.

## 진행 기록

| 날짜 | 항목 | 상태 |
|---|---|---|
| 2026-07-23 | 아카이브 `.env` 28개 로컬 값 마스킹 | ✅ 완료 |
| 2026-07-23 | git 추적 여부 확인(원격 유출 0) | ✅ 완료 |
| 2026-07-24 | 노션 발행 (📤 발행본 하위, 출처 표기) | ✅ 완료 |
| 2026-09-12 | **OpenAI·Gemini·Anthropic 3종 회전 (You쌤 콘솔 재발급)** — 계기: `YouDefine_Public`(스토리 팩토리) `.env`에 실값이 있고 백업이 G드라이브(클라우드)에 있던 것을 복원 검토 중 발견 | ✅ 완료 |
| 2026-09-12 | 옛 값 마스킹 2곳(E: 복원본 `.env`, G: 백업 `.env`) → 잔존 실값 0 검증. 새 값은 `C:\YouDefine-Secrets\.env`에만 (3종 모두 입력 확인, 값 미열람) | ✅ 완료 |
| 2026-09-12 | 스토리 팩토리 `pipeline/_env.py`를 시크릿 금고 우선(금고 → 프로젝트 .env, REDACTED 무시)으로 변경 | ✅ 완료 |
| 2026-09-12 | 잔여: Windows **사용자 환경변수** `OPENAI_API_KEY`가 금고 값과 다름(구 키 추정) → 로더가 환경변수를 먼저 인식. 환경변수 삭제 필요 (You쌤 또는 승인 후 실행). `GEMINI_API_KEY` 환경변수는 금고와 동일 | ⬜ 대기 |
| (예정) | 나머지 서비스(Supabase·Slack·Netlify·Google OAuth·Telegram 봇) 회전 | ⬜ You쌤 콘솔 작업 대기 |
