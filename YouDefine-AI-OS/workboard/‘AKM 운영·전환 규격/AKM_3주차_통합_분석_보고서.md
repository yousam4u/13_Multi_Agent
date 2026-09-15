# AKM 1~3주차 통합 분석 보고서

- 분석 대상: DEXA AKM 1·2·3주차 웹 가이드
- 분석일: 2026-08-12
- 분석 관점: 콘텐츠 구조, 교육 설계, 에이전트 지식관리, 실무 적용성, YouDefine 확장 가능성

## 1. 요약 결론

세 자료는 단순한 ‘노트 정리법’이 아니라, AI 에이전트가 근거를 읽고 판단을 재사용하며 오류를 통제하는 운영 체계를 3단계로 가르친다.

1. 1주차: 지식을 역할별로 분리하고 출처·권한·적용 범위를 연결한다.
2. 2주차: 첫 작업의 판단을 다음 작업에서 재사용하고 변화량을 기록한다.
3. 3주차: 재사용 가능한 결과가 되기 전 근거 중심의 유한한 검증을 수행한다.

전체 흐름은 `구조화 → 재사용 → 검증`이다. YouDefine 관점에서는 각각 `Memory Layer`, `Workflow/Knowledge Update`, `Evaluation & Quality Gate`에 대응한다. 강의 자료로서 구조와 안전성은 매우 우수하지만, 초보 학습자에게는 개념과 산출물이 많아 인지 부담이 높다. 핵심 개념을 줄인 입문 경로와 You쌤의 실제 반복 업무 예제를 추가하면 활용도가 크게 높아진다.

## 2. 주차별 핵심 분석

| 구분 | 1주차 | 2주차 | 3주차 |
|---|---|---|---|
| 핵심 질문 | 무엇을 어떤 책임으로 저장할 것인가? | 이전 판단을 다음 작업이 어떻게 다시 쓸 것인가? | AI 초안을 언제 수정하고 언제 멈출 것인가? |
| 핵심 목표 | 지식 구조와 운영 지식의 분리 | Knowledge v1→v2 재사용 및 갱신 | 근거 기반 자가검증과 품질 판정 |
| 대표 개념 | Source, Knowledge, Context, Procedure, Evaluation | reused, modified, added, held, delta | baseline, evidence, correction gate, no-degradation, risk tier |
| 핵심 산출물 | Manifest, 답변 참고 노트, 에이전트 운영 카드 | 결과 v1·v2, Knowledge v1·v2, delta | evidence ledger, 검증 결과, HOLD, Learn Back 후보 |
| 성공 증거 | 원문 직접 확인과 Source-to-Claim 연결 | 이전 판단이 두 번째 결과에 쓰인 위치 | 근거 있는 최소 수정과 명시적 중단 |
| 실패 방지 | 전체 Vault 이전 금지, privacy-safe 자료 사용 | 미확인 내용을 HOLD, 같은 scope는 기존 지식 갱신 | 과잉 검증·허위 수정·무한 루프 방지 |

### 2.1 1주차: 지식의 집이 아니라 ‘운영 지도’ 만들기

1주차의 가장 중요한 공헌은 답변 참고 지식과 에이전트 운영 지식을 분리한 점이다. Source와 Knowledge는 ‘무엇을 말할 것인가’를, Context·Procedure·Evaluation은 ‘어떤 조건과 절차로 실행하고 검증할 것인가’를 담당한다.

또한 기존 Obsidian·Notion·Logseq·폴더를 폐기하거나 전면 이전하지 않고 `PRESERVE → POINT → SYNTHESIZE`로 연결하도록 설계했다. 이는 구축 비용과 데이터 손상 위험을 낮춘 현실적인 도입 전략이다. 설치가 막히면 4분 후 중단하고 HOLD 또는 NOT TESTED로 기록하는 규칙도 교육 현장에서 매우 유용하다.

다만 첫 주에 INDEX·SCHEMA·ROUTER·LOOP, 3개 노트, 3개 파일, Manifest, Source-to-Claim, Verify, Learn Back까지 등장하므로 초보자는 ‘왜 하는지’보다 양식 작성에 매몰될 수 있다.

### 2.2 2주차: 저장된 정보가 아니라 재사용된 판단 만들기

2주차는 ‘기억이 있다’는 선언을 실제 파일 증거로 바꾼다. 첫 작업에서 안내문 v1과 Knowledge v1을 만들고, 두 번째 작업에서는 Knowledge v1을 먼저 읽은 후 새 Source와 Context 때문에 달라진 부분만 반영한다.

`reused / modified / added / held`의 네 가지 delta 구분은 특히 강력하다. 변경된 내용뿐 아니라 유지된 판단과 계속 보류된 경계까지 기록하므로, 버전 업데이트가 단순 덮어쓰기가 아니라 판단 계보가 된다. 같은 질문과 scope라면 새 노트를 늘리지 않고 기존 Knowledge를 갱신한다는 원칙도 지식 중복을 억제한다.

다섯 값(`MY_TASK`, `MY_FIRST_SOURCES`, `MY_NEW_SOURCE`, `MY_CONTEXT`, `MY_OUTPUT_ROOT`)만 바꾸도록 제한한 것은 재현성을 높인다. 반면 PROMPT A·B·C가 길고 중복 규칙이 많아 실제 운영에서는 템플릿 또는 스킬로 자동화할 필요가 있다.

### 2.3 3주차: 더 많이 비평하지 않고, 더 강한 근거로 유한하게 검증하기

3주차는 Refinement와 Verification을 분리한다. 문장을 매끄럽게 만드는 활동과 사실·수치·조건을 검증하는 활동은 다르며, 같은 모델의 자기비평은 독립적 사실 증명이 아니라 질문 후보에 불과하다고 명시한다.

핵심 흐름은 다음과 같다.

`baseline 동결 → 고영향 질문 3~5개 → 독립 증거 확인 → correction gate → 최소 수정 1회 → no-degradation readback → PASS/HOLD/FAIL → 조건부 Learn Back`

검증이 많을수록 안전하다는 통념을 반박하고, false correction·over-editing·critique noise·weak-judge propagation 같은 과잉 검증의 위험을 구체화한 점이 탁월하다. 위험 Tier별 근거 수준과 correction cap, 여섯 가지 stop rule, HOLD의 네 필드를 제시해 검증을 ‘무한 비평’이 아닌 ‘유한한 의사결정 절차’로 만든다.

단점은 논문형 개념과 정책 블록의 밀도가 매우 높다는 점이다. 일반 학습자에게는 3주차가 사실상 전문가 과정처럼 느껴질 수 있다.

## 3. 세 자료의 통합 작동 원리

| 단계 | 입력 | 처리 | 출력 | 다음 단계로 넘기는 것 |
|---|---|---|---|---|
| 구조화 | 원문·노트·프로젝트 조건 | 역할 분리, authority·scope·freshness 확인 | 정본 지식 + 운영 카드 | 신뢰 가능한 기준과 실행 규칙 |
| 재사용 | Knowledge v1 + 새 Source/Context | 선조회, 차이 판정, 같은 scope 갱신 | 결과 v2 + Knowledge v2 + delta | 재사용·변경·보류의 계보 |
| 검증 | baseline + source + 수용 기준 | 증거 질문, 최소 수정, readback, stop | 판정 + evidence + Learn Back 후보 | 검증된 지식 또는 명확한 HOLD |

이 구조의 핵심은 ‘저장량’이 아니라 판단의 계보와 수정 권한이다. Source가 사실의 근거를 제공하고, Knowledge가 재사용 판단을 담으며, Procedure가 실행 순서를 정하고, Evaluation이 수정 가능 여부를 판정한다. 실패는 프롬프트를 무작정 다시 쓰는 대신 수정해야 할 레이어로 되돌아간다.

## 4. 교육 설계 평가

### 강점

- 완성 예시를 먼저 보여준 뒤 개념과 템플릿으로 분해해 학습 전이를 돕는다.
- 개인정보·credential·비공개 자료 사용을 반복적으로 제한해 안전 경계를 명확히 한다.
- PASS만 성공으로 보지 않고 PASS_WITH_NOTE, HOLD, FAIL, NOT TESTED를 정직한 결과로 인정한다.
- 설치, 파일 작성, 검증, 다음 7일 행동까지 연결해 강의가 ‘이해’에서 끝나지 않는다.
- 검색·lint·AI 요약을 원문 검증과 혼동하지 않도록 한다.
- 실제 에이전트 운영에 필요한 authority, freshness, scope, evidence, stop rule을 일관되게 반복한다.

### 개선점

1. 개념 수 감축: 입문자는 주차별 필수 개념 3개만 먼저 배우고 나머지는 고급 레인으로 분리한다.
2. 산출물 경량화: 1주차는 ‘정본 노트 1개 + 운영 카드 1개’, 2주차는 ‘delta 1개’, 3주차는 ‘검증표 1개’를 필수로 제한한다.
3. 용어 한글 병기: authority=판정 권한, scope=적용 범위, freshness=최신성처럼 최초 등장부터 고정한다.
4. 시각적 통합 지도: 세 주차의 파일과 흐름을 한 장으로 제시해 학습자가 현재 위치를 잃지 않게 한다.
5. 운영 자동화: 긴 프롬프트 A·B·C와 검증 정책을 스킬 또는 워크플로로 감싸 입력값만 받도록 한다.
6. 실측 지표 추가: ‘시간 절감’을 추정하지 말고 첫 작업·두 번째 작업 소요시간, 재사용 판단 수, HOLD 해소율을 실제 기록한다.

## 5. YouDefine AI Operating System 적용 제안

| AKM 요소 | YouDefine 권장 위치 | 담당 역할 예시 |
|---|---|---|
| Source·Knowledge·pointer | Memory/RAG Layer | 메모리쌤·데이터쌤 |
| Context·Procedure | Workflow Engine / Agent Operating Card | 총괄쌤·도메인 PM |
| delta·v1/v2 갱신 | Knowledge Update Pipeline | 메모리쌤 |
| evidence ledger·Verify | Quality Gate | 체크쌤·테스트쌤 |
| risk tier·stop rule | Policy/Router | Hermes OS / Model Router |
| Learn Back 후보 | Evaluation → Policy Update 대기열 | 체크쌤 검증 후 인간 승인 |

권장 운영 순서는 다음과 같다.

1. 도메인 에이전트가 Task·Context·Source를 확정한다.
2. Specialist Agent가 결과물을 만들고 재사용 판단을 Knowledge에 남긴다.
3. 다음 작업은 Knowledge를 먼저 읽고 새 Source만 결합한다.
4. 메모리쌤이 delta를 기록하되 같은 질문·scope면 기존 Knowledge를 갱신한다.
5. 체크쌤은 위험 Tier에 맞는 evidence만 요구하고 correction cap을 적용한다.
6. HOLD는 부족한 증거, 다음 확인, 책임자, 재개 조건을 반드시 포함한다.
7. Learn Back은 즉시 전역 규칙으로 승격하지 않고 반복·반증·전이 확인 후 인간이 승인한다.

## 6. You쌤 업무에 적용하기 좋은 첫 사례

가장 적합한 파일럿은 ‘학교별 드론 수업 안내문 갱신’이다.

- Source: 학교별 승인 시간표, 장소 안내, 안전수칙, 교구 안내
- Knowledge: 공통 안내 원칙, 학교별 확정 정보, 미확인 항목
- Context: 학교·학기·대상 학년·학부모 독자·발송 채널
- Procedure: 기존 Knowledge 선조회 → 새 공지 반영 → delta → 안내문 생성
- Evaluation: 시간·장소·반별 수업·준비물·안전 문구의 원문 일치 검증
- HOLD 예시: 교실 변동 가능, 방학 일정 미확정, 교구비 승인 대기

이 사례는 반복 빈도가 높고 v1/v2 비교가 쉬우며, 개인정보를 제거한 가상 데이터로도 충분히 시험할 수 있다. 첫 파일럿에서 기록할 지표는 작성 소요시간, 재사용 판단 수, 수정 항목 수, HOLD 수, 최종 검증 오류 수의 다섯 가지면 충분하다.

## 7. 최종 평가

| 평가 항목 | 점수(100) | 판단 |
|---|---:|---|
| 개념적 완성도 | 95 | 지식 구조·재사용·검증이 일관된 체계를 이룸 |
| 실무 적용성 | 91 | 파일 기반 에이전트 운영에 바로 적용 가능 |
| 안전·근거 설계 | 97 | privacy, direct read, authority, HOLD, stop rule이 매우 강함 |
| 초보 접근성 | 76 | 설명은 친절하지만 개념과 산출물의 양이 많음 |
| 자동화 준비도 | 88 | 변수와 판정 구조는 명확하나 프롬프트가 길고 수작업 비중이 큼 |
| YouDefine 적합도 | 96 | Memory·Workflow·Evaluation 구조와 직접 결합 가능 |

종합 평가는 **92/100**이다. 현재 자료는 이미 전문가 수준의 AKM 커리큘럼이다. 다음 발전 단계는 내용을 더 추가하는 것이 아니라, 초보용 최소 경로와 자동화된 실행 표면을 만드는 것이다. 쉽게 말하면 엔진은 충분히 좋다. 이제 운전석을 더 단순하게 만들 차례다.

## 8. 분석 대상

- [AKM 1주차 수강생 워크벤치](https://dexa.art/akm1w/)
- [AKM 2주차: 첫 작업의 판단을 두 번째 작업이 다시 쓰게 만들기](https://dexa.art/akm2w/)
- [AKM 3주차: AI 초안을 다시 써도 되는 지식으로 바꾸는 자가검증 루프](https://dexa.art/akm3w/)

> 주의: 점수와 YouDefine 매핑은 페이지 내용을 바탕으로 한 분석자의 평가·제안이며, 원문 제작자의 공식 판정이 아니다.
