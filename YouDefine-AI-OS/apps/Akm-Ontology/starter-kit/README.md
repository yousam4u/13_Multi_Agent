# AKM 온톨로지 파일럿 스타터 키트

교육 프로그램 운영 지식을 작은 RDF 그래프로 만들고, SHACL로 검증하고, SPARQL 질문으로 조회하는 실행형 예제입니다.

## 이 키트가 증명하는 것

1. 원본(Source)과 재사용 지식(Knowledge)을 분리합니다.
2. 지식마다 권한(authority), 적용 범위(scope), 상태(status), 원문 위치(source locator)를 기록합니다.
3. 승인·보류·대체 관계를 기계가 읽을 수 있는 RDF로 표현합니다.
4. SHACL이 누락된 근거와 HOLD 사유를 검출합니다.
5. SPARQL 질문이 승인 규칙, 근거 계보, HOLD 항목, 대체 이력을 찾습니다.

## 폴더 구조

```text
starter-kit/
├─ ontology/
│  ├─ akm.ttl              # 클래스·속성·의미
│  ├─ vocabulary.ttl       # 상태·지식 유형 통제 어휘
│  └─ shapes.ttl           # 입력 데이터 검증 규칙
├─ data/
│  ├─ sample-valid.ttl     # 통과해야 하는 샘플
│  └─ sample-invalid.ttl   # 실패해야 하는 샘플
├─ queries/
│  ├─ 01-approved-rules.rq
│  ├─ 02-source-lineage.rq
│  ├─ 03-hold-items.rq
│  ├─ 04-superseded-items.rq
│  └─ 05-program-knowledge.rq
├─ scripts/run_pilot.py    # 검증·질의·보고서 실행기
├─ tests/test_pilot.py     # 정상/오류 회귀테스트
├─ docs/competency-questions.md
├─ reports/README.md
└─ requirements.txt
```

## Windows 실행 방법

처음 사용하는 경우 [상세 사용설명서](./docs/AKM_온톨로지_파일럿_상세_사용설명서.md)를 먼저 읽으세요. 같은 내용의 Word 문서도 docs/AKM_온톨로지_파일럿_상세_사용설명서.docx로 제공됩니다.

PowerShell에서 `starter-kit` 폴더로 이동합니다.

```powershell
cd "G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\Akm-Ontology\starter-kit"
```

가상환경을 만들고 패키지를 설치합니다.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

정상 샘플을 검증하고 5개 질문을 실행합니다.

```powershell
.\.venv\Scripts\python.exe scripts\run_pilot.py --data data\sample-valid.ttl
```

의도적 오류 샘플을 검사합니다. 이 명령은 검증 실패를 증명하기 위해 종료 코드 `1`을 반환합니다.

```powershell
.\.venv\Scripts\python.exe scripts\run_pilot.py --data data\sample-invalid.ttl
```

회귀테스트를 실행합니다.

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

## 판정 기준

- `PASS`: SHACL 위반이 없고 5개 competency query가 모두 실행됨
- `HOLD`: 필수 근거·권한·범위·상태·HOLD 사유 중 하나라도 누락됨
- 보고서: `reports/latest-validation.md`, `reports/latest-results.json`

## 실제 자료로 바꾸는 순서

1. `data/sample-valid.ttl`을 복사해 새 파일을 만듭니다.
2. 실제 개인정보 대신 비식별 ID를 사용합니다.
3. `SourceDocument`에 원본 경로와 locator를 기록합니다.
4. `KnowledgeItem` 또는 `Rule`에 `derivedFrom`, `authority`, `scope`, `status`를 채웁니다.
5. 검증을 통과한 뒤에만 자동화 에이전트의 공통 지식으로 연결합니다.

## 안전 경계

- 이 키트의 샘플은 모두 가상 데이터입니다.
- 학생 이름, 연락처, 계정정보, 비공개 문서 본문을 RDF에 넣지 않습니다.
- 원본 파일을 RDF로 복제하지 않고 `sourceLocator`로 가리킵니다.
- `Approved`는 조직의 실제 승인 절차를 대신하지 않습니다. 승인 주체가 확인된 경우에만 사용합니다.


