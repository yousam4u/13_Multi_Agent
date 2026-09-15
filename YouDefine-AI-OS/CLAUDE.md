# youdefine-ai-os — 스키마층 (CLAUDE.md)

<!-- harness-kit v1.0 · 설치 2026-09-15 · 표준: G:/내 드라이브/13_Multi_Agent/YouDefine-AI-OS/AKM-You/knowledge/akm-system-standard.md -->

이 파일은 규칙의 원본이 아니라 **규칙이 어디 있고 어떤 순서로 일하는지**만 적는다. 긴 설명은 넣지 않는다. 규칙 원본은 YouDefine-AI-OS 한 곳(`G:/내 드라이브/13_Multi_Agent/YouDefine-AI-OS/rules/`)에만 있다.

## 세션 시작 (SessionStart 훅이 요약을 출력한다)

1. `G:/내 드라이브/13_Multi_Agent/YouDefine-AI-OS/AKM-You/knowledge/akm-operating-pointers.md` — 응답 기준·보안 포인터. 한국어, Windows 경로, 초보자 기준.
2. `INDEX.md` — 이 프로젝트 문서 지도. 새 문서는 반드시 여기 한 줄 등록.
3. `knowledge/k-doc-system.md` §HOLD — 미확인 보류 항목. 추정으로 메우지 않는다.

## 작업 수명주기 (모든 의미 있는 작업 — 루프)

```
① 선조회  이 프로젝트 판단 노트와 AKM-You/knowledge 를 먼저 읽는다 (원문·코드보다 먼저)
② 실행    하네스 안에서. 한 번에 한 기능. Source 없는 사실은 HOLD로 남긴다
③ 검증    /review <파일>  → 독립 리뷰어 4명(evidence·safety·reader·structure) 병렬, 규칙 합산
④ 복식기입 실행 원장 1행 + 지식 원장 delta (ledger/)
⑤ 동기화  INDEX.md 갱신. 전역으로 쓸 지식은 AKM-You 로 승격 후보 표시
```

- 루프 계약(harness.config.json `loop`): 시작 조건 · 검증 방법 · 재시도 상한(Tier별 Cap) · 종료 조건. Cap 도달·근거 부재·Readback 악화면 멈추고 HOLD.
- 리뷰어는 정본을 고치지 않는다. 수정은 Canonical Writer가 Correction Gate 통과분만.
- 검수에서 FAIL·HOLD가 0건이면 완벽한 게 아니라 리뷰어가 느슨한 것이다. `⚠ zero-findings`로 표시한다.

## SSOT — 원본은 한 곳에만

| 무엇 | 원본 | 비고 |
|---|---|---|
| 이 프로젝트 지식 | `./` (이 프로젝트 안) | 옵시디언은 같은 파일을 보는 창, 노션은 발행 사본 |
| 규칙·정책·리뷰어 계약 | `G:/내 드라이브/13_Multi_Agent/YouDefine-AI-OS/rules/` | 복사하지 않는다. 링크한다 |
| 전역 재사용 지식 | `G:/내 드라이브/13_Multi_Agent/YouDefine-AI-OS/AKM-You/knowledge/` | 두 번째 프로젝트에서 필요해지면 승격 |
| 실행 원장 | wiki/ledger/ (실행 원장 SSOT 를 정하면 여기 적는다) | |
| 비밀값 | `.env` (git 제외) · 값은 문서에 절대 복사 금지 | 문서에는 변수명·위치만 |

## 훅 (하네스 검증 장치, `.claude/settings.json` → `tools/hooks/`, 설정 `harness.config.json`)

| 훅 | 하는 일 |
|---|---|
| SessionStart | 열린 HOLD, 최근 evidence, 세션 시작 시각 기록 |
| PreToolUse Write/Edit | 동결 파일·`.env` 쓰기 차단 |
| PostToolUse Write/Edit `*.md` | frontmatter 필수 필드·허용값·relations 실존·위키링크 lint |
| Stop | 지식 문서를 고쳤는데 ledger/ 에 기록이 없으면 종료 차단 |

훅이 막으면 우회하지 말고 원인을 고친다. 훅은 node 단독 실행이며 플러그인에 의존하지 않는다.

## 하지 않는 것

- 같은 내용을 두 문서에 쓰지 않는다. 링크한다.
- Source 없는 날짜·시간·장소·비용·"동작한다"를 단정하지 않는다.
- "늘봄학교" 표현을 쓰지 않는다. 브랜드는 You쌤융합교육원 / YouDefine.
- 사용자 확인이 필요한 삭제·외부 발송·결제·DB 쓰기는 확인 전에 하지 않는다.

<!-- 아래는 프로젝트 고유 내용. 키트 갱신 시 위 블록만 교체된다. -->

## 프로젝트 고유 규칙 (YouDefine-AI-OS)

- 이 폴더가 문서·지식 정본이다. wiki 층이 루트에 바로 있다(concepts/ knowledge/ rules/ designs/ ledger/ outputs/). 설정은 `harness.config.json`.
- 규칙 문서(원본은 각 파일, 여기서 요약하지 않는다): `rules/doc-writing-principles.md` 작성·검수·보안(§1-2 산출물은 `depends_on: [<case-id>]` 필수) · `rules/akm-metadata-standard.md` frontmatter · `rules/verification-policy.md` Tier·Gate·Stop·HOLD · `rules/reviewer-output-contract.md` 리뷰어 계약 · `concepts/ontology.md` 노드·관계어·무결성.
- 방과후 산출물 원본은 `D:\Workspace\Projects\afterschool-engine\data\output\`. 이 OS는 포인터만.
- 비밀값 정본은 `C:\YouDefine-Secrets\.env`(클라우드 동기화 밖). 문서에는 변수명·위치만.
- 구축 순서는 **하네스 먼저** (`concepts/harness-vs-loop.md` §3).
- 사용자 확인이 필요한 Supabase 쓰기는 확인 전에 하지 않는다.
- 훅·리뷰어·스킬은 `AKM-You/harness-kit` 설치본이다(2026-09-14 교체). 고칠 때는 키트를 고치고 `install.mjs --force`로 갱신한다. 이 파일 위 블록도 그때 함께 교체된다.
