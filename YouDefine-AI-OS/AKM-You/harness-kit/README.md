# harness-kit — 어떤 프로젝트에든 심는 하네스·루프·지식관리·AKM·독립검수 한 벌

> 상태: 활성 · 최종갱신: 2026-09-13 · 다음점검: 두 번째 프로젝트 설치 후
> 표준(왜·무엇): `../knowledge/akm-system-standard.md` · 규칙 원본: `../../rules/` (복사 금지)

## 쓰는 법 (세 줄)

```powershell
node "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\AKM-You\harness-kit\install.mjs" "E:\Workspace\Projects\03_플랫폼개발\youdefine-platform" --project-id youdefine-platform
node "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\AKM-You\harness-kit\audit.mjs"   "E:\Workspace\Projects\03_플랫폼개발\youdefine-platform"
node "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\AKM-You\harness-kit\audit.mjs"   --all "E:\Workspace\Projects"
```

옵션과 뜻:
- `--dry-run` 무엇을 만들지만 출력한다. 처음 심을 때와 `--force` 전에는 반드시 먼저 본다.
- `--action-ledger "<위치>"` CLAUDE.md SSOT 표의 실행 원장 칸에 들어갈 문구. 정하지 않으면 `wiki/ledger/`.
- `--force` `tools/hooks`·`.claude/agents`·`.claude/skills/review`와 CLAUDE.md 키트 블록을 **백업 없이** 키트 최신본으로 덮어쓴다. audit H2가 ❌(구버전)일 때만 쓴다. wiki는 어떤 옵션에도 덮어쓰지 않는다.
- 옵션 없이 여러 번 실행해도 안전하다(있는 파일은 keep).
- audit 종료 코드: 0 = L4, 1 = L4 미만. 1은 "검사 실패"가 아니라 "아직 L4 아님"이다.
- 이미 `harness.config.json`이 있는 폴더는 그 설정의 경로(wiki_dir·index_file·hold_file·ledger_dir)를 따른다. 이 OS처럼 wiki가 루트인 경우가 그렇다.
- 원장·판단노트 템플릿은 키트에 사본이 없다. 설치기가 이 OS `ledger/`·`knowledge/` 원본을 읽어 복사한다.

## 무엇이 들어가나

| 위치 | 내용 | 원본 |
|---|---|---|
| `hooks/` | 훅 5파일. `harness.config.json`을 읽어 동작(doc_dirs·ledger_dir·frozen·skip_dirs) | 이 OS `tools/hooks/`를 설정 기반으로 일반화 |
| `templates/agents/` | 리뷰어 4명. 문서와 코드 둘 다 본다. 규칙은 `{{OS_ROOT}}/rules/`에서 읽는다 | 이 OS `.claude/agents/` |
| `templates/skills/review/` | `/review` 오케스트레이터 | 이 OS `.claude/skills/review/` |
| `templates/CLAUDE.md` | 스키마층 틀. 기존 CLAUDE.md가 있으면 그 위에 얹고 기존 내용은 "프로젝트 고유 규칙"으로 보존 | 이 OS `CLAUDE.md` |
| `templates/wiki/` | INDEX · k-판단노트 틀 (원장·k-템플릿은 사본 없음 — OS 원본을 읽음) | — |
| `templates/harness.config.json` | 프로젝트별 설정 + 루프 계약 4필드 | — |
| `install.mjs` | 설치기(멱등) | — |
| `audit.mjs` | 준수 검사 17항목 → 등급 L0~L4. 읽기 전용 | — |

## 설정 파일 필드 (`harness.config.json`)

- `os_root` 규칙 원본이 있는 이 OS 경로 · `project_id` 가상 노드 id · `wiki_dir`/`doc_dirs`/`ledger_dir`/`index_file`/`hold_file` 지식 층 위치
- `frozen_files`/`frozen_prefixes` 쓰기 차단 · `skip_dirs` 훅 스캔 제외(`.obsidian` 필수) · `virtual_ids` 파일 없이도 관계 대상으로 허용
- `loop` 시작 조건·검증·재시도 상한(Tier별)·종료 조건

## 키트를 고칠 때

1. 여기(`hooks/`, `templates/`)만 고친다. 설치된 프로젝트의 복사본을 직접 고치지 않는다.
2. `kit.json` version을 올린다. audit H2가 구버전 프로젝트를 잡는다.
3. 각 프로젝트에서 `install.mjs <폴더> --force`로 갱신한다.
4. 이 OS 자체도 키트 설치본이다(2026-09-14). OS의 `tools/hooks/`·`.claude/agents/`·`.claude/skills/review/`를 직접 고치지 않는다. 키트를 고치고 OS에도 `--force`로 갱신한다.
