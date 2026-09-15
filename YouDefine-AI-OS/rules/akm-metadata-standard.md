---
id: akm-metadata-standard
title: AKM 메타데이터 표준
type: rule
status: confirmed
version: 1.1
created: 2026-08-12
updated: 2026-09-12
owner: You쌤
semantic_role: procedure
scope: youdefine-ai-os
authority: canonical
freshness: current
tags: [AKM, metadata, knowledge-governance]
relations:
  governed_by: [doc-writing-principles]
  applies_to: [knowledge, ledger, concepts, rules, workboard]
---

# AKM 메타데이터 표준

> 정의 | YouDefine-AI-OS에서 원본·지식·맥락·절차·평가·산출물의 책임과 적용 범위를 기계적으로 구분하기 위한 공통 규격이다.

## 1. 적용 원칙

1. 기존 폴더 구조를 유지하고 메타데이터로 의미를 보강한다.
2. knowledge와 AKM-You/knowledge를 통합하지 않는다.
3. 프로젝트 전용 지식은 knowledge, 프로젝트 초월 지식은 AKM-You/knowledge에 둔다.
4. 원본은 복사하지 않고 Drive URL·파일 ID·로컬 SSOT 경로 등의 포인터로 연결한다.
5. 알 수 없는 값은 추정하지 않고 unknown 또는 빈 배열로 둔다.
6. 신규·주요 개정 문서부터 적용하며 기존 문서는 점진적으로 변환한다.

## 2. 필수 공통 필드

~~~yaml
id:
title:
type:
status: draft
version: 0.1
created:
updated:
owner: You쌤
semantic_role: knowledge
scope: project
authority: working
freshness: unknown
source_refs: []
evidence_refs: []
tags: []
relations: {}
~~~

## 3. semantic_role

| 값 | 의미 | 기본 위치 |
|---|---|---|
| source | 공식 원본·사용자 제공 자료·직접 기록 | 원본 위치 유지·포인터 등록 |
| knowledge | 검증 후 재사용할 판단 | knowledge 또는 AKM-You/knowledge |
| context | 특정 사용자·학교·프로젝트 조건 | case·wiki·knowledge |
| procedure | 반복 실행 순서·정책·Stop Rule | rules·knowledge·apps |
| evaluation | 검수·판정·실패·Evidence 기록 | ledger |
| output | 실제 업무 산출물 | outputs |
| moc | 문서 지도와 진입점 | INDEX |

한 문서에는 주된 역할 하나를 지정한다. 부가 관계는 relations로 연결한다.

## 4. scope

| 값 | 적용 범위 |
|---|---|
| global | 여러 시스템·프로젝트 공통 |
| youdefine-ai-os | YouDefine-AI-OS 전체 |
| domain | 드론·방과후·출판·콘텐츠 등 특정 도메인 |
| project | 특정 프로젝트 |
| organization | 특정 학교·기관·조직 |
| task | 단일 작업 |

세부 범위가 필요하면 scope_id를 추가한다.

## 5. authority

| 값 | 의미 |
|---|---|
| canonical | You쌤 또는 정식 절차가 승인한 정본 |
| official | 기관·서비스·법령 등의 공식 원본 |
| reviewed | 검토를 통과했으나 최상위 정본은 아님 |
| working | 현재 작업 중인 판단 |
| verified | 결정적 검사(스크립트·테스트·감사)로 확인된 평가 기록. semantic_role=evaluation 문서 전용 (2026-09-12 추가, 방과후 엔진 AKM 단계 기록 6건 근거) |
| external | 외부 전문가·연구·참고자료 |
| unknown | 권위를 확인하지 못함 |

status는 문서 생명주기이고 authority는 근거 권한이다. 두 값을 혼합하지 않는다.

## 6. freshness

| 값 | 의미 |
|---|---|
| current | 기준일 현재 유효성을 확인함 |
| stale | 더 최신 자료가 있거나 만료됨 |
| review_due | 재검토 시점이 도래함 |
| unknown | 확인하지 못함 |

필요한 날짜 필드:

~~~yaml
effective_date:
expires_at:
freshness_checked_at:
next_review:
~~~

## 7. 지식 상태

draft → candidate → reviewed → confirmed → deprecated → archived
(옆길: hold — 어느 단계에서든 진입, 재개 조건 충족 시 원래 단계로 복귀)

| 상태 | 의미 |
|---|---|
| hold | 근거 부족으로 판정·승인을 중단한 상태. [[verification-policy]] §11의 HOLD 4필드(missing_evidence·next_single_check·owner_or_authority·resume_condition)를 본문에 반드시 포함 (2026-09-12 추가) |
| draft | 작성 중 |
| candidate | 재사용·승격 검토 후보 |
| reviewed | Evidence와 적용 범위 검토 완료 |
| confirmed | 현재 정본으로 승인 |
| deprecated | 신규 작업에 사용하지 않음 |
| archived | 역사적 보관 |

기존 confirmed 문서는 유지한다. 신규 지식은 원칙적으로 candidate와 reviewed 단계를 거친다.

## 8. Source 참조

~~~yaml
source_refs:
  - ref_id: source-school-schedule-2026-summer
    title: 가야초 여름방학 시간표
    location: Drive URL 또는 SSOT 경로
    source_type: official
    authority: official
    scope: organization
    effective_date:
    freshness_checked_at:
    sensitivity: internal
~~~

민감정보·비밀값·개인정보는 문서에 복사하지 않는다. 허용된 위치를 가리키는 포인터만 기록한다.

## 9. 적용·비적용 조건

~~~yaml
applies_when: []
does_not_apply_when: []
supersedes: []
superseded_by: []
~~~

## 10. 승격 원칙

1. 동일 패턴 3회는 자동 승격 조건이 아니라 Promotion Review 시작 조건이다.
2. 승격 전 Evidence·적용 범위·반례·다른 프로젝트 재사용 가능성을 확인한다.
3. 프로젝트 한정 조건은 전역 Knowledge로 승격하지 않는다.
4. 실행 결과 전체가 아니라 재사용 가능한 판단만 추출한다.

## 10-1. 확장 관계어 (2026-09-12 신설)

[[ontology]] §3의 관계어 4종(part_of·has_part·depends_on·related)은 개념·설계·지식 문서의 그래프용이다. 규칙·평가 문서는 아래 확장 관계어를 추가로 쓸 수 있다. 확장 관계어는 순환·쌍방 기록 규칙의 대상이 아니다.

| 관계어 | 의미 | 쓰는 문서 |
|---|---|---|
| governed_by | 이 문서가 따르는 상위 규칙 | rule·evidence·output |
| applies_to | 이 규칙이 적용되는 폴더(id가 아니라 폴더명) | rule |
| supersedes / superseded_by | 대체 관계 (§9) | 전체 |
| evaluates | 이 평가 기록이 검수한 대상 문서들 | semantic_role=evaluation (baseline·evidence) |

## 11. 최소 검수 체크리스트

- [ ] semantic_role이 실제 책임과 일치하는가?
- [ ] scope가 지나치게 넓지 않은가?
- [ ] authority를 추정하지 않았는가?
- [ ] Source 포인터가 원본을 가리키는가?
- [ ] freshness 또는 다음 검토 시점이 필요한가?
- [ ] 프로젝트 Context가 공통 Knowledge에 섞이지 않았는가?
- [ ] 민감정보를 복사하지 않았는가?
- [ ] 대체 관계가 있으면 supersedes를 기록했는가?

---

Document Version: 1.1 (2026-09-12: authority verified·status hold·확장 관계어 §10-1 추가 — 전체 lint 8건 근거, owner 결정)  
Review Status: confirmed  
Next Review: 드론 안내문 파일럿 종료 후

