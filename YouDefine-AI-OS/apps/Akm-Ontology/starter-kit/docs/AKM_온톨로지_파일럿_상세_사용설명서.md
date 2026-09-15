# AKM 온톨로지 파일럿 스타터 키트 상세 사용설명서

버전 0.1.0 · 작성일 2026-08-23 · 대상: You쌤 및 온톨로지 입문 사용자

## 1. 이 설명서의 목적

이 문서는 `starter-kit`을 처음 실행하는 사람부터 실제 업무 자료로 확장하려는 운영자까지 사용할 수 있는 단계별 매뉴얼입니다. 명령어만 실행하는 데서 끝나지 않고, 각 파일의 역할과 PASS/HOLD 판정 원리, 실제 자료로 교체하는 방법, 오류가 발생했을 때 확인할 위치를 함께 설명합니다.

이 키트의 목표는 문서를 많이 연결하는 것이 아닙니다. 원본, 재사용 지식, 적용 범위, 승인 상태, 검증 기록을 서로 다른 책임으로 나누고 다음 질문에 재현 가능한 답을 제공하는 것입니다.

- 특정 프로그램에 적용되는 승인 규칙은 무엇인가?
- 재사용 지식은 어떤 원출처에서 만들어졌는가?
- 확인이 부족해 HOLD 상태인 지식은 무엇인가?
- 새 지식이 어떤 이전 지식을 대체했는가?
- 한 프로그램과 연결된 규칙·절차·참고 지식은 무엇인가?

> 중요: 샘플은 모두 가상 데이터입니다. 실제 학생 개인정보, 연락처, 계정 정보, 비공개 문서 본문은 RDF 파일에 넣지 않습니다.

## 2. 키트를 사용하면 달라지는 점

일반적인 파일 관리에서는 문서 제목과 폴더 위치만으로 자료를 찾습니다. AKM 파일럿에서는 다음 항목을 명시적으로 기록합니다.

| 구분 | 기록 내용 | 예시 |
|---|---|---|
| 정본 | 판단의 근거가 되는 원출처 | 2026 코딩드론 안전 운영 지침 |
| 원문 위치 | 근거를 다시 읽을 수 있는 위치 | `안전운영지침.md#비행-전-점검` |
| 권한 | 해당 판단을 승인할 수 있는 주체 | 운영 책임자 |
| 범위 | 지식이 유효한 프로그램·기간·상황 | 코딩드론 기초 프로그램의 모든 실습 |
| 상태 | 초안·검토·승인·보류·폐기 예정 | `Approved`, `Hold` |
| 관계 | 출처·적용·대체·충돌·검증 관계 | `derivedFrom`, `appliesTo` |

이 구조를 사용하면 AI가 단순히 최신 파일을 선택하는 대신, 권한과 적용 범위가 맞는 승인 지식을 우선할 수 있습니다.

## 3. 전체 작동 흐름

```text
원출처 등록
  ↓
재사용 지식·규칙·절차 작성
  ↓
RDF Turtle 파싱
  ↓
SHACL 필수조건 검사
  ↓
PASS 또는 HOLD 판정
  ↓
SPARQL 업무 질문 5개 실행
  ↓
Markdown·JSON 보고서 저장
  ↓
실패 원인을 해당 지식·규칙·매핑으로 Learn Back
```

정상 데이터는 SHACL 검증을 통과한 뒤 질의 결과를 생성합니다. 오류 데이터는 실행 자체가 고장 나는 것이 아니라, 어떤 필수조건이 빠졌는지 보고하고 `HOLD`로 종료합니다.

## 4. 준비 사항

### 4.1 권장 환경

- Windows 10 또는 Windows 11
- PowerShell 7 또는 Windows PowerShell
- Python 3.11 이상 권장
- 인터넷 연결: 최초 패키지 설치 시에만 필요
- 한글 경로를 읽을 수 있는 UTF-8 환경

### 4.2 작업 폴더

기본 위치는 다음과 같습니다.

```text
G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\Akm-Ontology\starter-kit
```

PowerShell에서 이동합니다.

```powershell
cd "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\Akm-Ontology\starter-kit"
```

현재 위치를 확인합니다.

```powershell
Get-Location
Test-Path -LiteralPath ".\scripts\run_pilot.py"
```

두 번째 명령이 `True`를 반환하면 올바른 폴더입니다.

## 5. 설치 방법

### 5.1 이미 준비된 가상환경 사용

현재 키트에는 검증에 사용한 `.venv`가 준비되어 있습니다. 먼저 Python 실행 여부를 확인합니다.

```powershell
.\.venv\Scripts\python.exe --version
```

정상적으로 버전이 출력되면 바로 6장으로 이동합니다.

### 5.2 새 가상환경 만들기

다른 PC로 복사했거나 `.venv`가 없다면 다음 명령을 실행합니다.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

설치되는 핵심 패키지는 다음과 같습니다.

- `rdflib`: RDF Turtle 파일 파싱과 SPARQL 질의
- `pyshacl`: SHACL 데이터 검증
- `pyparsing`: SPARQL 파서 호환 버전

설치 확인:

```powershell
.\.venv\Scripts\python.exe -c "import rdflib, pyshacl; print('설치 완료')"
```

## 6. 5분 빠른 시작

### 6.1 정상 샘플 실행

```powershell
.\.venv\Scripts\python.exe scripts\run_pilot.py --data data\sample-valid.ttl
```

정상 결과의 핵심 표시는 다음과 같습니다.

```text
SHACL 판정: PASS
- 01-approved-rules.rq: 1건
- 02-source-lineage.rq: 5건
- 03-hold-items.rq: 1건
- 04-superseded-items.rq: 1건
- 05-program-knowledge.rq: 4건
```

정상 샘플 안에 HOLD 항목이 1건 있는 것은 오류가 아닙니다. 보류 이유가 명확하게 기록되어 있으므로 데이터 구조 검증은 통과합니다.

### 6.2 오류 샘플 실행

```powershell
.\.venv\Scripts\python.exe scripts\run_pilot.py --data data\sample-invalid.ttl
```

오류 샘플은 의도적으로 다음 항목을 누락했습니다.

- 프로그램 제목
- 원출처 위치
- 원출처 권한
- 승인 규칙의 원출처·권한·범위
- HOLD 항목의 보류 이유

따라서 `SHACL 판정: HOLD`가 정상 결과이며 프로세스 종료 코드는 `1`입니다.

### 6.3 회귀테스트 실행

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

다음 두 테스트가 `ok`로 끝나야 합니다.

- 정상 샘플은 PASS이고 5개 질문에 답한다.
- 오류 샘플은 HOLD이며 보류 이유 누락을 검출한다.

## 7. 폴더와 파일 이해하기

### 7.1 `ontology/akm.ttl`

AKM 도메인의 의미를 정의합니다. 주요 클래스는 다음과 같습니다.

| 클래스 | 의미 |
|---|---|
| `KnowledgeAsset` | 모든 지식 자산의 상위 클래스 |
| `SourceDocument` | 원본 또는 원본을 가리키는 문서 |
| `KnowledgeItem` | 여러 작업에서 재사용할 판단 |
| `Rule` | 반드시 지켜야 할 운영 규칙 |
| `Procedure` | 순서가 있는 실행 절차 |
| `Program` | 지식이 적용되는 교육 프로그램 |
| `VerificationActivity` | 근거를 확인하고 판정한 활동 |

주요 관계는 다음과 같습니다.

| 속성 | 읽는 방법 |
|---|---|
| `derivedFrom` | 이 지식은 이 원출처에서 도출됨 |
| `appliesTo` | 이 지식은 이 프로그램에 적용됨 |
| `supersedes` | 이 새 지식은 이전 지식을 대체함 |
| `conflictsWith` | 두 지식이 서로 충돌함 |
| `verifiedBy` | 이 지식은 이 검증 활동으로 확인됨 |

### 7.2 `ontology/vocabulary.ttl`

지식 상태를 자유문이 아닌 통제 어휘로 정의합니다.

| 상태 | 사용할 때 | 다음 행동 |
|---|---|---|
| `Draft` | 아직 확인 전인 초안 | 근거·범위 검토 |
| `Reviewed` | 검토했지만 최종 승인 전 | 승인 주체 확인 |
| `Approved` | 근거·권한·범위가 확인됨 | 재사용 가능 |
| `Hold` | 근거 또는 권한이 부족함 | 보류 이유와 다음 확인 기록 |
| `Deprecated` | 새 버전으로 교체되었거나 폐기 예정 | 대체 지식으로 연결 |

### 7.3 `ontology/shapes.ttl`

데이터가 갖춰야 할 최소 조건을 검사합니다.

- 원출처에는 제목, 원문 위치, 결정 권한이 필요합니다.
- 재사용 지식에는 제목, 원출처, 권한, 범위, 상태가 필요합니다.
- 규칙에는 적용 프로그램이 필요합니다.
- 날짜는 `YYYY-MM-DD` 형식이어야 합니다.
- HOLD 상태에는 반드시 `holdReason`이 필요합니다.

OWL은 “무엇이 무엇인가”라는 의미를 표현하고, SHACL은 “입력 데이터가 운영 조건을 갖췄는가”를 검사합니다. 두 역할을 한 파일에 섞지 않습니다.

### 7.4 `data/`

- `sample-valid.ttl`: 실제 확장의 기준이 되는 정상 예제
- `sample-invalid.ttl`: 검증기가 오류를 잡는지 확인하는 실패 예제

실제 자료를 넣을 때 정상 샘플을 복사해서 시작하고 오류 샘플은 수정하지 않는 것이 좋습니다.

### 7.5 `queries/`

파일명 앞의 번호 순서로 SPARQL 질문을 실행합니다.

| 파일 | 질문 |
|---|---|
| `01-approved-rules.rq` | 승인된 규칙과 원출처는 무엇인가? |
| `02-source-lineage.rq` | 지식의 원출처와 locator는 무엇인가? |
| `03-hold-items.rq` | HOLD 항목과 이유는 무엇인가? |
| `04-superseded-items.rq` | 새 지식이 어떤 이전 지식을 대체했는가? |
| `05-program-knowledge.rq` | 프로그램에 연결된 지식은 무엇인가? |

### 7.6 `scripts/run_pilot.py`

다음 네 단계를 자동으로 수행합니다.

1. 온톨로지·통제 어휘·선택한 데이터 파일을 읽습니다.
2. SHACL 검증을 실행합니다.
3. `queries/`의 모든 `.rq` 파일을 실행합니다.
4. 사람이 읽는 Markdown과 기계가 읽는 JSON 보고서를 저장합니다.

### 7.7 `reports/`

- `latest-validation.md`: 가장 최근 실행의 판정과 질의 건수
- `latest-results.json`: 질의 결과 전체와 검증 보고서

매번 최신 결과로 교체됩니다. 기록을 보존하려면 실행 뒤 날짜가 포함된 이름으로 복사합니다.

## 8. Turtle 문법 기초

Turtle은 RDF 트리플을 사람이 읽기 쉽게 적는 형식입니다.

```turtle
akm:PreFlightRuleV2 a akm:Rule ;
    dcterms:title "비행 전 안전점검 규칙 v2"@ko ;
    akm:derivedFrom akm:SourceSafetyGuide2026 ;
    akm:appliesTo akm:CodingDroneProgram ;
    akm:status akm:Approved .
```

읽는 방법:

- `akm:PreFlightRuleV2`: 규칙의 고유 ID
- `a akm:Rule`: 이 대상은 규칙 클래스에 속함
- 세미콜론 `;`: 같은 주어에 다른 속성을 계속 추가
- 마침표 `.`: 하나의 문장 묶음 종료
- `@ko`: 한국어 문자열
- `^^xsd:date`: 날짜 자료형

### 8.1 자주 발생하는 문법 오류

- 마지막 문장에 마침표를 빠뜨림
- 문자열 따옴표를 닫지 않음
- prefix를 선언하지 않고 사용함
- 날짜를 `2026.8.23`처럼 기록함
- 한글 표시 이름을 ID 위치에 공백과 함께 직접 사용함

ID에는 영문·숫자 중심의 안정된 이름을 사용하고, 한글 이름은 `dcterms:title` 또는 `rdfs:label`에 기록합니다.

## 9. 실제 자료로 교체하는 방법

### 9.1 1단계: 파일 복사

```powershell
Copy-Item -LiteralPath ".\data\sample-valid.ttl" -Destination ".\data\my-pilot.ttl"
```

### 9.2 2단계: 프로그램 등록

```turtle
akm:MyProgram a akm:Program ;
    dcterms:title "내 교육 프로그램"@ko .
```

프로그램 ID는 나중에 이름이 바뀌어도 유지할 수 있는 값을 선택합니다.

### 9.3 3단계: 원출처 등록

```turtle
akm:Source001 a akm:SourceDocument ;
    dcterms:title "승인된 운영 지침"@ko ;
    akm:sourceLocator "문서경로/운영지침.md#안전-규정" ;
    akm:authority "운영 책임자" ;
    akm:scope "내 교육 프로그램" ;
    akm:status akm:Approved .
```

`sourceLocator`에는 원문 전체를 복사하지 않고 다시 열어 확인할 수 있는 파일 경로, URL, 페이지, 제목 또는 문단 위치를 적습니다.

### 9.4 4단계: 재사용 지식 등록

```turtle
akm:Knowledge001 a akm:KnowledgeItem ;
    dcterms:title "수업 전 준비 판단"@ko ;
    akm:derivedFrom akm:Source001 ;
    akm:appliesTo akm:MyProgram ;
    akm:authority "운영 책임자" ;
    akm:scope "2026년 파일럿 수업" ;
    akm:status akm:Reviewed .
```

### 9.5 5단계: HOLD 항목 등록

근거가 부족한 내용을 삭제하거나 승인으로 표시하지 않습니다.

```turtle
akm:Knowledge002 a akm:KnowledgeItem ;
    dcterms:title "추가 확인이 필요한 판단"@ko ;
    akm:derivedFrom akm:Source001 ;
    akm:authority "승인 주체 확인 필요" ;
    akm:scope "특정 상황에만 적용 후보" ;
    akm:status akm:Hold ;
    akm:holdReason "공식 원문에서 수치 근거를 아직 직접 확인하지 못함"@ko .
```

### 9.6 6단계: 실행

```powershell
.\.venv\Scripts\python.exe scripts\run_pilot.py --data data\my-pilot.ttl
```

PASS가 나더라도 질의 결과가 업무 기대와 맞는지 `latest-results.json`을 확인합니다. 구조 통과와 내용 승인은 같은 판정이 아닙니다.

## 10. 상태 변경 운영 규칙

권장 상태 흐름:

```text
Draft → Reviewed → Approved
  ↓         ↓
 Hold ←─────┘

Approved → Deprecated
             ↓
       새 Approved가 supersedes로 연결
```

### 10.1 `Approved`로 바꾸기 전 확인

- 원출처를 직접 열어 읽었는가?
- 원문 위치가 다시 열리는가?
- 결정 권한이 있는 주체인가?
- 적용 범위가 너무 넓지 않은가?
- 충돌하는 다른 지식이 없는가?
- 검증 일자와 결과를 남겼는가?

### 10.2 `Hold` 사용 기준

- 원출처에 접근할 수 없음
- 승인 주체가 불분명함
- 최신 자료와 충돌함
- 특정 학교·프로젝트 예외를 공통 규칙으로 일반화할 위험이 있음
- 숫자·날짜·조건의 독립 확인이 끝나지 않음

HOLD는 실패를 숨기는 상태가 아니라, 자동화가 위험한 결론을 확정하지 않도록 멈추는 정상 운영 상태입니다.

## 11. SPARQL 질문 수정하기

새 질문은 `queries/06-질문이름.rq`처럼 번호를 붙여 저장합니다.

예: 특정 상태의 지식 수 세기

```sparql
PREFIX akm: <https://you-sam.example/akm/>

SELECT ?status (COUNT(?item) AS ?count)
WHERE {
  ?item akm:status ?status .
}
GROUP BY ?status
ORDER BY ?status
```

새 질의를 추가하면 실행기가 자동으로 찾습니다. 운영용 질문을 추가할 때는 `docs/competency-questions.md`에도 질문, 성공 기준, 파일명을 기록합니다.

## 12. SHACL 규칙 수정하기

필수조건을 추가하려면 `ontology/shapes.ttl`에 property shape를 추가합니다.

예: 재사용 지식의 제목을 하나로 제한

```turtle
sh:property [
    sh:path dcterms:title ;
    sh:minCount 1 ;
    sh:maxCount 1 ;
    sh:message "재사용 지식에는 제목이 정확히 하나 필요합니다."@ko
] .
```

규칙을 바꾼 뒤에는 반드시 두 샘플과 회귀테스트를 다시 실행합니다. 정상 샘플만 실행하면 검증기가 실제 오류를 잡는지 증명할 수 없습니다.

## 13. 보고서 읽는 방법

### 13.1 `latest-validation.md`

사람이 빠르게 읽는 보고서입니다.

- `PASS`: SHACL 위반 없음
- `HOLD`: 하나 이상의 구조·제약 위반 있음
- 질의 결과 수: 각 competency question이 반환한 행 수
- SHACL 보고서: 위반한 대상, 경로, 규칙, 메시지

### 13.2 `latest-results.json`

자동화 에이전트나 다른 프로그램이 읽을 수 있습니다.

주요 키:

| 키 | 내용 |
|---|---|
| `generated_at` | 실행 시각 |
| `data_file` | 검증한 데이터 파일 |
| `verdict` | PASS 또는 HOLD |
| `query_counts` | 질의별 결과 건수 |
| `query_results` | 질의 결과 전체 |
| `validation_report` | SHACL 상세 보고서 |

자동화 에이전트는 `verdict`가 PASS인지만 보지 말고 필요한 질문의 결과가 비어 있지 않은지도 확인해야 합니다.

## 14. 오류 해결

### 14.1 `python` 명령을 찾을 수 없음

```powershell
py --version
```

`py`는 되지만 `python`이 안 되면 다음처럼 가상환경을 만듭니다.

```powershell
py -m venv .venv
```

### 14.2 `No module named rdflib` 또는 `pyshacl`

시스템 Python이 아니라 가상환경 Python을 사용했는지 확인합니다.

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 14.3 Turtle 파싱 오류

오류 메시지에 표시된 줄 주변에서 다음을 확인합니다.

- 마침표와 세미콜론
- 닫히지 않은 따옴표
- 선언되지 않은 prefix
- 잘못된 날짜 형식

### 14.4 정상 자료인데 HOLD

`latest-validation.md`의 `Result Path`와 `Message`를 읽습니다. 가장 흔한 원인은 원출처, 권한, 범위, 상태, HOLD 사유 누락입니다.

### 14.5 실행은 PASS인데 질의 결과가 0건

SHACL 구조는 통과했지만 질문에 필요한 관계가 없을 수 있습니다.

- `appliesTo`가 올바른 프로그램을 가리키는지 확인
- `Approved` 철자 대신 `akm:Approved`를 사용했는지 확인
- 클래스가 `Rule`, `Procedure`, `KnowledgeItem` 중 하나인지 확인
- 질의의 prefix와 데이터의 namespace가 같은지 확인

### 14.6 한글이 깨짐

파일을 UTF-8로 저장합니다. Windows 메모장에서는 “다른 이름으로 저장”에서 UTF-8을 선택합니다. PowerShell에서 새 파일을 만들 때도 UTF-8 인코딩을 사용합니다.

## 15. 안전·개인정보 운영 기준

### 입력하지 말아야 할 정보

- 학생 이름, 전화번호, 주소, 생년월일
- 보호자 연락처
- 계정 ID, 비밀번호, API 키, 토큰
- 공개 권한이 없는 문서 본문
- 개인의 민감한 평가 기록

### 권장 방식

- 개인 대신 역할 또는 비식별 ID 사용
- 원문을 복제하지 않고 locator만 기록
- 공개 그래프와 내부 그래프 분리
- 승인 상태를 실제 조직 승인 절차와 연결
- 보고서 공유 전 경로와 내부 정보 검토

## 16. 실제 업무 도입 순서

처음부터 모든 자료를 옮기지 않습니다.

1. 반복 질문이 분명한 프로그램 하나를 선택합니다.
2. 공식 원출처 3~5개를 선별합니다.
3. 재사용 지식 5~10개를 작성합니다.
4. 승인·HOLD 사례를 모두 포함합니다.
5. 업무 질문 5개를 실제 표현으로 수정합니다.
6. 정상·오류 샘플과 테스트를 실행합니다.
7. 담당자가 질의 결과를 직접 검토합니다.
8. 2주 이상 사용한 뒤 관계와 규칙을 수정합니다.

파일럿 성공 기준:

- 원출처 없는 승인 지식 0건
- HOLD 사유 없는 HOLD 지식 0건
- 5개 질문 실행 성공
- 변경 뒤 정상·오류 회귀테스트 통과
- 담당자가 결과를 원문에서 재확인 가능

## 17. 운영 체크리스트

### 실행 전

- [ ] 작업 폴더가 `starter-kit`인지 확인
- [ ] 실제 개인정보가 없는지 확인
- [ ] 원출처 경로와 권한 확인
- [ ] 데이터 파일 백업

### 실행 후

- [ ] SHACL 판정 확인
- [ ] 5개 질의 결과 건수 확인
- [ ] `latest-validation.md` 확인
- [ ] `latest-results.json`에서 실제 결과 확인
- [ ] HOLD 항목의 이유와 다음 행동 확인

### 배포 전

- [ ] 정상·오류 회귀테스트 통과
- [ ] 승인 주체의 검토 완료
- [ ] 내부 경로·비공개 정보 제거 여부 확인
- [ ] 버전과 변경 사유 기록
- [ ] 이전 지식과 `supersedes` 관계 확인

## 18. 용어 설명

| 용어 | 쉬운 설명 |
|---|---|
| RDF | 대상을 주어-관계-값의 그래프로 표현하는 방식 |
| Turtle | RDF를 사람이 읽고 쓰기 쉽게 적는 파일 형식 |
| Ontology | 도메인의 대상, 관계, 의미, 규칙을 명시한 모델 |
| SHACL | RDF 데이터가 필요한 구조와 제약을 갖췄는지 검사하는 규칙 |
| SPARQL | RDF 그래프에 질문하는 질의 언어 |
| IRI | 개념과 개체를 안정적으로 구분하는 전역 식별자 |
| Provenance | 누가 어떤 원자료로 무엇을 만들고 검증했는지에 대한 계보 |
| Competency Question | 온톨로지가 반드시 답해야 하는 실제 업무 질문 |
| Readback | 저장된 결과를 다시 열어 실제 내용을 확인하는 검증 |
| Learn Back | 실패 원인을 프롬프트가 아니라 지식·관계·규칙 구조에 반영하는 과정 |

## 19. 완료 상태와 다음 단계

현재 스타터 키트는 다음 검증을 완료했습니다.

- 정상 샘플 170개 트리플: PASS
- 오류 샘플 128개 트리플: HOLD
- SPARQL 질문 5개 실행 성공
- Python 회귀테스트 2개 통과

다음 권장 작업은 `data/my-pilot.ttl`을 만들고, 실제 업무에서 반복되는 원출처 3개와 재사용 지식 5개만 비식별 형태로 등록하는 것입니다. 첫 파일럿에서는 클래스와 관계를 늘리기보다 현재 질문이 정확히 답해지는지 확인하는 것이 더 중요합니다.

