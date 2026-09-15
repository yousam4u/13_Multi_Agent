# YouDefine
## AI Operating System Architecture Constitution
### AKM 3주차 적용·전환 보고서

**Version 1.0**  
**작성 기준일:** 2026-08-12  
**발행:** You쌤융합교육원  
**적용 대상:** YouDefine / Hermes AI Operating System

---

## 0. 문서 목적

이 문서는 AKM(Agent Knowledge Management) 1~3주차 보고서의 핵심 원칙을 현재의 YouDefine/Hermes OS에 적용했을 때 시스템이 어떻게 변화하는지 정의한다.

적용의 목적은 기존 에이전트 조직을 교체하는 것이 아니다. 현재의 본부·에이전트·Model Router·Workflow Engine·Memory Layer 구조를 유지하면서 다음 능력을 추가하는 것이다.

1. 원본, 판단, 프로젝트 조건, 실행 절차, 검증 기록을 구분한다.
2. 첫 작업의 판단을 다음 작업이 재사용하고 개선한다.
3. 근거가 있을 때만 정본을 수정한다.
4. 실패를 일회성 재작업으로 끝내지 않고 시스템 개선으로 환류한다.
5. 반복할수록 설명 비용은 줄고 판단 정확도는 높아지는 구조를 만든다.

> **핵심 전환:** 역할 중심 멀티에이전트 조직에서 지식·근거·검증이 순환하는 Loop Engineering 기반 AI 운영체제로 발전한다.

---

## 1. 적용 전후 요약

| 영역 | 현재 YouDefine/Hermes OS | AKM 3주차 적용 후 |
|---|---|---|
| 조직 | 본부와 에이전트 역할 중심 | 역할과 지식 책임을 함께 정의 |
| 업무 시작 | 사용자가 배경과 기준을 반복 설명 | 관련 Source·Knowledge·Context를 먼저 로드 |
| 자료 관리 | Notion·폴더·GitHub 등에 분산 | 기존 위치를 유지하고 포인터·Manifest로 연결 |
| 지식 구조 | 문서와 결과물 중심 | Source·Knowledge·Context·Procedure·Evaluation·Output 분리 |
| 재사용 | 과거 결과물을 사람이 찾아 참고 | 검증된 Knowledge를 다음 작업이 우선 사용 |
| 실패 처리 | 오류 발견 후 재지시 | Evaluation → Learn Back → Procedure/Knowledge 개선 |
| 품질관리 | 체크쌤이 결과를 종합 검수 | 위험 Tier와 Evidence에 따른 유한 검증 |
| 모델 운영 | 난이도·비용 기준 모델 선택 | 난이도·비용·위험·근거 수준까지 함께 판단 |
| 시스템 성장 | 문서와 에이전트 수가 증가 | 판단 기준과 운영 절차가 누적 개선 |

---

## 2. 현재 시스템의 강점과 보완 지점

### 2.1 현재 강점

YouDefine/Hermes OS에는 이미 AKM 적용에 필요한 기반이 존재한다.

- Hermes: 전체 운영을 조정하는 AI OS
- Model Router: 난이도와 비용에 맞는 모델 선택 및 승격
- Workflow Engine: 에이전트 호출과 작업 흐름 실행
- Memory/RAG: 지식 검색과 산출물 저장
- Domain Agent: 사업·콘텐츠·개발·운영 등 업무 범위 관리
- Specialist Agent: 문서·이미지·코드 등 실제 산출물 제작
- 체크쌤·테스트쌤: 품질 검수와 테스트
- Notion·GitHub·Slack·Codex·Claude Code·Gemini CLI·n8n·MCP 연동 구조

### 2.2 보완이 필요한 지점

현재 구조에서 자료의 책임이 명확히 분리되지 않으면 다음 문제가 발생할 수 있다.

- 공식 원본과 개인 해석이 섞인다.
- 프로젝트별 예외가 전사 공통 규칙처럼 재사용된다.
- 오래된 초안이 현재 기준으로 선택된다.
- 최종 결과는 저장되지만 수정 이유와 재사용 판단은 남지 않는다.
- 체크 과정에서 맞는 내용까지 반복 수정된다.
- 한 번의 실패가 충분한 검증 없이 전역 규칙으로 등록된다.

AKM 적용은 이 문제를 해결하기 위한 지식 책임 구조와 검증 루프를 추가하는 작업이다.

---

## 3. 1주차 적용 — 지식의 책임 분리

### 3.1 핵심 질문

> 이 자료는 무엇이며, 누가 어떤 목적으로 사용해야 하는가?

1주차에서는 기존 자료를 한곳으로 모두 옮기지 않는다. 원본 위치를 보존하면서 자료의 역할과 연결 관계부터 정의한다.

### 3.2 지식 레이어

| 레이어 | 정의 | YouDefine 예시 | 주 담당 |
|---|---|---|---|
| Source | 공식 문서·원본·링크·사용자 제공 자료 | 학교 공문, 공식 도움말, 계약서 원본 | 데이터쌤 |
| Knowledge | Source를 근거로 합성한 재사용 판단 | 안내문 작성 기준, 브랜드 문체 기준 | 메모리쌤 |
| Context | 사용자·학교·프로젝트별 조건 | 가야초 A·B반, YouDefine 브랜드 규칙 | 총괄쌤 |
| Procedure | 반복 실행 순서와 Stop Rule | 안내문 작성·검수 절차 | 자동화쌤 |
| Evaluation | 품질 기준·검증·오류 판정 | 시간표 일치 여부, PASS/HOLD/FAIL | 체크쌤 |
| Output | 실제 최종 산출물 | 안내문, 보고서, 이미지, 코드 | Specialist Agent |

### 3.3 적용 예시 — 가야초 드론 수업 안내문

| 구분 | 저장 내용 |
|---|---|
| Source | 학교에서 전달한 방학 일정과 장소 |
| Knowledge | 학부모용 드론 수업 안내문 공통 작성 기준 |
| Context | 가야초, A·B반, 방과후교실 2 |
| Procedure | 일정 확인 → 문안 작성 → 안전 문구 삽입 → 검수 |
| Evaluation | 학교명·시간·장소·반 편성·오탈자 확인 |
| Output | 최종 학부모 안내문 |

### 3.4 에이전트 정의에 추가할 필수 항목

```markdown
## KNOWLEDGE RESPONSIBILITY
- 읽어야 할 Source:
- 사용할 Knowledge:
- 적용할 Context:
- 실행할 Procedure:
- 완료 Evidence:
- Stop/HOLD 조건:
- Learn Back 대상:
```

### 3.5 1주차 완료 기준

- 기존 시스템의 자료 위치를 변경하지 않고 매핑한다.
- privacy-safe 자료 3개만 먼저 선택한다.
- Source·해석·프로젝트 적용 자료를 구분한다.
- Migration Manifest 3행을 작성한다.
- 답변 참고용 Knowledge 노트 1개를 만든다.
- 에이전트 운영 카드 1개를 만든다.
- Source direct-read 검증을 1회 수행한다.

### 3.6 1주차 변화

> 에이전트가 ‘무엇을 하는가’뿐 아니라 무엇을 근거로 판단하고, 어디까지 적용하며, 언제 멈춰야 하는지를 알게 된다.

---

## 4. 2주차 적용 — 지식 복리와 버전 갱신

### 4.1 핵심 질문

> 첫 작업에서 얻은 판단이 두 번째 작업을 더 빠르고 정확하게 만드는가?

파일을 저장하는 것만으로 시스템이 학습한 것은 아니다. 다음 작업이 이전 판단을 먼저 읽고, 새 결과와의 차이를 검증하여 Knowledge를 갱신해야 지식 복리가 발생한다.

### 4.2 운영 흐름

```text
첫 번째 작업
→ Knowledge v1 생성
→ 두 번째 작업에서 v1 선행 로드
→ 새 Source·Context와 비교
→ Delta 추출
→ 검증된 변화만 Knowledge v2로 갱신
```

### 4.3 학교 안내문 연속 제작 예시

#### 작업 1: 장복초

Knowledge v1에 다음 공통 판단을 저장한다.

- 학교명은 제목과 본문에서 일치해야 한다.
- 장소 변경 가능성이 있으면 명시한다.
- 수업 5분 전 도착 안내를 포함한다.
- 반별 시간은 표 또는 명확한 목록으로 표시한다.
- 학부모에게 낯선 전문용어는 풀어서 쓴다.

#### 작업 2: 가야초

문장쌤은 Knowledge v1을 먼저 읽되, 가야초의 Source와 Context를 별도로 확인한다.

- 공통 Knowledge: 시간표 표기 방식과 안전 안내 원칙
- 장복초 Context: A·B·C반
- 가야초 Context: A·B반
- 학교별 Source: 각 학교의 공식 일정

#### Knowledge v2 후보

- 반 편성은 이전 학교 안내문을 복사하지 않고 현재 Source에서 다시 확인한다.
- 학교별 고유 정보는 공통 Knowledge가 아니라 Context에 저장한다.
- 변경 가능 정보는 확정 여부와 확인 시점을 표시한다.

### 4.4 Memory Layer 권장 구조

```text
memory/
├── source/          # 공식 원본과 링크
├── knowledge/       # 재사용 가능한 검증된 판단
├── context/         # 학교·프로젝트·브랜드별 조건
├── procedures/      # 반복 실행 절차
├── evaluations/     # 검수·오류·실패 기록
└── outputs/         # 실제 산출물
```

### 4.5 모든 작업 종료 시 기록할 Knowledge Delta

```markdown
## KNOWLEDGE DELTA
- 새로 알게 된 것:
- 기존 기준과 달라진 것:
- 이번 프로젝트에만 적용되는 것:
- 다음 작업에서 재사용할 것:
- 아직 확인하지 못한 것:
```

### 4.6 Workflow Engine 변화

**현재 흐름**

```text
요청 → 총괄쌤 → 전문 에이전트 → 체크쌤 → 저장
```

**적용 후 흐름**

```text
요청
→ Source·Knowledge·Context 검색
→ 총괄쌤이 범위와 적용 기준 결정
→ 전문 에이전트 실행
→ 체크쌤 검증
→ Knowledge Delta 추출
→ 기존 Knowledge와 비교
→ 승인된 내용만 다음 버전으로 승격
```

### 4.7 2주차 완료 기준

- 반복 가능한 실제 업무 1종을 선정한다.
- 첫 번째 결과와 Knowledge v1을 만든다.
- 두 번째 작업이 v1을 먼저 읽도록 한다.
- Source·Context·결과 차이를 Delta로 기록한다.
- 공통 규칙과 프로젝트 한정 조건을 분리한다.
- 검증된 Delta만 Knowledge v2 후보로 남긴다.

### 4.8 2주차 변화

> 결과물 보관 시스템이 작업할수록 판단이 축적되는 지식 복리 시스템으로 바뀐다.

---

## 5. 3주차 적용 — 증거 기반 자가검증 루프

### 5.1 핵심 질문

> 이 수정은 실제 근거가 있는가, 아니면 AI의 취향과 추측인가?

체크쌤은 결과를 무조건 다시 쓰는 편집자가 아니라, 증거가 있을 때만 정본 변경을 허용하는 검증자가 된다.

### 5.2 보수적 검증 순서

1. Baseline 동결
2. 고영향 주장 선택
3. 독립 검증 질문 작성
4. 초안이 아닌 Source로 답변
5. Evidence 우선순위 적용
6. Correction Gate 판정
7. 최소 수정
8. No-degradation readback
9. PASS·PASS_WITH_NOTE·HOLD·FAIL 판정
10. 조건부 Learn Back

### 5.3 Baseline 동결 예시

```yaml
baseline_id: DRONE-NOTICE-2026-001
writer: 문장쌤
status: frozen
```

검수 에이전트는 Baseline을 바로 덮어쓰지 않는다. 변경 전·후 비교가 가능하도록 원문과 식별자를 보존한다.

### 5.4 독립 검증 질문 예시

- 학교명은 무엇인가?
- 수업 날짜와 요일은 언제인가?
- 장소는 어디인가?
- A반 시작 시각은 언제인가?
- C반이 실제로 존재하는가?

각 질문은 초안이 아니라 공식 Source에서 답을 찾는다.

### 5.5 Correction Gate

다음 조건일 때만 정본을 수정한다.

- 공식 Source와 초안이 직접 충돌한다.
- 필수 요구사항이 누락되었다.
- 안전·법률·권한 기준을 위반했다.
- 결정적 형식 검사나 테스트가 실패했다.

다음 이유만으로는 수정하지 않는다.

- 더 자연스러워 보인다.
- 다른 모델이 다른 표현을 제안했다.
- 검수자의 취향과 다르다.
- 근거 없이 개선 가능성이 있다고 판단했다.

### 5.6 위험 Tier 정책

| 등급 | YouDefine 적용 업무 | 기본 검증 | 수정 상한 |
|---|---|---|---|
| Tier 0 Quick | 저장하지 않는 간단한 질문·아이디어 | 필요한 사실 확인만 | 0회 |
| Tier 1 Durable Note | 내부 노트·SNS 초안·일반 요약 | Source·형식 확인 | 최대 1회 |
| Tier 2 Deep Report | 강의안·보고서·학부모 안내문·홍보물 | 주요 주장 3~5개, 직접 근거, readback | 최대 1회 |
| Tier 3 High-stakes | 드론 안전·계약·법률·공식 제출 | Claim ledger·공식 Source·사람 책임 경계 | 최대 2회 |
| 반복 실패 | 동일 Failure Signature 재발 | Baseline 동결 후 절차 검토 | 최대 2회 후 중단 |

높은 Tier는 모델 호출을 무조건 늘리는 등급이 아니다. 더 직접적이고 권위 있는 Evidence와 더 명확한 승인 경계를 요구하는 정책이다.

### 5.7 Stop Rule

다음 조건 중 하나에 해당하면 검증 루프를 중단한다.

- Correction cap에 도달했다.
- 필요한 결정적 근거가 없다.
- 수정본이 Baseline의 맞는 내용을 악화시켰다.
- 검증자 간 불일치를 해소할 더 강한 Evidence가 없다.
- 한 번의 readback 후 새로운 중대 모순이 생겼다.
- 검증 비용이 업무 위험과 재사용 가치보다 과도하다.

### 5.8 HOLD 필수 필드

```markdown
## HOLD
- 부족한 증거:
- 다음 확인 한 가지:
- 확인·승인 책임자:
- 재개 조건:
```

HOLD는 막연한 보류함이 아니다. 무엇이 없고, 누가 무엇을 확인해야 하며, 어떤 Evidence가 생기면 재개하는지를 명시하는 통제 상태다.

### 5.9 Learn Back 승격 정책

한 번의 실패를 즉시 전역 규칙으로 만들지 않는다. 먼저 조건부 후보로 저장한다.

```yaml
rule: 학교 안내문 작성 전 반 편성을 현재 Source에서 재확인한다.
status: candidate
appliesWhen: 학교별 수업 안내문 제작
doesNotApplyWhen: 학교와 무관한 일반 홍보물
evidence: 다른 학교의 반 편성이 잘못 복사된 사례
falsifier: 공식 통합 시간표가 자동 연동되고 검증된 경우
promotionBoundary: 반복·반증·다른 업무 전이 확인 후 canonical 승격
```

### 5.10 3주차 완료 기준

- 반복 업무 하나에 Baseline 동결을 적용한다.
- 고영향 검증 질문 3~5개를 만든다.
- Source-only Evidence ledger를 작성한다.
- Correction Gate에 통과한 부분만 최소 수정한다.
- No-degradation readback을 1회 수행한다.
- PASS·PASS_WITH_NOTE·HOLD·FAIL 중 하나로 종료한다.
- Learn Back은 candidate 상태로만 저장한다.

### 5.11 3주차 변화

> 체크쌤이 종합 편집자에서 근거가 있어야만 정본 변경을 승인하는 품질 게이트로 바뀐다.

---

## 6. 주차별 변화 비교표

| 구분 | 현재 시스템 | 1주차 | 2주차 | 3주차 |
|---|---|---|---|---|
| 핵심 질문 | 누가 일하는가? | 어떤 지식을 쓰는가? | 무엇을 다음 작업에 남기는가? | 어떤 근거로 수정하는가? |
| 중심 구조 | 역할·본부·모델 | 지식 레이어 | Knowledge 버전·Delta | Evidence·Tier·Gate |
| Memory | 결과 저장 | 책임별 분리 | 작업 간 지식 계승 | 검증된 지식만 승격 |
| 총괄쌤 | 업무 배분 | Context·범위 결정 | 기존 Knowledge 선택 | 위험 Tier 결정 |
| 체크쌤 | 최종 검수 | Evaluation 담당 | 실패 패턴 기록 | 변경 승인과 중단 판정 |
| Hermes | 워크플로 실행 | 지식 라우팅 | 지식 갱신 루프 | 검증·승격·중단 통제 |
| You쌤 | 지시·설명·최종 확인 | 정본과 권한 지정 | 중요한 Delta 승인 | Tier 3·HOLD 최종 결정 |
| 최종 효과 | 에이전트 협업 | 혼선 감소 | 반복 효율 증가 | 오류와 과잉 수정 감소 |

---

## 7. 에이전트별 책임 변경

| 구성원 | 현재 책임 | AKM 적용 후 추가 책임 |
|---|---|---|
| You쌤 | 최종 의사결정 | Canonical 승인, Tier 3 책임, 예외 승인 |
| Hermes OS | 전체 흐름 조정 | 지식 레이어·검증 단계·승격 흐름 통제 |
| Model Router | 난이도·비용 기반 모델 선택 | 위험 Tier와 필요한 Evidence 수준 반영 |
| 총괄쌤 | 업무 배분·일정 조정 | Context·Scope·Tier·완료 Evidence 정의 |
| 데이터쌤 | 자료 수집·정리 | Source 위치·권위·최신성·민감도 관리 |
| 메모리쌤 | Memory 관리 | Knowledge 버전·Delta·후보 규칙 관리 |
| 자동화쌤 | 반복 업무 자동화 | Procedure·Stop Rule·재개 조건 구현 |
| Specialist Agent | 산출물 제작 | Source/Knowledge/Context 범위 내 제작 |
| 체크쌤 | 품질 검수 | Evidence ledger·Correction Gate·Verdict |
| 테스트쌤 | 오류·동작 점검 | 결정적 검사·Baseline 비교·회귀 확인 |

### 7.1 정본 작성 원칙

- 한 작업에는 한 명의 Canonical Writer만 둔다.
- Reviewer·Judge·Sampler는 의견과 Evidence를 제공할 수 있다.
- 검수 에이전트가 정본을 무단으로 직접 덮어쓰지 않는다.
- Canonical Writer가 Gate를 통과한 최소 변경만 반영한다.

---

## 8. 최종 통합 워크플로

```text
1. You쌤 요청 접수
2. Hermes가 Source·Knowledge·Context 탐색
3. 총괄쌤이 Scope·Risk Tier·완료 Evidence 결정
4. Model Router가 적절한 모델 선택
5. Specialist Agent가 Baseline 초안 제작
6. Baseline 식별·동결
7. 체크쌤과 테스트쌤이 Evidence 기반 검증
8. Correction Gate 통과 부분만 Canonical Writer가 최소 수정
9. No-degradation readback
10. PASS / PASS_WITH_NOTE / HOLD / FAIL 판정
11. Output 저장
12. Knowledge Delta 추출
13. Candidate Rule 저장
14. 반복·반증·전이 확인 후 Canonical Knowledge 승격
```

---

## 9. 3주 도입 로드맵

### Week 1 — MAP & SEPARATE

**목표:** 기존 시스템을 보존하면서 지식의 책임을 구분한다.

- 시범 업무 1종 선정
- 자료 3개만 Source·해석·Context로 매핑
- Manifest 작성
- Knowledge 노트 1개 제작
- Agent Operating Card 1개 제작
- direct-read Verify 1회

**권장 시범 업무:** 학교 드론 수업 안내문 제작

### Week 2 — REUSE & UPDATE

**목표:** 첫 작업의 판단을 두 번째 작업이 먼저 사용하게 한다.

- 서로 유사한 작업 2개 연속 실행
- Knowledge v1 생성
- 두 번째 작업에서 v1 선행 로드
- Knowledge Delta 작성
- 공통 Knowledge와 Context 분리
- v2 후보 작성

### Week 3 — VERIFY & LEARN BACK

**목표:** 근거 있는 수정만 허용하고 실패를 조건부 학습 후보로 남긴다.

- Baseline 동결
- Risk Tier 결정
- 검증 질문 3~5개
- Evidence ledger 작성
- Correction Gate 적용
- Readback과 Verdict 기록
- Candidate Rule 1개 생성

---

## 10. 도입 시 금지사항

- 첫 주에 전체 Vault·Notion·GitHub 자료를 이전하지 않는다.
- Source와 Knowledge를 같은 문서로 무조건 합치지 않는다.
- 특정 프로젝트의 Context를 전사 공통 규칙으로 승격하지 않는다.
- 검색 결과, 모델 답변, lint 통과를 사실 검증으로 오해하지 않는다.
- 검수자의 취향만으로 정본을 수정하지 않는다.
- 한 번의 실패를 즉시 Canonical Rule로 등록하지 않는다.
- Correction cap 이후 무한 반복하지 않는다.
- 근거가 없는 상태에서 PASS를 주장하지 않는다.

---

## 11. 운영 KPI

| 지표 | 측정 방법 | 기대 방향 |
|---|---|---|
| 반복 설명 횟수 | 같은 배경정보를 다시 입력한 횟수 | 감소 |
| Source 추적률 | 주요 주장 중 직접 Source가 연결된 비율 | 증가 |
| Knowledge 재사용률 | 이전 Knowledge를 선행 로드한 반복 업무 비율 | 증가 |
| Context 혼입 오류 | 프로젝트 조건이 공통 규칙으로 잘못 사용된 횟수 | 감소 |
| Correction 횟수 | 한 작업당 검수 수정 cycle | Tier 상한 이내 |
| HOLD 완전성 | 4개 필수 필드를 갖춘 HOLD 비율 | 100% |
| 재발 오류율 | 동일 Failure Signature 반복 비율 | 감소 |
| Learn Back 승격 정확도 | 검증 후 Canonical로 승격된 후보 비율 | 신중한 증가 |

---

## 12. 최종 운영 원칙

YouDefine/Hermes OS의 AKM 운영 공식은 다음과 같다.

> **Source를 근거로, Context에 맞게, Procedure로 실행하고, Evaluation으로 검증한 뒤, 검증된 Delta만 Knowledge로 되돌린다.**

이를 구성요소별로 해석하면 다음과 같다.

- Hermes는 CEO가 아니라 운영체제다.
- Agent는 모델이 아니라 책임을 가진 역할이다.
- Model Router는 난이도·비용·위험에 맞는 모델을 선택한다.
- Domain Agent는 범위와 조건을 관리한다.
- Specialist Agent는 실제 산출물을 제작한다.
- 체크쌤은 취향이 아니라 Evidence로 판단한다.
- Memory Layer는 파일 보관함이 아니라 지식의 상태와 버전을 관리한다.
- 실패는 재작업으로 끝나지 않고 Learn Back 후보가 된다.
- You쌤은 모든 결과를 직접 다시 만드는 사람이 아니라 정본·예외·고위험 결정을 승인하는 시스템 오너가 된다.

---

## 13. 최종 결론

AKM 1~3주차 원칙은 현재 YouDefine/Hermes OS를 대체하지 않는다. 이미 설계된 조직·Router·Workflow·Memory 구조에 지식 책임, 버전 갱신, 증거 기반 검증을 결합한다.

적용 단계는 명확하다.

1. **1주차:** 지식이 섞이지 않게 한다.
2. **2주차:** 좋은 판단이 다음 작업으로 이어지게 한다.
3. **3주차:** 근거 없는 수정과 잘못된 학습을 막는다.

세 단계가 완성되면 YouDefine은 단순한 멀티에이전트 팀을 넘어, 작업할수록 기억이 정확해지고 판단과 절차가 정교해지는 **Loop Engineering 기반 AI Operating System**으로 발전한다.

---

## 참고 보고서

- AKM 1주차 수강생 워크벤치: https://dexa.art/akm1w/
- AKM 2주차 — 첫 작업의 판단을 두 번째 작업이 다시 쓰게 만들기: https://dexa.art/akm2w/
- AKM 3주차 — 그럴듯한 AI 초안을 다시 써도 되는 지식으로 바꾸는 자가검증 루프: https://dexa.art/akm3w/

