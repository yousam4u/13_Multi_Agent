# 지식관리 시스템이 온톨로지가 되기까지: AKM 1~4주 상세 분석과 실행 가이드

조사 기준일: 2026-08-23

## 1. 한 줄 요약

AKM 1~4주는 기존 지식관리 시스템을 곧바로 RDF/OWL로 변환하는 과정이 아니라, **원본과 판단의 책임을 분리하고 → 판단을 다음 작업에서 재사용하고 → 독립 근거로 검증하고 → 반복되는 용어·관계·규칙을 형식화하는 과정**이며, 이 마지막 단계에서 비로소 온톨로지로 확장할 준비가 된다.[1][2][3][4]

## 2. 비교표

| 구분 | 1주차 | 2주차 | 3주차 | 4주차 |
|---|---|---|---|---|
| 핵심 질문 | 무엇을 원본으로 보존하고 무엇을 재사용 지식으로 합성할까?[1] | 첫 판단이 다음 작업의 출발점으로 실제 재사용되는가?[2] | 그럴듯한 결과를 어떤 독립 근거로 다시 써도 되는 지식으로 승인할까?[3] | 어떤 대상·관계·규칙을 기계가 해석 가능한 의미 체계로 명시할까?[4] |
| 주된 변환 | 파일 모음 → 책임이 분리된 지식 운영 | 일회성 답변 → 버전과 delta가 있는 지식 | 자기확신 → 증거 게이트와 판정 | 링크 그래프 → 개념 모델·형식 의미·제약 |
| 핵심 산출물 | migration manifest, answer reference note, agent operating card[1] | output v1/v2, Knowledge v1/v2, delta[2] | baseline, verification questions, evidence, verdict, learn-back 기록[3] | 클래스·개체·관계·규칙, RDF/OWL 선택 표현, 검사 결과[4] |
| 품질 기준 | authority·scope·freshness·source-to-claim[1] | readback과 변경 추적[2] | 독립성·correction gate·no-degradation[3] | competency question, 일관된 식별자, 명시적 의미, 검증 가능한 제약[4][15] |
| 아직 온톨로지가 아닌 이유 | 메타데이터와 역할 분리만으로 형식 의미론은 생기지 않는다.[1][6] | 버전 재사용만으로 공유 개념·관계 공리가 생기지 않는다.[2][6] | 검증 절차만으로 도메인 모델이 만들어지지 않는다.[3][6] | 4주차에서 온톨로지의 최소 구성요소와 검증이 처음 결합된다.[4][5][6] |
| 실패 시 판정 | HOLD 또는 NOT TESTED[1] | authority·scope·freshness 충돌을 HOLD[2] | 근거 부족·충돌·퇴행을 HOLD[3] | 모델/데이터/제약 위반을 분리해 수정[4][8] |

## 3. 질문별 답변

### 3.1 1주차 상세 분석: 지식을 “내용”이 아니라 “책임”으로 나눈다

1주차의 출발점은 기존 Vault, Notion, 파일 서버를 없애는 것이 아니다. 원본에 가까운 Source, 재사용 판단인 Knowledge, 프로젝트 한정 조건인 Context, 반복 실행 절차인 Procedure, 결과 판정인 Evaluation을 구분해 에이전트가 무엇을 읽고 어디까지 믿을지 알게 하는 것이다.[1]

세 노트 마이크로 마이그레이션은 작은 실험이지만 온톨로지 전환에 필요한 세 가지 기초를 만든다.[1]

1. **정본성**: 원본을 복제·훼손하지 않고 포인터로 가리킨다.[1]
2. **적용 범위**: 공통 규칙과 특정 프로젝트 예외를 분리한다.[1]
3. **주장 계보**: 어떤 주장에 어떤 원문 구간이 근거인지 연결한다.[1]

이 단계에서 DCMI의 title, creator, date, source, type 같은 공통 메타데이터를 도입하면 파일마다 다른 frontmatter를 줄일 수 있다.[12] 다만 메타데이터 표준화는 온톨로지 완성이 아니라, 문서를 안정적으로 식별하고 교환하기 위한 준비 단계다.[6][12]

**1주차 통과 기준**

- 원본·해석·적용 기록이 분리되어 있다.[1]
- 각 지식 항목에 authority, scope, freshness, source locator가 있다.[1]
- 에이전트 운영 카드가 지식 본문을 복제하지 않고 정본을 가리킨다.[1]
- 확인할 수 없는 항목을 삭제하거나 단정하지 않고 HOLD로 남긴다.[1]

### 3.2 2주차 상세 분석: 링크가 아니라 “판단의 재사용”을 증명한다

2주차의 핵심은 Knowledge v1을 만든 사실이 아니라 두 번째 작업이 그것을 **먼저 읽고**, 새 Source와 Context 때문에 달라진 부분만 delta로 반영하는 것이다.[2] 이때 “지식 복리”는 문서 수가 늘어나는 현상이 아니라, 이전 판단의 근거와 경계가 다음 판단의 시작점으로 재사용되는 작동을 뜻한다.[2]

온톨로지 관점에서 이 단계는 다음 문제를 드러낸다.

- 같은 대상을 문서마다 다른 이름으로 부르면 버전 비교가 불안정하다.
- 관계 이름이 자유문이면 `적용된다`, `참조한다`, `대체한다`의 뜻이 사람마다 달라진다.
- `최신 문서`와 `결정 권한이 있는 문서`를 구분하지 않으면 freshness가 authority를 덮어쓴다.
- 내용 복제는 원본 변경 뒤 불일치를 만든다.

따라서 2주차부터는 지속 식별자와 제한된 관계 어휘가 필요하다. 예를 들어 `K-001`, `SRC-2026-014` 같은 내부 식별자를 먼저 부여하고, 관계를 `derivedFrom`, `supersedes`, `appliesTo`, `conflictsWith`처럼 통제한다. 이는 RDF의 IRI 기반 식별과 predicate 설계로 자연스럽게 확장될 수 있다.[5]

**2주차 통과 기준**

- v1을 읽지 않고 v2를 만들 수 없도록 입력 계약이 명확하다.[2]
- 재사용·수정·추가·보류가 delta에 구분되어 있다.[2]
- readback으로 실제 저장본을 다시 읽어 결과를 확인한다.[2]
- 공통 규칙과 프로젝트 한정 예외가 동일한 “최신 정보”로 합쳐지지 않는다.[2]

### 3.3 3주차 상세 분석: 검증 결과 자체를 지식으로 관리한다

3주차는 표현 개선과 사실 검증을 분리한다. 더 매끄러운 두 번째 답변은 독립 검증이 아니며, baseline을 고정한 뒤 고영향 주장에 별도 질문을 만들고, 초안과 분리된 근거를 읽고, 수정 후 다른 요구사항이 망가지지 않았는지 readback한다.[3]

이 단계는 온톨로지의 “규칙”과 “검증”을 구분하게 한다. OWL은 도메인의 의미와 논리적 관계를 표현하는 언어이고, SHACL은 RDF 데이터가 요구 구조와 제약을 만족하는지 검사하는 언어다.[6][8] 예를 들어 `강사`가 `사람`이라는 의미 관계는 RDFS/OWL 모델에, 모든 `수업`이 정확히 한 개의 `담당강사` 값을 가져야 한다는 운영 데이터 조건은 SHACL shape에 두는 편이 역할을 분명히 한다.[6][8]

검증 기록에는 최소한 다음이 남아야 한다.[3][11]

- 검증 대상 주장과 baseline 버전
- 사용한 원출처와 정확한 locator
- 검증 활동을 수행한 사람 또는 에이전트
- 판정 시각과 판정값
- 수정 전후 delta
- PASS, CORRECTED, HOLD의 근거

PROV-O의 Entity, Activity, Agent 모델은 누가 어떤 자료로 어떤 변환·검증을 수행했는지 표현하는 기반으로 재사용할 수 있다.[11]

**3주차 통과 기준**

- 검증 질문이 초안의 문장을 그대로 반복하지 않는다.[3]
- 근거 우선순위와 충돌 처리 규칙이 있다.[3]
- correction gate 뒤 no-degradation 검사를 수행한다.[3]
- 근거가 없는 지식은 재사용 승인 상태로 승격되지 않는다.[3]

### 3.4 4주차 상세 분석: 존재 → 관계 → 규칙 → 검증

4주차는 엔티티, 토폴로지, 온톨로지를 구분한다. 엔티티는 무엇이 존재하는지, 토폴로지는 무엇과 무엇이 연결되는지, 온톨로지는 그 대상과 연결이 어떤 의미와 제약을 가지는지를 다룬다.[4]

RDF는 정보를 subject-predicate-object 트리플의 그래프로 표현하며, predicate는 IRI로 식별된다.[5] OWL 2는 클래스, 속성, 동치·배타·카디널리티 같은 더 풍부한 의미를 표현할 수 있다.[6] SKOS는 기존 태그·분류표·시소러스가 있을 때 선호어, 대체어, 상하위·연관 개념을 RDF로 옮기는 비교적 가벼운 경로를 제공한다.[7]

중요한 경계는 다음과 같다.

- 위키링크가 많다고 온톨로지는 아니다. 링크의 종류와 의미가 합의되어야 한다.[4][6]
- RDF로 직렬화했다고 좋은 온톨로지는 아니다. 실제 업무 질문에 답해야 한다.[5][15]
- OWL은 누락된 필수값을 일반적인 데이터베이스 방식으로 자동 오류 처리하지 않는다. 운영 데이터 검증은 SHACL 같은 별도 제약 층이 필요하다.[6][8]
- 지식그래프는 실제 개체와 관계의 데이터 망이고, 온톨로지는 그 그래프가 사용하는 공유 의미와 규칙의 층이 될 수 있지만 둘은 동일하지 않다.[4][6]

### 3.5 언제 “온톨로지”라고 불러도 되는가

다음 다섯 조건을 모두 만족할 때 “온톨로지 기반 지식관리 시스템”이라고 부르는 것이 안전하다.

1. **명시적 범위**: 도메인, 사용자, 제외 범위, competency question이 문서화되어 있다.[15]
2. **공유 개념**: 핵심 용어의 정의, 선호명, 동의어, 상하위 개념이 합의되어 있다.[6][7]
3. **안정적 식별**: 개념·개체·관계가 이름 문자열이 아니라 지속 가능한 IRI 또는 이에 매핑 가능한 내부 ID로 식별된다.[5][7]
4. **형식 관계**: 클래스, 속성, domain/range, 필요한 공리가 기계가 처리할 수 있는 형식으로 표현된다.[5][6]
5. **검증 가능성**: 실제 데이터에 질의와 제약 검사를 실행하고 예상 답·위반을 재현할 수 있다.[8][10][15]

단지 태그가 있고 링크 그래프가 보이는 상태는 “연결된 지식관리” 또는 “지식그래프 초안”으로 부르는 편이 정확하다.[4][6]

### 3.6 성숙도 모델

| 단계 | 상태 | 반드시 있어야 할 것 | 다음 단계로 가는 게이트 |
|---|---|---|---|
| M0 파일 저장소 | 문서가 폴더에 모임 | 파일명, 소유자, 백업 | 중복·정본 조사 |
| M1 관리형 지식 | Source/Knowledge/Context/Procedure/Evaluation 분리 | authority, scope, freshness, source locator[1] | 세 노트 마이그레이션 PASS |
| M2 재사용 지식 | v1/v2와 delta 운용 | stable ID, supersedes, appliesTo, conflictsWith[2] | 두 번째 작업 readback PASS |
| M3 검증 지식 | 주장·근거·판정·수정 이력 관리 | baseline, evidence, verdict, provenance[3][11] | 독립 근거와 no-degradation PASS |
| M4 통제 어휘 | 용어와 동의어·분류 합의 | concept scheme, prefLabel, altLabel, broader/narrower[7] | 용어 중복·순환 검토 PASS |
| M5 지식그래프 | 개체와 관계가 식별 가능한 그래프 | IRI, RDF triple, dataset, serialization[5][14] | competency query PASS |
| M6 온톨로지 기반 | 의미 공리와 제약이 분리 운영 | RDFS/OWL ontology, SHACL shapes, SPARQL tests[6][8][10] | reasoning·validation·regression PASS |
| M7 운영 온톨로지 | 버전·승인·변경·계보가 지속 운영 | PROV-O, change policy, deprecation, release notes[11][13] | 릴리스 및 회귀검증 PASS |

### 3.7 상세 구축 가이드

#### 단계 0. 목적과 중단 조건을 먼저 쓴다

온톨로지를 만들기 전에 “어떤 질문에 답해야 하는가”를 5~10개의 competency question으로 고정한다. Stanford 방법론도 도메인·범위 결정과 실제 질문 정의를 초기 단계로 둔다.[15]

예시:

- 특정 수업에 적용되는 최신 승인 안전 규칙은 무엇인가?
- 이 규칙의 원출처와 승인자는 누구인가?
- 학교별 예외가 공통 규칙을 대체하는가, 추가하는가?
- 만료된 절차를 참조하는 운영 카드는 무엇인가?
- 필수 근거가 없어 HOLD 상태인 지식은 무엇인가?

중단 조건은 “그래프가 예뻐졌다”가 아니라 위 질문의 예상 답을 재현하지 못하는 경우로 둔다.

#### 단계 1. 기존 지식 자산을 파괴하지 않고 조사한다

- 원본 위치, 소유자, 민감도, 갱신주기, 권한을 기록한다.
- 중복 파일과 충돌 버전을 표시한다.
- 원본은 그대로 두고 manifest에서 preserve, point, synthesize, HOLD를 결정한다.[1]
- 개인·학생 정보는 실습 그래프로 옮기지 않고 비식별 샘플로 모델링한다.

#### 단계 2. 최소 공통 메타데이터를 고정한다

권장 최소 필드는 `id`, `title`, `type`, `creator`, `created`, `modified`, `status`, `authority`, `scope`, `source`, `sourceLocator`, `trustLevel`이다. 일반 서지 메타데이터는 DCMI를 재사용하고, AKM 고유 상태만 자체 namespace로 둔다.[12]

#### 단계 3. 용어집을 SKOS 수준으로 먼저 정리한다

기존 태그와 분류가 중심이라면 곧바로 OWL 공리를 만들지 말고 concept scheme을 만든다. 각 개념에 선호어, 대체어, 정의, 상위·하위·연관 개념, 담당자를 둔다.[7]

예시:

```turtle
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
@prefix ex: <https://example.org/akm/> .

ex:SafetyRule a skos:Concept ;
  skos:prefLabel "안전 규칙"@ko ;
  skos:altLabel "안전 지침"@ko ;
  skos:definition "수업 또는 장비 운영 시 준수해야 하는 승인된 규칙"@ko .
```

#### 단계 4. 식별자와 namespace 정책을 정한다

- 개념과 실제 개체를 구분한다.
- 표시 이름이 바뀌어도 ID는 유지한다.
- IRI 패턴, 대소문자, 폐기(deprecated) 정책을 문서화한다.
- 내부 Markdown ID를 RDF IRI로 변환하는 단일 매핑표를 둔다.

RDF와 SKOS는 IRI를 사용해 자원과 개념을 문맥에 상관없이 식별한다.[5][7]

#### 단계 5. 클래스·속성·관계를 최소 범위로 모델링한다

처음부터 모든 명사를 클래스로 만들지 않는다. competency question에 필요한 것만 다음 순서로 만든다.[15]

1. 핵심 클래스: `KnowledgeItem`, `Source`, `Procedure`, `Project`, `Rule`, `Agent`
2. 객체 관계: `derivedFrom`, `appliesTo`, `supersedes`, `conflictsWith`, `verifiedBy`
3. 값 속성: `status`, `validFrom`, `validUntil`, `trustLevel`
4. 계층: 정말 상속되는 경우에만 subclass 사용
5. 공리: 동치·배타·카디널리티는 업무상 필요한 것부터 추가

#### 단계 6. RDF 직렬화와 기존 앱 사이에 얇은 변환층을 둔다

Markdown frontmatter를 정본으로 유지해야 한다면, 이를 바로 폐기하지 말고 RDF/JSON-LD를 재생성 가능한 파생물로 만든다. JSON-LD는 기존 JSON 시스템에 `@context`, `@id`, `@type`을 추가하는 점진적 전환 경로를 제공한다.[14]

권장 디렉터리:

```text
knowledge/
  sources/                 # 원본 또는 원본 포인터
  notes/                   # 사람이 편집하는 정본 Markdown
ontology/
  akm.ttl                  # 클래스·속성·공리
  vocabulary.ttl           # SKOS 용어집
  shapes.ttl               # SHACL 데이터 제약
  mappings/markdown.json   # frontmatter → RDF 매핑
queries/
  competency/              # 질문별 SPARQL
tests/
  fixtures/                # 통과·실패 샘플
  expected/                # 예상 결과
reports/
  validation/              # 검증 결과와 릴리스 기록
```

#### 단계 7. 의미 규칙과 데이터 품질 규칙을 분리한다

OWL에는 공유 의미와 추론 규칙을, SHACL에는 제출 데이터가 갖춰야 할 구조를 둔다.[6][8]

```turtle
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix ex: <https://example.org/akm/> .

ex:KnowledgeItemShape a sh:NodeShape ;
  sh:targetClass ex:KnowledgeItem ;
  sh:property [
    sh:path ex:derivedFrom ;
    sh:minCount 1 ;
    sh:message "재사용 지식에는 최소 한 개의 원출처가 필요합니다."@ko
  ] ;
  sh:property [
    sh:path ex:status ;
    sh:in ("draft" "reviewed" "hold" "approved") ;
  ] .
```

SHACL 1.2는 2026-08-23 현재 Working Draft이므로 운영 구현은 SHACL 2017 Recommendation 호환 기능을 기준선으로 삼고, 1.2 기능은 별도 실험 플래그로 다룬다.[8][9]

#### 단계 8. competency question을 SPARQL 회귀테스트로 바꾼다

질문마다 `질문 → query → fixture → expected result → 판정`을 한 묶음으로 둔다. SPARQL은 RDF 그래프 패턴, 집계, 선택 조건을 질의할 수 있다.[10]

운영 기준은 현재 Recommendation인 SPARQL 1.1 호환을 우선하고, 1.2 문서는 진행 중 기능 검토용으로만 사용한다.[10]

#### 단계 9. provenance와 버전을 운영 계약으로 만든다

각 릴리스에 생성 주체, 사용한 source, 변환 활동, 승인자, 이전 버전, 변경 사유를 기록한다. PROV-O는 Entity·Activity·Agent 관계를 제공하고, DCAT 3는 카탈로그 자원의 버전 관계를 지원한다.[11][13]

#### 단계 10. 작은 파일럿으로 배포하고 Learn Back한다

전체 Vault가 아니라 다음 조건을 만족하는 한 업무로 시작한다.

- 반복 질문이 5개 이상 존재
- 원출처와 승인자가 명확
- 실제로 v1/v2 변경이 발생
- 오류를 잡을 검증 샘플이 있음
- 개인정보 없이 시험 가능

실패는 프롬프트만 고치지 말고 용어, 매핑, 관계, shape, query, source 중 어느 층의 문제인지 판정한 뒤 해당 층으로 Learn Back한다.[1][3]

### 3.8 최소 기술 선택표

| 필요 | 먼저 선택 | 나중에 추가 | 피해야 할 오해 |
|---|---|---|---|
| 태그·분류·동의어 정리 | SKOS[7] | RDF export | SKOS 분류가 곧 풍부한 OWL 추론은 아니다.[7] |
| 그래프 데이터 교환 | RDF + Turtle 또는 JSON-LD[5][14] | named graph | 직렬화만 바꿔도 의미 품질이 자동 향상되지는 않는다.[5][6] |
| 공유 의미·추론 | RDFS/OWL 2[6] | 필요 시 OWL profile | 모든 제약을 OWL에 넣는 것은 운영 검증과 역할이 섞일 수 있다.[6][8] |
| 필수값·형식·카디널리티 검사 | SHACL Core[8] | SHACL-SPARQL | 열린 세계 의미론과 입력 검증을 같은 것으로 보지 않는다.[6][8] |
| 질문·탐색·회귀테스트 | SPARQL 1.1 호환[10] | 1.2 기능 실험 | 1.2 Working Draft를 확정 표준으로 부르지 않는다.[10] |
| 출처 계보 | PROV-O[11] | 도메인별 확장 | source URL 한 칸만으로 변환·승인 이력이 표현되지는 않는다.[11] |
| 문서 기본 메타데이터 | DCMI Terms[12] | 애플리케이션 프로파일 | 자체 필드를 모두 새로 만들 필요는 없다.[12] |

### 3.9 운영 체크리스트

#### 모델 체크

- [ ] 도메인과 제외 범위가 한 문단으로 설명된다.
- [ ] competency question마다 담당자가 있다.
- [ ] 개념과 실제 개체가 구분된다.
- [ ] 클래스명·관계명에 자연어 정의와 예시가 있다.
- [ ] 동의어와 폐기 용어가 추적된다.
- [ ] domain/range가 의도치 않은 타입 추론을 만들지 검토했다.

#### 데이터 체크

- [ ] 모든 재사용 지식에 원출처가 있다.
- [ ] source locator가 실제 원문 구간을 가리킨다.
- [ ] authority, scope, freshness가 분리되어 있다.
- [ ] stable ID가 이름 변경 뒤에도 유지된다.
- [ ] SHACL validation report를 저장한다.

#### 검증 체크

- [ ] 통과 샘플과 의도적 실패 샘플이 모두 있다.
- [ ] competency query 예상 결과가 버전 관리된다.
- [ ] 수정 뒤 no-degradation 테스트를 실행한다.
- [ ] reasoner 결과와 SHACL 결과를 별도 보고한다.
- [ ] HOLD는 누락 근거·충돌·다음 행동을 포함한다.

#### 운영 체크

- [ ] 온톨로지 owner와 도메인 reviewer가 다르면 역할을 기록한다.
- [ ] breaking change 기준과 버전 정책이 있다.
- [ ] 폐기 개념을 즉시 삭제하지 않고 대체 개념을 가리킨다.
- [ ] 생성 그래프를 언제든 정본에서 재생성할 수 있다.
- [ ] 개인정보와 비공개 원문은 공개 그래프에 포함되지 않는다.

## 4. 시사점

첫째, AKM의 강점은 온톨로지 언어보다 앞선 운영 규율에 있다. 정본·권한·범위·최신성·근거·HOLD가 정리되지 않은 상태에서 RDF를 도입하면 불명확한 지식을 더 빠르게 연결할 뿐이다.[1][2][3][5]

둘째, 가장 안전한 전환 경로는 `기존 태그 → SKOS 통제 어휘 → RDF 식별·관계 → OWL 의미 → SHACL 품질 규칙 → SPARQL 회귀검증`이다. 각 단계는 독립적인 가치를 가지며 필요 이상의 형식화를 피할 수 있다.[5][6][7][8][10]

셋째, 온톨로지의 품질은 클래스 수나 트리플 수가 아니라 competency question에 대한 재현 가능한 답, 위반 검출, 변경 후 회귀검증으로 평가해야 한다.[8][10][15]

넷째, AKM의 Verify와 Learn Back은 온톨로지 운영의 change governance로 확장되어야 한다. 모든 변경에는 source, activity, agent, verdict, 이전 버전과의 delta가 남아야 한다.[3][11][13]

## 5. 확인 불가 목록

1. DEXA 1~4주차 각 페이지에는 HTML에서 확인 가능한 공식 발행일이 없어 정확한 최초 공개일은 확인 불가다.[1][2][3][4]
2. DEXA 4주차 페이지의 17개 canonical note와 검사기 결과는 페이지 내 공개 예제이며, 사용자의 실제 지식 저장소에서 동일한 결과가 재현되는지는 별도 실행 전까지 확인 불가다.[4]
3. RDF 1.2, SHACL 1.2, SPARQL 1.2의 최종 Recommendation 내용과 확정 시점은 2026-08-23 현재 확인 불가다.[5][9][10]
4. 실제 도입 대상 시스템의 데이터 규모, 보안 등급, 편집 도구, 배포 환경이 제시되지 않아 구체 제품과 저장소 선택은 확인 불가다.

## 6. 출처 목록

세부 서지는 [sources.md](./sources.md)에 수록했다.

- [1] DEXA AKM 1주차
- [2] DEXA AKM 2주차
- [3] DEXA AKM 3주차
- [4] DEXA AKM 4주차
- [5] W3C RDF 1.2 Concepts
- [6] W3C OWL 2 Overview
- [7] W3C SKOS Reference
- [8] W3C SHACL Recommendation
- [9] W3C SHACL 1.2 Working Draft
- [10] W3C SPARQL 1.2 Working Draft
- [11] W3C PROV-O
- [12] DCMI Metadata Terms
- [13] W3C DCAT 3
- [14] W3C JSON-LD 1.1
- [15] Stanford Ontology Development 101

