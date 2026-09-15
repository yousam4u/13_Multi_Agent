# {{PROJECT_ID}} — 스키마층 (CLAUDE.md)

<!-- harness-kit v{{KIT_VERSION}} · 설치 {{DATE}} · 표준: {{OS_ROOT}}/AKM-You/knowledge/akm-system-standard.md -->

이 파일은 규칙의 원본이 아니라 **규칙이 어디 있고 어떤 순서로 일하는지**만 적는다. 긴 설명은 넣지 않는다. 규칙 원본은 YouDefine-AI-OS 한 곳(`{{OS_ROOT}}/rules/`)에만 있다.

## 세션 시작 (SessionStart 훅이 요약을 출력한다)

1. `{{OS_ROOT}}/AKM-You/knowledge/akm-operating-pointers.md` — 응답 기준·보안 포인터. 한국어, Windows 경로, 초보자 기준.
2. `{{INDEX_FILE}}` — 이 프로젝트 문서 지도. 새 문서는 반드시 여기 한 줄 등록.
3. `{{HOLD_FILE}}` §HOLD — 미확인 보류 항목. 추정으로 메우지 않는다.

## 작업 수명주기 (모든 의미 있는 작업 — 루프)

```
① 선조회  이 프로젝트 판단 노트와 AKM-You/knowledge 를 먼저 읽는다 (원문·코드보다 먼저)
② 실행    하네스 안에서. 한 번에 한 기능. Source 없는 사실은 HOLD로 남긴다
③ 검증    /review <파일>  → 독립 리뷰어 4명(evidence·safety·reader·structure) 병렬, 규칙 합산
④ 복식기입 실행 원장 1행 + 지식 원장 delta ({{LEDGER_DIR}}/)
⑤ 동기화  {{INDEX_FILE}} 갱신. 전역으로 쓸 지식은 AKM-You 로 승격 후보 표시
```

- 루프 계약(harness.config.json `loop`): 시작 조건 · 검증 방법 · 재시도 상한(Tier별 Cap) · 종료 조건. Cap 도달·근거 부재·Readback 악화면 멈추고 HOLD.
- 리뷰어는 정본을 고치지 않는다. 수정은 Canonical Writer가 Correction Gate 통과분만.
- 검수에서 FAIL·HOLD가 0건이면 완벽한 게 아니라 리뷰어가 느슨한 것이다. `⚠ zero-findings`로 표시한다.

## SSOT — 원본은 한 곳에만

| 무엇 | 원본 | 비고 |
|---|---|---|
| 이 프로젝트 지식 | `{{WIKI_DIR}}/` (이 프로젝트 안) | 옵시디언은 같은 파일을 보는 창, 노션은 발행 사본 |
| 규칙·정책·리뷰어 계약 | `{{OS_ROOT}}/rules/` | 복사하지 않는다. 링크한다 |
| 전역 재사용 지식 | `{{OS_ROOT}}/AKM-You/knowledge/` | 두 번째 프로젝트에서 필요해지면 승격 |
| 실행 원장 | {{ACTION_LEDGER}} | |
| 비밀값 | `.env` (git 제외) · 값은 문서에 절대 복사 금지 | 문서에는 변수명·위치만 |

## 훅 (하네스 검증 장치, `.claude/settings.json` → `tools/hooks/`, 설정 `harness.config.json`)

| 훅 | 하는 일 |
|---|---|
| SessionStart | 열린 HOLD, 최근 evidence, 세션 시작 시각 기록 |
| PreToolUse Write/Edit | 동결 파일·`.env` 쓰기 차단 |
| PostToolUse Write/Edit `*.md` | frontmatter 필수 필드·허용값·relations 실존·위키링크 lint |
| Stop | 지식 문서를 고쳤는데 {{LEDGER_DIR}}/ 에 기록이 없으면 종료 차단 |

훅이 막으면 우회하지 말고 원인을 고친다. 훅은 node 단독 실행이며 플러그인에 의존하지 않는다.

## 하지 않는 것

- 같은 내용을 두 문서에 쓰지 않는다. 링크한다.
- Source 없는 날짜·시간·장소·비용·"동작한다"를 단정하지 않는다.
- "늘봄학교" 표현을 쓰지 않는다. 브랜드는 You쌤융합교육원 / YouDefine.
- 사용자 확인이 필요한 삭제·외부 발송·결제·DB 쓰기는 확인 전에 하지 않는다.

<!-- 아래는 프로젝트 고유 내용. 키트 갱신 시 위 블록만 교체된다. -->
## 프로젝트 고유 규칙

(실행 방법 · 포트 · 데이터 위치 · 배포 절차를 한 줄씩. 긴 설명은 wiki/ 로)
