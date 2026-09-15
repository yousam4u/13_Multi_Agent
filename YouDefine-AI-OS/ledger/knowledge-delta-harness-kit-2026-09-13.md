---
id: knowledge-delta-harness-kit-2026-09-13
title: 전 시스템 공통 체계 표준·harness-kit 구축 Knowledge Delta
type: ledger
status: candidate
version: 1.11
created: 2026-09-13
updated: 2026-09-15
owner: You쌤
semantic_role: evaluation
scope: task
scope_id: harness-kit-2026-09-13
authority: working
freshness: current
relations:
  depends_on: [action-ledger]
  governed_by: [akm-metadata-standard, verification-policy]
  related: [akm-system-standard, harness-engineering, loop-engineering]
---

# 전 시스템 공통 체계 표준·harness-kit 구축 Knowledge Delta

## 1. 연결 정보

~~~yaml
action_id: harness-kit-2026-09-13   # Supabase action_ledger 행 번호는 owner INSERT 후 기입
output_ref:
  - AKM-You/knowledge/akm-system-standard.md
  - AKM-You/harness-kit/ (hooks 5 · templates · install.mjs · audit.mjs · README.md · kit.json)
  - harness.config.json (이 OS 루트, audit 대조용)
evidence_ledger_ref: ledger/evidence-akm-system-standard-2026-09-13.md  # /review 실행 후 생성
used_knowledge: [harness-engineering, loop-engineering, harness-vs-loop, llm-wiki, double-entry-knowledge, verification-policy, reviewer-output-contract, akm-metadata-standard, akm-notion-obsidian, akm-operating-pointers, k-doc-system]
target_knowledge: akm-system-standard (신설) · k-doc-system 판단 36 · akm-notion-obsidian §2
~~~

## 2. 변화 요약

~~~yaml
new_findings:
  - "E:\\Workspace\\Projects 활성 9개 프로젝트 전부 하네스 미적용(L0). 2026-09-13 audit --all 실측"
  - "이 OS 자체도 harness.config.json 이 없어 자기 표준 audit 에서 L0 → 루트에 설정 파일을 두고 재측정"
  - "OS 훅 _lib 의 id 색인이 AKM-You/harness-kit 템플릿까지 세어 id 중복 2건 오탐 → harness-kit 폴더를 색인에서 제외"
  - "옵시디언 볼트가 이 OS·상위 폴더 어디에도 열려 있지 않음(.obsidian 없음). akm-notion-obsidian §2 의 D:\\Project 는 사라진 경로"
changed_assumptions:
  - "리뷰어 4명은 문서 전용이 아니다 — 코드·설정도 같은 4각도(테스트·비밀값/주입·다음 개발자·하네스 파일)로 본다"
  - "규칙 원본은 프로젝트마다 복사하지 않고 os_root 로 링크한다. 훅 코드는 복사본이어도 되며 kit_version 으로 구버전을 잡는다"
project_only_conditions:
  - "(2026-09-14 폐기) 이 OS 는 참조 구현이라 자체 tools/hooks 를 쓴다 → OS 도 키트 설치본으로 교체. 두 벌 유지는 이중화 사고 구조"
reusable_candidates:
  - "필수 5요소·준수 등급 L0~L4·적용 절차 5단계 (akm-system-standard §1·§3·§4)"
unresolved_items:
  - "구글 드라이브 폴더 안 디렉터리 정션 취급 (akm-system-standard §5)"
  - "옵시디언 볼트 — 위치는 owner 결정(2026-09-14: 이 OS 폴더). 실제 열기(.obsidian 생성)만 남음"
  - "코드 프로젝트의 실행 원장 SSOT (Supabase 공용 vs wiki/ledger)"
rejected_candidates:
  - "리뷰어 5번째(adversary) 추가 — 4각도 계약이 검증 10회를 거쳤으므로 계약 변경 없이 기존 4명을 코드까지 확장"
  - "(2026-09-14 번복) OS 훅을 키트 훅으로 즉시 교체 — owner 결정 후 교체, lint 98 통과·audit L4 동일 확인"
~~~

## 3. 범위 분류

| 항목 | semantic role | scope | 권장 위치 | 이유 |
|---|---|---|---|---|
| 필수 5요소 표준 | procedure | global | AKM-You/knowledge | 모든 프로젝트에 적용 |
| harness-kit 코드·템플릿 | procedure | global | AKM-You/harness-kit | 재사용 도구 |
| OS 훅 색인 제외·설정 파일 배치 | context | project | k-doc-system 판단 36 | 이 OS 고유 |

## 4. 승격 후보

~~~yaml
promotion_candidate:
  rule: "새 프로젝트는 install → 등록 → audit → 첫 /review → 원장 5단계를 끝내기 전에는 '만들었다'고 하지 않는다"
  trigger_count: 1
  applies_when: ["CLAUDE.md 가 생기는 모든 폴더"]
  does_not_apply_when: ["일회성 스크래치·실험 폴더"]
  evidence: ["스크래치 프로젝트 설치·훅 5개 실입력·audit L2 확인 2026-09-13"]
  falsifier: "두 번째 실제 프로젝트에 설치했을 때 기존 CLAUDE.md·settings 가 깨지면 절차 재설계"
  cross_project_reuse: "2026-09-15 YouDefine_Public(스토리 팩토리)에 첫 실제 설치. 기존 wiki/SCHEMA.md·INDEX·settings.local 보존, 읽기 전용 구역을 frozen 으로, 기존 문서 3개 lint 점진 전환. audit L2→(첫 /review 후) L4 예정"
  status: candidate
~~~

## 5. 반영 판정

| 후보 | 조치 | 대상 | 판정 근거 |
|---|---|---|---|
| akm-system-standard 신설 | add | AKM-You/knowledge | owner 요구, 4각도 검수 후 candidate 유지 |
| k-doc-system 판단 36 | add | knowledge/k-doc-system.md | 이 OS 고유 운영 판단 |
| akm-notion-obsidian §2 볼트 위치 | modify | AKM-You/knowledge | D:\Project 소멸 |

## 6. 주의

- 이 문서가 생성됐다는 이유만으로 Knowledge가 자동 갱신되지 않는다.
- 실행 원장 행은 owner가 Supabase action_ledger에 INSERT한다(AI가 쓰지 않음).

## 7. 2026-09-14 중복 제거 추가 기록

| 중복 | 처리 |
|---|---|
| 훅 5·리뷰어 4·스킬 1·CLAUDE.md 가 OS 와 키트 두 벌 | OS 에 `install.mjs --force` → 한 벌. 백업은 스크래치 `os-backup-before-kit/`(세션 한정) |
| 원장·k 템플릿 3개 바이트 동일 사본 | 키트 사본 삭제, 설치기가 OS 원본을 읽음 |
| 냉정함 규칙·옵시디언 절차·설치 옵션·측정값·루프 4필드가 표준에 재기술 | 표준 v1.2: 원본 링크로 축약 |

## 8. 2026-09-15 첫 실제 프로젝트 설치 — 발견·수정

- 대상: `E:/Workspace/Projects/02_콘텐츠제작/YouDefine_Public`(YouDefine 스토리 팩토리, 동화 자동제작). 기존 `wiki/SCHEMA.md`(사람만 수정 규칙)·`INDEX.md`·`.claude/skills/story-remix`를 보존하고 하네스만 얹음. `frozen_files`에 SCHEMA.md, `frozen_prefixes`에 `references/`·`config/` 추가해 읽기 전용 구역을 지켰다.
- 첫 `/review` 대상: `wiki/procedures/작품제작-표준절차.md`. 결과 **FAIL** — 실제 코드·설정과 어긋난 곳 3곳을 찾음(출력 규격 숫자가 장르마다 다른데 한 값으로 적음, 반복 임계값 2회→실제 3회, 존재하지 않는 파일 경로). Gate 통과 6건 반영해 절차서 수정.
- **키트 버그 발견·수정**: `index_extra_dirs`가 상대경로만 지원해, 프로젝트가 YouDefine-AI-OS `rules/`의 id(verification-policy 등)를 evidence ledger에서 참조하면 lint가 "대상 id 없음"으로 오탐. `_lib.mjs`·`lint-md.mjs`에 절대경로 지원 추가(`resolveExtraDir`), 키트 기본 설정에 `rules/`·`concepts/`·`AKM-You/knowledge/`를 기본 index_extra_dirs로 넣음 — 앞으로 모든 프로젝트에 자동 적용.
- **내 실수 발견·수정**: 이전 세션에서 node -e 스크립트로 경로 문자열을 바꿀 때 이스케이프 문자가 깨져 2곳(절차서 문서 경로, 스토리 팩토리 INDEX·k-문서 HOLD의 경로)에서 백슬래시·글자가 사라졌다. 직접 Read/Edit로 대조해 수정. 교훈: 경로 치환은 node -e 문자열 이스케이프보다 Edit 도구나 forward-slash 경로를 쓴다.
- OS·스토리 팩토리 모두 훅을 다시 설치(`install.mjs --force`)해 버그 수정본 반영 확인. 둘 다 lint 전부 통과·audit L4.

## 9. 2026-09-15 두 번째 실제 프로젝트 — Brain-StoryBook(동화 재료 창고)

- 대상: `E:/Workspace/Projects/02_콘텐츠제작/Brain-StoryBook`. 정리 전(폴더 정리 계획 `workboard/brain-storybook-cleanup-plan-2026-09.md` 미실행) 상태라 `frozen_files`·`frozen_prefixes`는 비워 두고 하네스만 먼저 심음. 이 프로젝트만의 이름 충돌(`children_story_harness`·`harvard_medical_story_harness` = 동화 생성 규칙 폴더, 우리 "하네스"와 다른 뜻)을 k-문서 판단 2에 명시.
- 첫 `/review` 대상: `harness_registry.md`. 결과 **FAIL** — 문서가 적은 실행 경로(`D:\Project\gyeongnam_ai\...`)가 (a) 사라진 드라이브 경로, (b) 이미 "무관한 프로젝트"로 제외됐던 폴더(k-doc-system 판단 32)를 가리키는 것을 4명 모두 독립적으로 잡았다. 안전하게 고칠 수 있는 것(비밀키 보호 공백, INDEX 미등록)만 즉시 반영하고, 경로 자체는 owner 확인 전까지 손대지 않음 — "확실한 근거 없이 고치지 않는다"는 원칙을 실제로 지킨 사례.
- safety 리뷰어가 문서 내 상표·저작권 요소("하버드 의대", 특정 작가·스튜디오 화풍명)를 별도로 잡음 — Correction Gate 대상 아님(법률 판단은 AI가 대신 못함), HOLD로만 기록.
- 이 회차에서 새 키트 버그는 없었음(§8에서 고친 `index_extra_dirs` 절대경로 지원이 그대로 재사용됨). 두 프로젝트 모두 audit L4 유지.

## 10. 2026-09-15 나머지 활성 프로젝트 일괄 설치 (4개) + 발견 3건

- 설치: youdefine-platform(라이브 플랫폼, 기존 DOCS_INDEX 체계 존중), Own-4ch(기존 wiki/SCHEMA.md 존중), Rona-Thread(기존 wiki/SCHEMA.md 존중), edu-portal(정식 wiki 첫 설치). 방과후 엔진은 다른 세션이 같은 날 이미 완료(L4 확인, 중복 작업 안 함). YouRecall은 로컬 폴더 자체가 없어 설치 불가 — 위치 불명으로 AKM-You/INDEX에 기록.
- 각 프로젝트 첫 `/review` 실행. **6개 대상 중 5개 FAIL, 1개(구조만 HOLD)** — zero-findings 없음.
- **가장 중요한 발견 2건(사장님께 즉시 보고)**:
  1. Rona-Thread `fable-prompt/.rona-skill.json`에 평문 토큰(`student_token`) 저장 — 고치지 않고 owner에게 보고만.
  2. edu-portal 배포용 기획서에 관리자 비밀번호 예시값이 그대로 적혀 있었음 — 값 자체를 즉시 제거(Gate 판정: 안전 원칙, 실제 값 여부와 무관하게 문서에서 지워야 함), 실제 운영 값이었는지는 owner 확인 필요.
- 그 외 발견: youdefine-platform의 1순위 안내 문서(DOCS_INDEX.md)가 자기 자신의 폴더 경로를 틀리게 적고 있었고 "다음 단계"가 이미 끝난 일을 가리킴 — 이 프로젝트 자체 결정 절차(DECISIONS.md D-번호) 때문에 수정하지 않고 보고만 함. Own-4ch의 상충 추적 문서 자체가 자기모순(문서가 시키는 대로 하면 오히려 막힘) — SCHEMA.md 규칙("모순은 병기, 덮어쓰지 않음")에 따라 수정하지 않고 보고만 함.
- 이번 회차부터 확립한 원칙: **결정 절차가 이미 있는 문서(DECISIONS.md D-번호 체계, SCHEMA.md "사람만 수정"·"모순은 병기")는 사실 오류를 찾아도 이 세션이 대신 고치지 않는다.** 안전 문제(비밀값 노출)만 예외로 즉시 제거한다.

## 11. 2026-09-15 "기타/보관" 4곳 설치 (Multi-platform·ShortsCreatorSite·VideoInterviewPlanner·vibe3)

- 전부 harness-kit 설치·첫 `/review` 완료. **4개 대상 전부 FAIL**.
- **가장 중요한 발견**: ShortsCreatorSite(학생 대상 쇼츠 제작 도구) 첫 검수에서 두 가지 발견 — (1) 이미지 생성 기본값에 "외국인 금지, 서양인 금지"라는 차별적 문구가 들어 있음, (2) 미성년 학생이 만든 영상을 유튜브·틱톡에 공개 업로드하도록 안내하면서 보호자 동의·공개 범위 선택 안내가 전혀 없음. 둘 다 owner 확인 시급으로 보고만 하고 고치지 않음(문구·정책 변경은 AI가 대신 결정할 사안 아님).
- VideoInterviewPlanner에서 실사용 버그 발견: 5번 문항 드롭다운을 바꾸면 학생이 직접 쓴 답이 경고 없이 지워짐(데이터 유실). 코드 동작 변경이라 수정하지 않고 보고만 함.
- Multi-platform CLAUDE.md의 문서 지도 링크 10개가 전부 `docs/` 경로를 빠뜨려 깨져 있음 — 최근 문서 재구성 결과로 추정되나 owner 확인 전까지 수정하지 않음.
- vibe3 README.md는 유일하게 안전하게 고침 — 이 프로젝트 자신의 다른 문서(AGENTS.md)가 이미 "혼동 금지"로 못 박은 옛 경로를 README가 그대로 안내하고 있어서, 명확한 근거로 Correction Gate 통과 판정 후 정정.
- Real-Sales 폴더는 이번 배치에 포함하지 않음 — `G:\내 드라이브\D드라이브\YouDefine\Real-Sales`(백업)에서 owner 요청으로 복사만 완료, harness-kit 설치는 별도 판단 대기(L0).
- 활성+보관 12개 프로젝트 중 harness-kit 설치 11개 전부 L4. Real-Sales만 미설치. YouRecall은 로컬 폴더 자체가 없어 설치 불가 상태 유지.

## 12. 2026-09-16 ShortsCreatorSite 차별 문구 제거 (owner 지시)

- owner 지시: "shortscreatorsite 차별 문구부터 고쳐줘".
- `index.html`의 Consistency Anchor 예시·네거티브 프롬프트 기본값에서 "외국인 금지"·"서양인 금지"(국적·인종 배제 표현)를 전부 제거. 원래 의도로 보이는 "배경을 한국으로 통일"은 "영어 간판 금지"·"외국 음식 금지"·"서양식 레스토랑 금지"(장소·소품 기준 표현)만 남겨 유지 — 목적은 살리고 배제 표현만 뺌.
- "한국인 고등학생, 외국인 금지" → "한국인 고등학생 등장", 네거티브 칩 "외국인 금지" → "인물 외형 급변 금지"(캐릭터 일관성 목적)로 교체.
- 검증: grep으로 "외국인"·"서양인" 0건 확인, JS 파싱 정상 확인, lint·audit 재실행(L4 유지).
- 남은 HOLD 2건(보호자 동의·공개 범위 안내 부재, 학교 승인 근거 미확인)은 손대지 않음 — 정책 판단이라 owner 결정 필요.

## 13. 2026-09-16 VideoInterviewPlanner 데이터 유실 버그 수정 (owner 지시)

- owner 지시: "VideoInterviewPlanner 데이터 유실 버그도 고쳐줘".
- 5번 문항(드롭다운 설정형 질문)의 `change` 핸들러가 답변란(`answerBox`) 내용을 무조건 덮어쓰던 것을, 자동 생성값과 다르면(직접 수정한 것으로 판단) `confirm()`으로 먼저 확인하도록 바꿈. 취소하면 드롭다운 선택만 되돌리고 답변은 보존. 같은 파일의 초기화 버튼이 이미 쓰던 `confirm()` 패턴을 그대로 재사용해 새 UX 관례를 만들지 않음.
- 검증: JS 파싱 정상 확인(브라우저 미리보기는 로컬 파일이라 상호작용 검증 불가 — 코드 추적으로 대체), lint·audit 재실행(L4 유지). 여러 드롭다운이 있는 질문에서 "동기화된 상태"일 때는 확인 없이 정상 갱신되는 경로도 코드 추적으로 확인.
- 남은 6건(진행률 오차·"추천해줘" 정확 일치·근거 없는 수치·innerHTML 이스케이프·정본 불명·비율 설정 미반영)은 손대지 않음.

## 14. 2026-09-16 VideoInterviewPlanner 나머지 6건 중 5건 수정 (owner 지시)

- owner 지시: "나머지도 고쳐줘"(직전 대화에서 언급한 6가지: 진행률 오차·"추천해줘" 정확일치·근거 없는 수치·innerHTML 이스케이프·정본 불명·비율 설정 미반영).
- **수정한 것 5건**:
  1. innerHTML→textContent — 제목 카드에 학생이 입력한 텍스트가 이스케이프 없이 들어가던 코드 주입 위험 제거.
  2. 비율 설정 실제 반영 — 화면에서 고른 9:16/16:9/1:1이 썸네일 프롬프트에 항상 9:16으로만 고정 출력되던 버그를 `ratioMap`으로 수정.
  3. 근거 없는 수치 6곳 제거 — "조회수 ×2.4", "CTR 36%/40%", "YT Creator Academy", "YouTube 내부 데이터", "10억 뷰 공략", "오후 6~9시 화목토가 최고" 등 구체적 수치·허위 출처를 일반 조언으로 교체. "#Shorts 포함 권장"처럼 수치·허위출처가 없는 일반적 안내는 남김.
  4. "추천해줘" 정확 일치 — `includes`(부분 일치, 문장 중 아무 데나 섞여도 전체 답 소실)를 `===`(정확히 그 단어만)로 좁힘.
  5. 중복 파일 정리 — 삭제하지 않고 `index - 복사본.html`(7/14, 40KB, 구버전)을 `_archive_index-2026-07-14-old-backup.html`로 이름 변경. 날짜·크기로 `index.html`이 정본임을 먼저 확인한 뒤 처리.
- **보류한 것 1건**: 진행률 표시("답변=완료"로 세는 방식)는 이 앱의 다른 모든 문항과 같은 규칙이라, 이것만 바꾸면 오히려 문항마다 기준이 달라지는 새 비일관성을 만들 위험 — 코드 변경 대신 판단으로만 기록하고 owner 재확인 요청.
- 검증: 매 수정 직후 JS 파싱 확인, 최종 lint·audit 재실행(L4 유지). 브라우저 상호작용 테스트는 로컬 파일 제약으로 불가 — 코드 추적으로 대체.

## 15. 2026-09-16 ShortsCreatorSite 나머지 발견 4건 중 3건 수정 (owner 지시)

- owner 지시: "shortscreatorsite도 나머지 발견들 마저 고쳐줘".
- **수정한 것**:
  1. "추천" 버튼·칩 라벨을 실제 판정 문구 "추천해줘"로 통일하고, 판정도 `includes`→`===`(정확 일치)로 좁혀 VideoInterviewPlanner에서 이미 고친 것과 같은 종류의 문제(문장 중 섞이면 전체 답 소실)를 방지.
  2. 저장된 답변을 지우는 "전체 초기화" 버튼 추가(확인창 포함).
  3. S-04(보호자 동의·공개 범위) — 실제 동의서 수집은 코드로 대신할 수 없어, 업로드 체크리스트 2곳과 제작 흐름 안내에 "공개 범위 일부공개 기본, 보호자 동의(초상권) 확인" 문구를 추가하는 선까지 반영.
- **의도적으로 안 고친 것**: S-05(기본 추천 답변의 "경남관광고 2학년 관광조리과" 학교명) — 이 도구 전체가 그 학교 수업 맥락으로 만들어진 것으로 보여, 실제 학교명일 가능성이 높다. 근거 없이 지우거나 일반화하면 오히려 진짜 승인된 내용을 훼손할 위험이 있어 그대로 두고 owner 확인만 요청. 이번 판단은 "확실한 근거 없이 고치지 않는다"는 원칙을 반대 방향(과잉 삭제 방지)으로 적용한 사례.
- 검증: JS 파싱 재확인, lint·audit 재실행(L4 유지).

## 16. 2026-09-16 YouRecall 저장소 확보 + harness-kit 설치·검수

- owner가 `github.com/yousam4u/YouRecall`을 `E:\Workspace\Projects\03_플랫폼개발\YouReCall`로 직접 클론(gh CLI 인증 계정 yousam4u로 성공) — 이전 세션에서 "로컬 폴더 없음"으로 남겼던 HOLD 해소.
- 클론 직후 저장소에 `.env.local.bak-potoiral` 파일이 커밋돼 있는 것을 발견 — 내용 확인 결과 전부 `NEXT_PUBLIC_*`(Next.js 클라이언트 공개 변수, Supabase publishable key 등)이라 실제 비밀값 유출은 아님. 조치 없음(정보만 기록).
- harness-kit 설치(edu-portal·youdefine-platform과 같은 패턴, 기존 CLAUDE.md·wiki 없어 신규 생성) 후 첫 `/review` 대상 README.md — **FAIL, 이번 세션 중 가장 심각한 발견**.
- **핵심 발견**: 앱 코드가 실제로 질의하는 테이블(`yr_learning_sessions`·`yr_captures`·`yr_resources`·`yr_recall_schedules`·`yr_recall_attempts`·`portfolio_projects`)과 저장소 SQL 파일(schema.sql·rls.sql)이 정의하는 테이블(접두어 없음, 다른 이름)이 서로 다름. 저장소 파일만으로는 실사용 테이블에 RLS(행 단위 접근 제한)가 걸려 있는지 확인 불가 — 최악의 경우 사용자 간 학습 기록이 서로 노출될 수 있는 구조. 실제 운영 DB 확인 없이는 참인지 거짓인지 이 세션이 판단할 수 없어, SQL 1줄 확인 명령을 안내하고 owner에게 시급 확인을 요청. 코드·SQL 어느 쪽도 손대지 않음.
- 추가 발견(FAIL): AI 퀴즈 기능이 이미 구현돼 있어 서버에 키만 있으면 학생 학습 기록이 Anthropic API로 전송되는데 README에 고지 없음. 설치 안내가 실제 필요한 SQL(migrations 4개)을 누락. 버전 표기 3곳(v0.7/v0.8/0.9.0) 불일치.
- 검증: lint·audit 재실행(L4). 구조 리뷰어가 표 앞에 진행 서술 1줄을 붙인 형식 위반이 있었으나 판정(PASS)에 영향 없고 전체 합산이 이미 다른 3명의 FAIL로 결정돼 재실행 생략.
