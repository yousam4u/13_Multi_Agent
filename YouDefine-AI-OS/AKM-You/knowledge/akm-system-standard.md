---
id: akm-system-standard
title: 전 시스템 공통 체계 표준 (필수 5요소 + 옵시디언 연계)
type: rule
status: candidate
version: 1.3
created: 2026-09-13
updated: 2026-09-14
owner: You쌤
semantic_role: procedure
scope: global
authority: working
freshness: current
risk_tier: 2
audience: You쌤 · 앞으로 이 체계를 적용받을 모든 프로젝트를 여는 AI 에이전트
tags: [AKM, 하네스, 루프, 지식관리, 검수, 옵시디언, 표준]
relations:
  part_of: [youdefine-ai-os]
  depends_on: [harness-engineering, loop-engineering, llm-wiki, double-entry-knowledge, verification-policy, reviewer-output-contract]
  related: [akm-notion-obsidian, akm-operating-pointers, akm-metadata-standard, ontology, multi-agent, harness-vs-loop]
---
# 전 시스템 공통 체계 표준

> 2026-09-26 사용자 합의 추가: [[yousam-global-policy]]를 전역 선독한다. 모든 환경을 포괄하되 경량·표준·엄격으로 깊이를 조절하며, 이 문서의 4인 독립 검수는 엄격 작업에 필수다. Claude 훅 설치 여부와 타 도구의 실제 집행 여부는 별개다. 새 산출물 위치·민감 원문·금전 승인·규칙 변경에는 최신 헌장을 적용한다.
> 상태: 후보(candidate) · 최종갱신: 2026-09-14 · 다음점검: 두 번째 프로젝트에 설치한 뒤
> 근거: owner 요구(2026-09-13) "나의 모든 시스템은 하네스·루프·지식관리·AKM이 필수, 검수는 여러 각도에서 단호하고 냉정하게, 옵시디언과 일관되게, 앞으로 만들 곳에도 적용"

> **정의** | You쌤이 쓰는 모든 시스템(지금 있는 것과 앞으로 만들 것 전부)이 반드시 갖춰야 하는 다섯 가지 요소와, 그것을 어떤 프로젝트에든 똑같이 심고 확인하는 방법을 정한 규칙이다. 규칙의 긴 설명은 여기 없다. 원본 문서로 링크한다.

## 0. 한 문장

**모든 시스템은 "틀(하네스) 안에서, 흐름(루프)을 돌고, 배운 것을 원장(지식관리)에 적고, 다른 곳에서도 쓸 것은 전역(AKM)으로 올리며, 내보내기 전에 남 4명(독립 검수)이 냉정하게 본다."** 이 다섯 개 중 하나라도 없으면 그 시스템은 미완성이다.

## 1. 필수 5요소

| # | 요소 | 쉬운 말 | 최소 구현물 (이게 있어야 "있다"고 친다) | 원본 규칙 |
|---|---|---|---|---|
| ① | **하네스** | 실수해도 걸러지는 틀 | `CLAUDE.md`(스키마층) · `harness.config.json` · 훅 4종(세션 시작·동결 차단·lint·종료 대차) · `.env` git 제외 · 비밀값 실제 값은 클라우드 동기화 폴더(G:) 밖 로컬 `.env`(정본 `C:\YouDefine-Secrets\.env`)에만, 문서에는 변수명·위치만([[doc-writing-principles]] §6-1) | [[harness-engineering]] |
| ② | **루프** | 매번 같은 순서로 돌고 멈추는 법 | 5단계 수명주기(CLAUDE.md) · 루프 계약 4필드(`harness.config.json` `loop`가 원본) | [[loop-engineering]], [[harness-vs-loop]] |
| ③ | **지식관리** | 배운 것을 찾을 수 있게 적기 | 지도(INDEX) · 판단 노트(k-<프로젝트>, HOLD 절 포함) · 원장 폴더(evidence·delta 템플릿 2종) · frontmatter + 위키링크. 실제 경로는 `harness.config.json`(index_file·hold_file·ledger_dir)이 정한다 — 기본은 `wiki/` 아래, 이 OS처럼 루트일 수도 있다 | [[llm-wiki]], [[double-entry-knowledge]], [[akm-metadata-standard]] |
| ④ | **AKM** | 원본은 한 곳, 전역으로 올릴 것은 올리기 | 규칙 원본을 복사하지 않고 YouDefine-AI-OS로 링크 · 프로젝트 지식은 wiki, 두 번째 프로젝트에서 필요해지면 `AKM-You/knowledge`로 승격 · `AKM-You/INDEX.md`에 프로젝트 포인터 1행 | [[akm-operating-pointers]] 저장 위치 포인터 |
| ⑤ | **독립 검수** | 남 4명이 각자 냉정하게 보고, 합산은 규칙으로 | 리뷰어 4명(`reviewer-evidence·safety·reader·structure`, 읽기 전용) · `/review` 스킬 · evidence ledger 1건 이상 | [[verification-policy]], [[reviewer-output-contract]] |

### 1-1. 검수가 "단호하고 냉정"하다는 것의 뜻

냉정함의 규칙(기본 HOLD·locator 없는 PASS 무효·독립성·총평 금지·규칙 합산·zero-findings 경고)은 [[reviewer-output-contract]] §1·§2·§4·§6이 원본이고, Tier 3 사람 승인은 [[verification-policy]] §3이 원본이다. 여기서는 다시 쓰지 않는다. 이 표준이 **더하는 것**은 둘뿐이다.

- **코드도 같은 4각도로 본다.** evidence는 테스트·실행 결과를, safety는 비밀값·주입·인증 누락을, reader는 다음 개발자를, structure는 하네스 파일 존재를 본다(리뷰어 틀 `harness-kit/templates/agents/`).
- **외부 발송·결제·삭제가 든 대상**은 safety 리뷰어가 "표시 2, 실질 3"으로 올려 Tier 3 기준으로 심사한다. 정책 §3의 Tier 3 정의를 바꾸는 것이 아니라 승격 심사다.

## 2. 옵시디언 연계 규칙

볼트 위치·설정·유지 루틴의 원본은 [[akm-notion-obsidian]] §2·§7이다. 여기서는 **모든 프로젝트에 강제되는 것** 두 가지만 적는다.

1. **옵시디언은 저장소가 아니라 창이다.** 볼트는 문서 정본 폴더(이 OS) 위에 하나만 연다. 코드 프로젝트 `wiki/`를 같은 그래프에 넣는 방법(정션)은 [[akm-notion-obsidian]] §2에 있고, 드라이브 안 정션 취급은 HOLD(§5)다.
2. **`.obsidian` 폴더는 훅이 건드리지 않는다.** `harness.config.json`의 `skip_dirs`에 `.obsidian`이 있어야 한다(audit O1). 링크는 이중 대괄호 위키링크만 쓴다 — AI가 쓴 링크가 그래프에 그대로 나타나야 하기 때문이다.

## 3. 적용 절차 (지금 있는 프로젝트·앞으로 만들 프로젝트 공통)

```
0. 미리보기  install.mjs <프로젝트 폴더> --project-id <id> --dry-run   (아무것도 쓰지 않는다)
1. 설치     같은 명령에서 --dry-run 만 뺀다
            ⚠ 갱신용 --force 는 tools/hooks·.claude/agents·.claude/skills/review·CLAUDE.md 키트 블록을 백업 없이 덮어쓴다. 반드시 --dry-run 을 먼저 본다
2. 등록     AKM-You/INDEX.md 활성 프로젝트 표에 한 줄 (audit A1)
3. 확인     audit.mjs <프로젝트 폴더>  → 등급 L0~L4
4. 첫 검수  /review <그 프로젝트의 핵심 문서 하나>  → evidence ledger 1건 (audit R3)
5. 원장     실행 원장 1행 + k-<프로젝트>.md delta
```

명령의 전체 경로·옵션(`--action-ledger`, `--force` 경고, 종료 코드 의미, `--all` 전체 현황)은 `AKM-You/harness-kit/README.md`가 원본이다. **새 프로젝트를 만들 때 1~5를 끝내기 전에는 "만들었다"고 하지 않는다.**

## 4. 준수 등급 (audit이 기계적으로 매긴다)

| 등급 | 뜻 | 조건 |
|---|---|---|
| L0 미적용 | 아무 틀도 없음 | — |
| L1 하네스만 | 실수는 걸러지지만 배우지 못함 | H1~H5 전부 |
| L2 +지식관리 | 배우지만 아무도 검수 안 함 | + K1~K4 |
| L3 +독립검수 | 검수까지 됨 | + R1~R3 |
| L4 완비 | 루프 계약·AKM 연결·옵시디언 제외까지 | + 루프 항목 L1·L2(등급 이름이 아니라 audit 검사 id) · A1·A2 · O1 |

측정값은 여기 적지 않는다(시간이 지나면 거짓이 된다). 최근 측정 원문은 가장 새 evidence ledger 부록(예: [[evidence-akm-system-standard-2026-09-13]] 부록 E)에 있고, 현재 값은 `audit.mjs --all`을 돌려 본다. 목표는 활성 프로젝트 전부 L4.

## 5. HOLD (확인 전에는 단정하지 않는다)

- 구글 드라이브 동기화 폴더(`G:\내 드라이브`) 안의 디렉터리 정션을 드라이브 클라이언트가 따라가서 대상 내용을 업로드하는지, 무시하는지 — **owner가 실제로 하나 만들어 드라이브 웹에서 확인**한 뒤에 §2-2를 확정한다. 확인 전 대안: 프로젝트 wiki를 두 번째 볼트로 연다.
- 옵시디언 볼트 위치 — **owner 결정(2026-09-14): 이 OS 폴더 `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS`**. `.obsidian` 폴더가 생기면(owner가 옵시디언에서 연 뒤) 이 항목은 닫는다. 설정 절차는 [[akm-notion-obsidian]] §2.
- 실행 원장(Supabase `action_ledger`)을 코드 프로젝트들도 공용으로 쓸지, 프로젝트별 `wiki/ledger/`만 쓸지 — owner 결정. 결정 전 키트 CLAUDE.md는 `wiki/ledger/`를 가리킨다.

## 6. 하지 않는 것

- 규칙 문서(`rules/`)를 프로젝트에 복사하지 않는다. 포인터만(audit A2가 잡는다).
- 리뷰어에게 작성 배경·의도를 주지 않는다. 대상·Tier·Source·독자만.
- 훅이 막으면 우회하지 않는다. 원인을 고친다.
- 옵시디언·노션·텔레그램·슬랙을 원본으로 쓰지 않는다. 창이다.
- audit 등급을 손으로 적지 않는다. 명령을 돌린 결과만 적는다.
- 설치된 복사본(`tools/hooks/`·`.claude/agents/`·`.claude/skills/review/`)을 직접 고치지 않는다. 키트를 고치고 `--force`로 갱신한다. 이 OS도 마찬가지다.

## delta 이력

### v1.2 → v1.3 (2026-09-14, r2 검수 HOLD 4행 → Gate 통과분 반영, [[evidence-akm-system-standard-2026-09-14-r2]])

| 분류 | 내용 | 근거 |
|---|---|---|
| modified | §3 1단계에 `--force` 백업 없는 덮어쓰기 경고 복원 (S-08 — v1.2 중복 제거 때 본문에서 빠진 것을 재발로 판정) | 안전·책임 경계 |
| modified | §4 L4 조건 `L1·L2` → "루프 항목 L1·L2(audit 검사 id)" (R-01) | 등급 이름과 충돌 |
| modified | §1 ③ 경로는 harness.config.json 이 정한다 (R-02) | OS 처럼 루트가 wiki 인 경우 |
| modified | §6 설치본 직접 수정 금지 (R-03) | README §키트를 고칠 때 |
| rejected | R-04 `node` 접두·R-08 용어 풀이 | 제안 |

### v1.1 → v1.2 (2026-09-14, 중복 제거)

| 분류 | 내용 | 근거 |
|---|---|---|
| modified | §1-1 냉정함 규칙 7줄 → 계약·정책 링크 + 이 표준이 더하는 2가지만 | 같은 내용을 두 문서에 쓰지 않는다 |
| modified | §2 옵시디언 5규칙 → 강제 2가지만, 나머지는 akm-notion-obsidian 원본 | 동일 |
| modified | §3 명령·옵션 설명 → 단계 이름만, 원본은 harness-kit/README | 동일 |
| modified | §4 측정값 삭제 → evidence ledger 부록 참조 | 측정값은 시간이 지나면 거짓 |
| modified | §1 ② 루프 4필드 나열 → harness.config.json 이 원본 | 동일 |
| added | 이 OS 자체가 키트 설치본이 됨(훅·리뷰어·스킬 교체, 템플릿 사본 3개 삭제) | OS 두 벌 유지가 이중화 사고 구조 |

### v1.0 → v1.1 (2026-09-13, r1 검수 HOLD → Correction Gate 통과분 반영, [[evidence-akm-system-standard-2026-09-13]])

| 분류 | 내용 | 근거 |
|---|---|---|
| modified | §1 ① 비밀값 실제 값 위치 한 줄 추가 (S-03) | doc-writing-principles §6-1 |
| modified | §1-1 Tier 3 열거를 정책 §3 문구로 정정, 외부 발송·결제·삭제는 safety 승격 심사로 표현 (E-11·S-06) | verification-policy §3, 리뷰어 safety 템플릿 |
| modified | §2-5 고아 노트 점검 방법 명시 (R-06) | 옵시디언 그래프 Filters "Orphans" |
| modified | §3 절차에 --dry-run 선행·--force 경고·--action-ledger·절대 경로·종료 코드 의미 추가 (S-07·R-02~R-05) | install.mjs·audit.mjs 사용법 |
| held | audit 출력 원문은 evidence ledger 부록 E에 첨부 (E-07). r2 재검수는 owner 개시 | Cap 1 소진 |
| rejected | R-09 드라이브 문자 통일·R-11 용어 풀이 — 제안이라 Gate 근거 아님 | 정책 §7 |

### v1.0 (2026-09-13)

| 분류 | 내용 | 근거 |
|---|---|---|
| added | 필수 5요소·옵시디언 5규칙·적용 절차·준수 등급·HOLD 3건 | owner 요구 2026-09-13, 이 OS의 훅·리뷰어·계약을 일반화 |
| added | `AKM-You/harness-kit/` (hooks 5 · templates · install.mjs · audit.mjs) | 스크래치 프로젝트에 설치 → 훅 5개 실입력 검증 → audit L2 확인 |
