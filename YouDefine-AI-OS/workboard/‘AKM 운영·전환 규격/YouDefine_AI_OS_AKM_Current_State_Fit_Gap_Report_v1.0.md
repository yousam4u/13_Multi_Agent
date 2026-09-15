# YouDefine
## AI Operating System
### AKM 현행 적용 진단·적합성·전환 보고서

**Version 1.0**  
**기준일:** 2026-08-12  
**발행:** You쌤융합교육원  
**표준 기준 경로:** G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS  
**분석 방식:** 실제 폴더·파일·INDEX·대표 운영 문서 기준

---

## 0. 보고서 목적

이 보고서는 AKM 1~3주차 원칙을 YouDefine-AI-OS에 적용할 때 무엇을 새로 만들 것인지 제안하는 문서가 아니다. 표준 기준 폴더의 실제 구조를 조사하여 다음 네 범주로 판정한다.

1. 현재 적용되어 있어 유지할 부분
2. 아직 적용되지 않아 새로 보강할 부분
3. 현재 시스템에는 필요 없거나 중복되는 부분
4. 개념은 필요하지만 YouDefine 방식으로 변환하여 적용할 부분

문서에 계획만 적힌 상태와 실제 폴더·파일·도구가 존재하는 상태를 구분한다.

---

## 1. Executive Summary

### 1.1 최종 진단

YouDefine-AI-OS는 AKM을 처음부터 도입해야 하는 시스템이 아니다. 실제 루트에 knowledge, ledger, rules, concepts, outputs, apps, designs, Architecture-Constitution, AKM-You가 존재하며, INDEX.md가 이들을 하나의 지도와 상태 체계로 연결한다.

특히 다음 기능은 이미 운영 수준으로 구현되어 있다.

- 지식 문서와 실행 기록의 복식 구조
- 프로젝트 지식과 전역 지식의 분리
- 원본을 복사하지 않는 포인터 중심 관리
- confirmed/draft 상태와 문서 승격
- 작업 로그와 판단 노트의 교차 연결
- 출력물과 지식 문서의 분리
- 반복 교훈의 문서→절차→자동화 승격
- 포인터 검증과 정기 점검
- 드론 안내문 및 콘텐츠 파이프라인 적용 사례

따라서 현행 AKM 성숙도는 개념·폴더·운영 습관 기준 약 70% 수준으로 판단한다. 남은 핵심은 폴더 추가가 아니라 다음의 실행 계약 보강이다.

- Source의 권위·범위·최신성
- 주장 단위 Evidence
- Baseline 동결
- 근거 기반 Correction Gate
- 위험도별 검증 상한
- 구조화된 HOLD와 재개 조건
- Knowledge Delta
- candidate에서 confirmed로의 승격 기준

### 1.2 최종 방향

> AKM-You나 새 AKM 저장소를 추가하지 않고, 현행 knowledge·ledger·INDEX 구조에 검증 계약을 심는다.

### 1.3 네 범주 요약

| 범주 | 핵심 판정 |
|---|---|
| 현재 적용 | MOC, 복식 원장, 프로젝트/전역 지식 분리, Pointer, 상태·버전, Output 분리, 반복 승격 |
| 미적용 | Evidence Ledger, Correction Gate, Risk Tier, Correction Cap, HOLD 4필드, No-degradation |
| 불필요 | 별도 AKM OS, 전체 자료 이전, 전 작업 풀 검증, 새 테스트 Agent, 중복 Memory 폴더 |
| 변환 적용 | Source/Context를 폴더 대신 메타데이터로, Learn Back을 기존 원장 승격으로, Baseline을 버전/hash로 |

---

## 2. 표준 기준 폴더 현황

### 2.1 루트 구조

| 현재 항목 | 실제 역할 | AKM 관점 |
|---|---|---|
| INDEX.md | 전체 문서 MOC·상태 지도 | INDEX + Router |
| rules | 전역 작성·검수·보안 규칙 | Procedure/Policy |
| concepts | 핵심 개념과 적용 사례 | Knowledge |
| knowledge | 프로젝트·도메인 판단 노트 | Project Knowledge |
| ledger | 실행·발송·사용·이전 기록 | Action/Evaluation Memory |
| outputs | 실제 업무 산출물 | Output |
| apps | 실행 코드·자동화 | Action/Procedure Implementation |
| designs | 시스템·연동 설계 | Architecture Knowledge |
| Architecture-Constitution | 공식 헌법·규격 | Canonical Policy |
| AKM-You | 프로젝트 초월 전역 지식 | Global Knowledge/Operational Memory |
| workboard | 현재 작업과 운영 문서 | Working Memory |

### 2.2 중요한 현행 경계

현재 시스템은 다음 원칙을 이미 명시하고 있다.

- YouDefine-AI-OS의 원본 SSOT는 G 드라이브다.
- C 드라이브는 동기화 문제를 해결하는 브릿지이며 새 SSOT가 아니다.
- 다른 프로젝트에서도 쓰이면 AKM-You, 아니면 프로젝트 knowledge에 둔다.
- 애매하면 프로젝트에 두고 두 번째 프로젝트에서 필요할 때 전역으로 승격한다.
- AKM-You는 D 드라이브 전체의 유일한 전역 지식층이며 중복 생성하지 않는다.
- 프로젝트 원본을 AKM-You에 복사하지 않고 포인터로 연결한다.

이 경계는 AKM 원칙에 매우 적합하며 그대로 유지해야 한다.

---

## 3. 현재 적용되어 있는 부분

## 3.1 전체 지식 지도와 진입점

**현재 구현**

루트 INDEX.md가 rules, concepts, knowledge, ledger, apps, outputs, designs, AKM-You를 연결하고 confirmed/draft/예정 상태를 표시한다.

**AKM 대응**

AKM의 INDEX 역할과 새 자료의 위치를 찾는 Router 역할 일부가 이미 적용되어 있다.

**판정:** 완전 적용

**조치:** 유지. 새 AKM INDEX를 만들지 않는다. 새로운 AKM 관련 문서는 루트 INDEX에 등록한다.

## 3.2 복식 지식 축적

**현재 구현**

- ledger/action-ledger.md: 모든 작업의 추가 전용 실행 원장
- knowledge/k-doc-system.md: 문서 시스템 운영 판단
- notice-log.md ↔ k-notice-writing.md
- contentflow-log.md ↔ ContentFlow 판단·명령 문서

**AKM 대응**

Action 기록과 재사용 Knowledge를 분리하고 연결하는 구조가 이미 구현되어 있다. 이는 AKM 2주차의 지식 복리와 매우 유사하다.

**판정:** 적용

**보강:** 각 ledger 항목이 어떤 Knowledge 변경 후보를 발생시켰는지 delta 링크를 추가한다.

## 3.3 프로젝트 지식과 전역 지식 분리

**현재 구현**

- knowledge: YouDefine-AI-OS 또는 특정 프로젝트용
- AKM-You: 프로젝트를 초월하는 기계·계정·습관·운영 포인터

**판정:** 완전 적용

**중요 결정:** 두 knowledge 폴더를 합치지 않는다. 이름이 같아도 범위가 다르다.

## 3.4 포인터 중심 관리

**현재 구현**

AKM-You INDEX는 프로젝트 내용을 복사하지 않고 먼저 읽을 파일만 가리킨다. 포인터 검증기와 매주 예약 점검도 존재한다.

**AKM 대응**

기존 지식의 집을 허물지 않고 운영 지도를 연결한다는 1주차 핵심이 구현되어 있다.

**판정:** 실행 적용

**조치:** 유지. Source Registry도 원본 복사보다 URL·경로·locator 중심으로 설계한다.

## 3.5 상태·버전·승격

**현재 구현**

- frontmatter에 status, version, updated, owner
- confirmed/draft 구분
- 동일 수작업·교훈이 3회 반복되면 문서→절차→자동화로 승격
- 애매한 지식은 프로젝트에서 시작해 재사용 시 전역 승격

**판정:** 적용

**보강:** draft와 confirmed 사이에 candidate/reviewed 상태를 추가하여 단일 사례의 성급한 정본화를 막는다.

## 3.6 Output과 Knowledge 분리

**현재 구현**

outputs/case-drone-notice와 outputs/case-content-pipeline을 지식 문서와 분리하고 INDEX에는 폴더 수준만 등록한다.

**판정:** 완전 적용

**조치:** 유지. 산출물 전체를 Memory 지식으로 승격하지 않는다.

## 3.7 실제 적용 사례

**현재 구현**

- case-drone-notice
- k-notice-writing
- notice-log
- outputs/case-drone-notice
- case-content-pipeline
- contentflow-log

개념, 판단, 실행 기록, 산출물이 이미 분리되어 있다.

**판정:** 파일럿 적용

**보강:** 드론 안내문 사례를 AKM 검증 계약의 첫 표준 파일럿으로 사용한다.

## 3.8 보안과 민감정보 경계

**현재 구현**

민감정보는 C:\YouDefine-Secrets\.env에 두고 클라우드 문서에는 저장하지 않는다. 과거 .env 실값 마스킹과 키 회전 체크리스트도 기록되어 있다.

**판정:** 적용

**조치:** Source metadata에 sensitivity와 allowed_usage를 추가한다.

---

## 4. 부분 적용되어 보강이 필요한 부분

## 4.1 Source와 Knowledge 분리

현재 knowledge 문서는 존재하지만 공식 원본, 개인 해석, 합성 판단을 모든 문서가 동일한 방식으로 구분한다고 보기 어렵다.

**판정:** 부분 적용

**보강 필드**

| 필드 | 목적 |
|---|---|
| source_refs | 직접 근거 |
| source_type | official/user/project/research |
| authority | 권위 수준 |
| scope | 적용 범위 |
| effective_date | 시행일 |
| freshness | current/stale/unknown |
| supersedes | 대체한 문서 |

## 4.2 Context 분리

현재 학교별 정보와 프로젝트별 조건은 case, wiki, output 경로로 분리되어 있으나 공통 Knowledge와 Context를 기계적으로 구분하는 표준 필드가 부족하다.

**판정:** 부분 적용

**보강:** 새 context 폴더를 만들기보다 frontmatter에 semantic_role: context와 scope를 추가한다.

## 4.3 Procedure 관리

rules, contentflow-command, apps, harness 문서에 절차가 존재하지만 재사용 가능한 Procedure와 단발 작업 지시의 구분이 통일되어 있지 않다.

**판정:** 부분 적용

**보강:** procedure_id, trigger, inputs, steps, stop_conditions, evidence_required를 표준화한다.

## 4.4 Evaluation과 실패 학습

ledger는 실행 사실을 잘 기록하지만 모든 실패가 동일한 형식으로 failure signature, 원인, 수정 대상, 재검증 결과를 남기지는 않는다.

**판정:** 부분 적용

**보강:** action-ledger 항목에 evaluation과 learn_back_candidate를 선택 필드로 추가한다.

## 4.5 3회 반복 승격

3회 반복 규칙은 단순하고 실용적이다. 그러나 동일한 오류가 세 번 반복되었다는 사실만으로 규칙이 참이라고 보장하지는 않는다.

**판정:** 유효하나 변환 필요

**변환:** 3회 반복을 자동 승격 조건이 아니라 promotion review 시작 조건으로 사용한다.

---

## 5. 현재 적용되지 않은 부분

## 5.1 Evidence Ledger

주장별로 어느 Source의 어느 구간이 지지·반박하는지 기록하는 공통 표준이 확인되지 않는다.

**필요성:** 높음  
**적용 대상:** Tier 2 이상의 보고서, 안내문, 안전 문서, 공식 제출물

**최소 필드**

| claim_id | claim | source_ref | locator | relation | verdict |
|---|---|---|---|---|---|

## 5.2 Baseline Freeze

초안 수정 전 원본 버전·hash·Canonical Writer를 동결하는 공통 계약이 없다.

**필요성:** 높음

**적용:** 파일 복제를 강제하지 않고 artifact_id, version, hash, writer를 기록한다.

## 5.3 Correction Gate

검수 결과가 어떤 조건에서 정본을 바꿀 권한을 얻는지 공통 규칙이 없다.

**필요성:** 매우 높음

**수정 허용 조건**

- 공식 Source와 직접 충돌
- 필수 요구 누락
- 안전·권한 위반
- 결정적 테스트 실패

단순 취향·표현 제안은 Editorial Suggestion으로 분리한다.

## 5.4 No-degradation Readback

수정 후 기존의 맞는 정보·필수 조건·형식·안전 경계가 사라지지 않았는지 확인하는 1회 회귀 검사가 없다.

**필요성:** 높음

## 5.5 Risk Tier와 Correction Cap

작업 위험에 따라 검증 강도와 수정 횟수를 제한하는 공통 정책이 없다.

**권장 기준**

| Tier | 예 | Correction Cap |
|---|---|---:|
| 0 | 비저장 아이디어 | 0 |
| 1 | 내부 노트·SNS 초안 | 1 |
| 2 | 안내문·강의안·보고서 | 1 |
| 3 | 안전·계약·공식 제출 | 최대 2 + 사람 승인 |

## 5.6 구조화된 HOLD

보류 이유, 다음 확인, 책임자, 재개 조건을 함께 남기는 계약이 없다.

**필수 필드**

- missing_evidence
- next_single_check
- owner_or_authority
- resume_condition

## 5.7 Knowledge Delta

ledger와 knowledge는 존재하지만 작업 종료 시 새로 알게 된 점, 프로젝트 한정 조건, 재사용 후보, 미해결 사항을 표준 형식으로 추출하지 않는다.

**필요성:** 높음

---

## 6. 필요 없는 부분

## 6.1 새로운 AKM-You 또는 전역 Memory 폴더

이미 유일한 전역층이 존재하며 과거 이중화 사고도 기록되어 있다.

**판정:** 절대 불필요

## 6.2 knowledge와 AKM-You/knowledge 통합

전자는 프로젝트·도메인 지식, 후자는 전역 재사용 지식이다.

**판정:** 불필요하며 위험

## 6.3 전체 Vault·Drive 자료 이전

현재 포인터 관리와 SSOT 경계가 잘 작동한다.

**판정:** 불필요

## 6.4 새 Source·Context·Procedure 폴더 전면 추가

현재 구조 위에 6개 AKM 폴더를 그대로 추가하면 knowledge, rules, ledger, outputs와 중복된다.

**판정:** 불필요

**대안:** semantic_role 메타데이터를 사용한다.

## 6.5 모든 작업의 Evidence Ledger

저위험 아이디어나 단순 문장 수정까지 적용하면 운영비가 지나치게 커진다.

**판정:** 불필요

## 6.6 별도 테스트쌤 즉시 신설

현재 체크쌤, 랩쌤, 자동화쌤의 책임으로 처리할 수 있다.

**판정:** 현 단계 불필요

## 6.7 매 작업 3개 노트·3행 Manifest 강제

신규 온보딩 실습에는 좋지만 운영 전반에 영구 적용할 필요는 없다.

**판정:** 선택 템플릿으로만 유지

---

## 7. 변환하여 적용해야 할 부분

## 7.1 AKM 6레이어를 현행 폴더에 매핑

| AKM 의미 | YouDefine 적용 위치 | 적용 방식 |
|---|---|---|
| Source | 원본 위치 + Pointer | source_refs metadata |
| Knowledge | knowledge 또는 AKM-You/knowledge | 범위에 따라 기존 경계 유지 |
| Context | case/wiki/knowledge | semantic_role=context |
| Procedure | rules, knowledge, apps | procedure metadata |
| Evaluation | ledger | evaluation record |
| Output | outputs | 현행 유지 |

## 7.2 Learn Back을 복식 원장으로 변환

별도 Learn Back 시스템을 만들지 않는다.

실행 흐름은 다음과 같다.

Action Ledger → Evaluation → Knowledge Delta → k-문서 candidate → 검토 → confirmed

## 7.3 Risk Tier를 작업 메타데이터로 적용

Risk Tier는 모델 등급이나 새 폴더가 아니다. workboard 또는 workflow의 risk_profile 필드로 적용한다.

## 7.4 Baseline을 기존 버전 체계로 적용

별도 baseline 파일을 매번 복제하지 않는다. 문서의 version과 content hash, Canonical Writer를 ledger에 기록한다.

## 7.5 Agent Operating Card를 기존 규격에 흡수

별도 카드를 Agent마다 중복 생성하지 않고 Agent 정의와 업무 Workflow에 다음을 추가한다.

- required_sources
- context_scope
- evidence_required
- stop_conditions
- learn_back_target

## 7.6 confirmed 상태를 안전하게 세분화

권장 상태:

draft → candidate → reviewed → confirmed → deprecated → archived

현재 confirmed는 유지하되 신규 지식은 candidate 단계를 거치게 한다.

## 7.7 3회 반복 규칙 변환

현재: 세 번 반복되면 자동 승격  
변환 후: 세 번 반복되면 promotion review를 자동 개시

승격은 Evidence, 적용 범위, 반례, 다른 프로젝트 재사용 여부를 확인한 후 결정한다.

---

## 8. 상세 분류 매트릭스

| 항목 | 실제 현행 | 판정 | 결정 | 우선순위 |
|---|---|---|---|:---:|
| 루트 INDEX/MOC | 운영 중 | 적용 | 유지 | P0 |
| confirmed/draft | 운영 중 | 적용 | candidate 추가 | P1 |
| knowledge | 운영 중 | 적용 | metadata 보강 | P0 |
| ledger | 운영 중 | 적용 | Delta/Evaluation 추가 | P0 |
| AKM-You 전역층 | 운영 중 | 적용 | 유일 전역층 유지 | P0 |
| 포인터 관리 | 검증기·예약점검 | 적용 | 유지 | P0 |
| Output 분리 | 운영 중 | 적용 | 유지 | P0 |
| 프로젝트/전역 경계 | 명시 | 적용 | 유지 | P0 |
| 3회 반복 승격 | 운영 원칙 | 변환 | Review 개시 조건 | P1 |
| Source authority | 통일 규격 없음 | 미적용 | metadata 추가 | P0 |
| Context scope | 부분 존재 | 변환 | semantic_role/scope | P0 |
| Evidence Ledger | 없음 | 미적용 | Tier 2+ | P1 |
| Baseline Freeze | 없음 | 미적용 | version/hash | P0 |
| Correction Gate | 없음 | 미적용 | QA 규칙 | P0 |
| No-degradation | 없음 | 미적용 | Tier 2+ 1회 | P1 |
| Risk Tier | 없음 | 미적용 | work metadata | P0 |
| Correction Cap | 없음 | 미적용 | Tier별 제한 | P0 |
| HOLD 4필드 | 없음 | 미적용 | ledger/workboard | P0 |
| Knowledge Delta | 비표준 | 미적용 | ledger→knowledge | P1 |
| 새 AKM 저장소 | 중복 | 불필요 | 금지 | P0 |
| 전체 자료 이전 | 불필요 | 불필요 | 금지 | P0 |
| 6개 폴더 신설 | 기존과 중복 | 불필요 | metadata 매핑 | P0 |
| 별도 테스트쌤 | 역할 중복 | 불필요 | 기존 Agent 배분 | P2 |

---

## 9. 권장 최종 구조

현재 루트 구조는 유지한다.

YouDefine-AI-OS

- INDEX.md: 전체 지도와 상태
- rules: 정책과 검증 규칙
- concepts: 개념과 사례
- knowledge: 프로젝트·도메인 판단
- ledger: 실행·평가·Delta
- outputs: 산출물
- apps: 실행 코드
- designs: 설계
- Architecture-Constitution: 공식 규격
- AKM-You: 유일한 전역 지식
- workboard: 현재 작업

새 폴더를 대량 추가하는 대신 다음 최소 파일만 권장한다.

| 권장 파일 | 위치 | 목적 |
|---|---|---|
| akm-metadata-standard.md | rules | 공통 frontmatter |
| verification-policy.md | rules | Tier·Gate·Cap·HOLD |
| evidence-ledger-template.md | ledger | Tier 2+ 검증 |
| knowledge-delta-template.md | ledger | 작업 후 변화 추출 |
| source-registry.md | knowledge | 원본 포인터·권위·범위 |

---

## 10. 실제 적용 로드맵

## Phase 1 — 표준 확정

- 루트 INDEX를 유일한 프로젝트 MOC로 유지한다.
- AKM-You를 유일한 전역 지식층으로 재확인한다.
- 신규 AKM 문서의 위치를 rules와 ledger로 한정한다.
- frontmatter 표준을 확정한다.

**완료 증거:** rules/akm-metadata-standard.md 등록.

## Phase 2 — 드론 안내문 파일럿

기존 case-drone-notice, k-notice-writing, notice-log, outputs/case-drone-notice를 활용한다.

- Source authority와 scope 추가
- Baseline version/hash 기록
- Tier 2 판정
- 핵심 주장 Evidence Ledger 작성
- Correction Gate 적용
- 1회 readback
- Knowledge Delta 생성

**완료 증거:** 다른 학교의 반 편성·시간·장소가 복사되는 오류를 자동 또는 체크리스트로 차단.

## Phase 3 — 승격 루프

- Delta를 k-notice-writing candidate로 반영
- 세 번 반복 시 review 개시
- 반례와 적용 범위 확인
- reviewed 또는 confirmed 결정

**완료 증거:** 단일 사례가 자동 전역 규칙이 되지 않음.

## Phase 4 — 확장

- ContentFlow
- 강의안
- 출판 원고
- 공식 보고서
- 드론 안전 문서

업무 위험에 따라 검증 깊이를 다르게 적용한다.

---

## 11. 비용 최소·품질 최대 최종안

### 지금 바로 적용할 7개

1. Source authority/scope/freshness
2. semantic_role
3. Baseline version/hash
4. Risk Tier
5. Correction Gate
6. Correction Cap
7. HOLD 4필드

### 파일럿 후 적용할 4개

1. Evidence Ledger
2. Knowledge Delta
3. candidate/reviewed 상태
4. No-degradation readback

### 만들지 않을 것

1. 새 AKM-You
2. 별도 AKM OS
3. 전체 자료 복사
4. Source/Context/Procedure 중복 폴더
5. 모든 작업의 풀 검증
6. 자동 전역 학습

---

## 12. 최종 결론

G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS를 기준으로 다시 조사한 결과, AKM의 핵심은 이미 상당 부분 구현되어 있다. 특히 복식 원장, 지식 범위 분리, 포인터 관리, 상태·승격, Output 분리, 실제 사례는 강한 기반이다.

현재 부족한 것은 지식 저장소가 아니라 검증과 승격을 안전하게 만드는 계약이다.

따라서 최종 적용 원칙은 다음과 같다.

> 기존 폴더를 유지하고, Source·Evidence·Correction·HOLD·Delta 규칙을 추가하여 YouDefine의 복식 지식 시스템을 증거 기반 Loop Engineering으로 완성한다.

이 방식이 중복을 만들지 않으면서 현재 시스템을 가장 적은 비용으로 가장 높은 수준까지 끌어올리는 최종안이다.

---

## 부록 A. 권장 공통 상태

| 구분 | 상태 |
|---|---|
| 문서 | draft / candidate / reviewed / confirmed / deprecated / archived |
| 작업 | new / running / waiting / completed / failed |
| 품질 | pass / pass_with_note / hold / fail |
| Source | current / stale / unknown |

## 부록 B. 근거로 확인한 대표 항목

- YouDefine-AI-OS/INDEX.md
- Architecture-Constitution/README.md
- concepts/double-entry-knowledge.md
- concepts/case-drone-notice.md
- knowledge/_template.md
- knowledge/k-doc-system.md
- ledger/action-ledger.md
- AKM-You/INDEX.md
- AKM-You/MEMORY.md
- outputs/case-drone-notice/
- outputs/case-content-pipeline/

