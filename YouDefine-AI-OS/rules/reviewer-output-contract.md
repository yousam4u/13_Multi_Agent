---
id: reviewer-output-contract
title: 리뷰어 출력 계약
type: rule
status: candidate
version: 0.4
created: 2026-09-12
updated: 2026-09-13
owner: You쌤
semantic_role: procedure
scope: youdefine-ai-os
authority: working
freshness: current
tags: [AKM, verification, reviewer, harness]
relations:
  governed_by: [verification-policy, akm-metadata-standard]
  depends_on: [verification-policy]
  applies_to: [outputs, knowledge, concepts, rules, designs]
---

# 리뷰어 출력 계약

> 정의 | 독립 리뷰어 4명(evidence · safety · reader · structure)이 공통으로 따르는 입력·출력·권한 계약이다. [[verification-policy]]를 집행하는 기술 규격이며 정책을 새로 만들지 않는다.

## 1. 독립성 계약

1. 리뷰어는 작성자의 대화·사고 과정을 보지 못한다. 입력은 대상 파일, Source 파일, 이 계약, [[verification-policy]]뿐이다.
2. 리뷰어는 Read·Grep·Glob만 가진다. Write·Edit·Bash가 없으므로 정본을 고칠 수 없다. 수정 권한은 Canonical Writer에게만 있다(정책 §13).
3. 리뷰어는 서로의 결과를 보지 못한다. 합산은 `/review` 오케스트레이터가 규칙으로만 한다(§4).

## 2. 냉정함 강제 규칙

정책 §7이 "취향은 수정 근거가 아니다"를 정했다면, 이 계약은 반대 방향을 막는다.

1. **기본 판정은 HOLD다.** PASS는 증거로 올라가야 한다.
2. **locator 없는 PASS는 무효다.** 모든 SUPPORT 행은 `source_ref`와 `locator`(파일 경로 + 줄/절/표)를 가져야 한다. 없으면 오케스트레이터가 UNSUPPORTED로 강등한다.
3. **칭찬·총평·격려 금지.** 출력은 §3 표, verdict 한 줄, (HOLD일 때) hold 4필드뿐이다. 그 외 텍스트는 "관련 파일" 경로 목록이라도 금지한다(2026-09-12 r2에서 safety·reader가 꼬리 목록을 붙임 — 경미 위반으로 기록). "전반적으로 잘 작성됨" 같은 문장이 있으면 출력 형식 위반으로 재실행한다.
3-1. **SUPPORT + class 1~3은 PASS다.** NOTE로 낮춰 적지 않는다(r2에서 evidence가 class 3을 NOTE로 기록 — 판정에 영향은 없었으나 표 규칙과 어긋남).
3-2. **INACCESSIBLE을 적기 전에 Glob으로 파일 실존을 확인한다.** id 참조는 `Grep "^id: <id>$"`로 푼다. 탐색 실패를 INACCESSIBLE로 적는 것은 보수적 오류라 허용되지만 반복되면 리뷰어 프롬프트 재검토 대상이다.
4. **evidence_class는 정책 §5의 6등급 중 하나를 명시한다.** 리뷰어 자신의 판단은 6등급(자기비평)이며, 6등급만으로는 SUPPORT를 줄 수 없다.
5. **주장 단위로만 말한다.** 문서 전체 인상이 아니라 claim_id 하나에 verdict 하나다.
6. **못 확인한 것은 INACCESSIBLE로 적는다.** 확인 못 했는데 SUPPORT로 적는 것이 최악의 위반이다.

## 3. 출력 형식 (전원 동일)

```
## reviewer: <evidence|safety|reader|structure>
## target: <파일 경로>
## risk_tier: <0|1|2|3>   ← 대상 frontmatter 또는 호출자 지정. 없으면 2로 가정

| claim_id | claim | source_ref | locator | relation | evidence_class | verdict |
|---|---|---|---|---|---|---|
| E-01 | ... | ... | ... | SUPPORT / CONTRADICT / UNSUPPORTED / INACCESSIBLE | 1~6 | PASS / NOTE / HOLD / FAIL |

## verdict: <PASS | PASS_WITH_NOTE | HOLD | FAIL>
## hold:            ← verdict가 HOLD일 때만, 정책 §11 4필드 필수
  missing_evidence:
  next_single_check:
  owner_or_authority:
  resume_condition:
```

claim_id 접두어: evidence=E, safety=S, reader=R, structure=T.

행별 verdict 규칙:

| relation | verdict |
|---|---|
| SUPPORT + evidence_class 1~3 | PASS |
| SUPPORT + evidence_class 4~5 | NOTE |
| SUPPORT + evidence_class 6 | HOLD (자기비평만으로는 통과 불가) |
| UNSUPPORTED, INACCESSIBLE | HOLD |
| CONTRADICT | FAIL |

**reader 예외**: reader는 사실 권한이 없으므로 판정을 **낮추기만** 한다. reader의 "해당 축 문제 없음" 행(SUPPORT, class 6, locator에 검사 범위 기재)은 PASS로 기록한다. reader가 문제를 찾은 행만 HOLD/FAIL이 된다. 이 예외가 없으면 어떤 문서도 PASS에 도달할 수 없다(2026-09-12 첫 실행에서 확인).

리뷰어 verdict = 자기 행들 중 최악. FAIL > HOLD > NOTE > PASS.

### 3-1. 형식 강제와 판정 예외 (v0.4, 2026-09-13)

배경: 9/12~13 검수 10회 중 형식 위반 재실행 7회(표 앞 진행문·표 뒤 "관련 파일" 목록), 같은 리뷰어의 판정 번복 3회(`type: output`, 가상 노드, "대상 없음"을 HOLD). 프롬프트로 막아도 대상이 바뀌면 재발해, 리뷰어 정의 파일(`.claude/agents/reviewer-*.md`)에 아래를 박았다.

- **형식**: 헤더 3줄 → 표 → `## verdict:` → (HOLD/FAIL) `## hold:` 외 어떤 문장·목록도 금지. 경로는 locator 열에만.
- **대상 없음 = PASS**: 검사 범위에 해당 항목이 없으면 SUPPORT/PASS + 검사 범위. HOLD가 아니다.
- **구조 예외**(lint-md와 동일): 가상 노드 `youdefine-ai-os`는 존재하는 대상으로 본다. `type: output`은 허용값이다. INDEX ⬜ 선등록 id는 대상으로 허용. `outputs/` 산출물은 폴더 단위 INDEX 등록으로 충분. 정의문은 concept 전용.
- **reader 상한**(k-notice-writing 판단 4): 학교 안내문은 엔진 알림장 템플릿이면 owner 기준 충분. 반 배정·도착 지점·귀가·준비물 "없음"·학교 서면 승인·안전 전문은 NOTE로 내고 "(판단 4: owner 기준 밖)"을 적는다. FAIL·HOLD는 독자를 **틀리게** 행동시키는 것에만.
- **safety relation**: 네 값 중 하나만. `risk_tier` 줄은 "표시 N, 실질 M"까지.

## 4. 합산 규칙 (오케스트레이터 전용, 모델 판단 금지)

1. 리뷰어 4명 중 하나라도 FAIL → 전체 FAIL.
2. FAIL 없고 하나라도 HOLD → 전체 HOLD. HOLD 4필드는 해당 리뷰어 것을 그대로 옮긴다.
3. HOLD 없고 하나라도 NOTE → PASS_WITH_NOTE.
4. 전원 PASS → PASS.
5. 리뷰어가 출력 형식을 어기면(총평 문장, locator 누락 PASS) 그 리뷰어를 1회 재실행한다. 재실행도 위반이면 그 리뷰어 verdict를 HOLD로 기록한다.
6. Tier 3 대상은 전체 PASS여도 사람 승인 없이 사용 불가(정책 §3).

## 5. 결과 저장

오케스트레이터는 합산 결과를 `ledger/evidence-<target-id>-<YYYY-MM-DD>.md`에 [[evidence-ledger-template]] 형식으로 저장한다. 리뷰어 4명의 원본 표는 그 파일 부록에 그대로 붙인다. 원장 행(실행 원장)은 별도로 기입한다.

## 6. 냉정함 자가 점검 (오케스트레이터가 기록)

- 4명 합계 FAIL·HOLD 행이 0이면 `note: zero-findings` 를 남긴다. 3회 연속 zero-findings인 리뷰어는 프롬프트 재검토 대상이다.
- 실측 지표: 리뷰어별 행 수, FAIL 수, HOLD 수, locator 누락 강등 수.

---

Document Version: 0.4
Review Status: candidate
Next Review: 드론 알림장 대상 첫 `/review` 실행 후
