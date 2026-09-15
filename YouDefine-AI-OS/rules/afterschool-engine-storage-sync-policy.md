---
id: rule-afterschool-engine-storage-sync
title: 방과후 엔진 저장·동기화 정책
type: rule
status: confirmed
version: 1.0
created: 2026-08-12
updated: 2026-08-12
owner: You쌤
semantic_role: procedure
scope: project
scope_id: afterschool-engine
authority: confirmed
freshness: current
source_refs:
  - ledger-afterschool-consolidation-20260731
  - akm-you-index
tags: [afterschool-engine, storage, sync, security, ssot]
---

# 방과후 엔진 저장·동기화 정책

## 1. 결정

방과후 엔진 전체를 Google Drive로 이동하지 않는다. 실행계와 정본계를 분리한다.

| 계층 | 표준 위치 | 책임 |
|---|---|---|
| 실행계 | `D:\Workspace\Projects\afterschool-engine` | FastAPI, 스케줄러, 텔레그램 리스너, 로컬 캐시, 실행 로그 |
| 템플릿 정본 | `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\afterschool` | 학교별 제출서류와 양식의 SSOT |
| 운영 지식 | `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\knowledge` | 재사용 지식과 프로젝트 지식 |
| 정책 | `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\rules` | 운영·검증·승격 규칙 |
| 기록 | `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\ledger` | Evidence, Knowledge Delta, 결정·실행 기록 |
| 산출물 | `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\outputs` | 외부 전달 가능한 최종 결과 |
| 코드 이력 | 비공개 Git 저장소 | 소스 버전, 변경 이력, 복구 지점 |

## 2. 동기화 원칙

1. 엔진은 G드라이브 정본을 실행 중 직접 수정하지 않는다.
2. 작업 시작 시 필요한 템플릿을 D드라이브 로컬 캐시로 내려받는다.
3. 복사 완료 후 파일 존재 여부, 크기와 가능한 경우 해시를 검증한다.
4. 생성 작업은 로컬 작업 디렉터리에서 수행한다.
5. 검증을 통과한 결과물만 G드라이브 `outputs`에 게시한다.
6. Evidence와 Knowledge Delta는 `ledger`에 기록한다.
7. 동기화 실패 시 오래된 캐시로 조용히 계속하지 않고 `HOLD`를 반환한다.

## 3. 권장 로컬 런타임 구조

```text
D:\Workspace\Projects\afterschool-engine
├─ core\
├─ dashboard\
├─ runtime\
│  ├─ template-cache\
│  ├─ work\
│  └─ quarantine\
├─ logs\
├─ tests\
├─ .env
└─ AGENTS.md
```

- `template-cache`: G 정본의 검증된 로컬 사본
- `work`: 생성 중인 임시 산출물
- `quarantine`: 검증 실패 또는 미확정 결과
- `logs`: 개인정보를 마스킹한 실행 로그

## 4. G드라이브에 올리지 않는 항목

- `.env`, API 키, 토큰, OAuth secret
- `.venv`, `node_modules`, `__pycache__`
- 실행 중 DB 파일과 잠금 파일
- 원본 학생 개인정보가 포함된 임시파일
- 디버그 덤프, 대용량 임시 로그
- Git 내부 폴더 `.git`

## 5. Source Packet

각 생성 작업은 최소한 다음 정보를 하나의 Source Packet으로 고정한다.

| 필드 | 필수 여부 |
|---|---|
| 학교·과목·반 | 필수 |
| 적용 기간 | 필수 |
| 일정·장소 | 필수 |
| 템플릿 ID 또는 상대 경로 | 필수 |
| Source 수정 시각 | 필수 |
| Source 해시 | 가능하면 필수 |
| authority | 필수 |
| freshness | 필수 |

## 6. 게시 게이트

| Risk Tier | 예시 | 요구 검증 |
|---|---|---|
| 1 | 내부 참고 초안 | 기본 형식 검사 |
| 2 | 학교 안내문·운영 문서 | Source 대조, Evidence, 1회 Correction Gate, Read-back |
| 3 | 개인정보·정산·공식 제출 | Tier 2 + 사람 승인 + 개인정보 점검 |

다음 중 하나라도 충족하면 결과를 게시하지 않고 `HOLD`한다.

- 최신 Source를 확인할 수 없음
- 템플릿 캐시 검증 실패
- 필수 필드 누락
- 미치환 태그 존재
- 다른 학교의 Context 혼입
- Risk Tier 3 사람 승인 없음

## 7. HOLD 규격

```yaml
verdict: HOLD
reason: 중단 이유
missing_evidence: 필요한 근거
next_action: 재개 조건과 담당 작업
```

## 8. 백업과 복구

- 코드: Git 커밋과 태그로 복구한다.
- 운영 설정: 비밀정보를 제외한 설정 예제를 Git에 둔다.
- 템플릿: G드라이브 정본과 버전 메타데이터로 복구한다.
- 결과물: 월별 `outputs`와 Evidence를 함께 보관한다.
- 주요 배포 전: 로컬 설정·DB의 안전한 백업을 생성하고 복구 시험 결과를 기록한다.

## 9. 금지 사항

- G드라이브에서 `.venv` 또는 패키지 폴더를 직접 실행하지 않는다.
- G 정본 템플릿을 생성 과정에서 덮어쓰지 않는다.
- Source가 없는 사실을 일반 관행이라는 이유로 추가하지 않는다.
- 실행 로그에 학생 이름·연락처·토큰을 평문으로 남기지 않는다.
- 검증 실패 결과를 정상 출력 폴더에 저장하지 않는다.

## 10. 적용 상태

| 항목 | 상태 |
|---|---|
| G/D 역할 분리 결정 | 적용 |
| G 정책 문서화 | 적용 |
| Source·Evidence·Delta 템플릿 | 적용 |
| D 로컬 캐시 구조 | 적용 대기 |
| 동기화 검증 코드 | 적용 대기 |
| 게시·HOLD 게이트 코드 | 적용 대기 |
| 비공개 Git 원격 확인 | 확인 필요 |

