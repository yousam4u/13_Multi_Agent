# You쌤 업무자동화 에이전트 현황

점검일: 2026-08-23

## 1. 조사 범위

- 중앙 역할 에이전트: `G:\내 드라이브\10_Agent_Team\yousam_agents\agents`
- 운영 봇 정본: `G:\내 드라이브\10_Agent_Team\yousam_agents\bots`
- Codex 전문 에이전트: `C:\Users\NAOS-02\.codex\agents`
- 현재 실행 상태: PM2 프로세스 목록
- 현재 프로젝트: `G:\내 드라이브\13_Multi_Agent\YouDefine-AI-OS\apps\agent-test`

## 2. 요약

| 계층 | 수량 | 의미 | 현재 상태 |
| --- | ---: | --- | --- |
| You쌤 역할 에이전트 | 24 | 업무 책임과 인계 규칙을 정의한 `SOUL.md` | 24개 모두 필수 섹션 보유 |
| Codex 전문 에이전트 | 22 | 개발·분석·검증을 위한 Codex 실행 역할 | TOML 정의 설치됨 |
| 운영 기준 봇 | 6 | Slack·Telegram 등 사용자 접점 및 총괄 봇 | 정본 폴더 확인 |
| PM2 등록 프로세스 | 8 | 실제 실행 프로세스와 보조 작업 | 7개 online, 1개 waiting |
| 현재 프로젝트 로컬 정의 | 0 | 이 프로젝트만의 에이전트 정의 | 아직 없음 |

> 에이전트 정의 수와 실행 중인 봇 수는 같은 개념이 아니다. `SOUL.md`는 업무 역할 계약이고, 봇은 사용자 접점이며, PM2 프로세스에는 동기화·인계 같은 보조 작업도 포함된다.

## 3. You쌤 역할 에이전트 24개

### 총괄·전략·품질

| 내부 ID | 표시명 | 핵심 역할 |
| --- | --- | --- |
| `orchestrator` | 총괄샘 | 요청 분류, 담당 배정, 인계 및 완료 통제 |
| `strategy_planner` | 전략샘 | 비전, 목표, KPI, 로드맵 설계 |
| `kpi_auditor` | 성과감사샘 | KPI와 성과 증거 점검 |
| `reviewer` | 검수샘 | 결과물 품질 및 완료 기준 검수 |
| `archivist` | 기록샘 | 기록, 색인, 이력 관리 |
| `data_analyst` | 분석샘 | 데이터 분석과 근거 도출 |
| `process_improver` | 개선샘 | 반복 업무와 절차 개선 |
| `automation_engineer` | 자동화샘 | 자동화 흐름과 실행 시스템 구현 |

### 학교·행정·수업

| 내부 ID | 표시명 | 핵심 역할 |
| --- | --- | --- |
| `school_rules` | 학교규칙샘 | 학교별 규칙과 예외 관리 |
| `template_manager` | 템플릿샘 | 공식 서식과 템플릿 관리 |
| `document_builder` | 서류생성샘 | 학교·업무 문서 생성 |
| `settlement_checker` | 정산샘 | 정산 자료와 계산 검증 |
| `classroom_ops` | 교실샘 | 교실 및 수업 운영 지원 |
| `attendance_manager` | 출결샘 | 출석·결석·보강 기록 관리 |
| `curriculum_designer` | 교육과정샘 | 차시, 목표, 활동, 평가 설계 |

### 콘텐츠 제작

| 내부 ID | 표시명 | 핵심 역할 |
| --- | --- | --- |
| `humanities_curator` | 인문샘 | 인문 자료 선별과 맥락 구성 |
| `story_architect` | 이야기샘 | 이야기 구조와 서사 설계 |
| `visual_prompt_designer` | 그림샘 | 이미지 프롬프트와 시각 방향 설계 |
| `style_editor` | 윤문샘 | 문장과 표현 다듬기 |
| `voice_director` | 음성샘 | 음성 연출과 낭독 지침 |
| `sound_engineer` | 사운드샘 | 음향 구성과 품질 관리 |
| `video_director` | 영상샘 | 영상 기획과 장면 연출 |
| `post_producer` | 편집샘 | 후반 편집과 최종본 구성 |
| `avatar_producer` | 아바타샘 | 아바타 콘텐츠 제작 |

### 정의 품질 검사

24개 `SOUL.md` 모두 다음 항목을 포함한다.

- 정체성
- 담당 범위
- 주요 산출물
- 인계 규칙
- 실행 운영 세부 가이드
- AI 시대 교육철학
- 공통 운영 규칙

따라서 지금 단계에서 역할 에이전트를 새로 대량 생성하기보다, 실제 업무 흐름에 연결하는 작업이 우선이다.

## 4. Codex 전문 에이전트 22개

### 탐색·기획·설계

- `explore`, `analyst`, `planner`, `architect`

### 구현·문서·디자인

- `executor`, `team-executor`, `designer`, `writer`

### 진단·검증·리뷰

- `debugger`, `test-engineer`, `verifier`, `code-reviewer`, `code-simplifier`, `critic`

### 전문 조사·운영

- `researcher`, `dependency-expert`, `git-master`, `vision`

### 고급 요구사항 검토

- `prometheus-strict-metis`, `prometheus-strict-momus`, `prometheus-strict-oracle`, `scholastic`

이 계층은 You쌤 업무 역할을 대체하지 않는다. 예를 들어 `자동화샘`이 업무 책임자라면, 실제 코드 구현에는 Codex의 `executor`, 검증에는 `verifier`를 조합하는 구조가 적절하다.

## 5. 운영 봇 정본

| 폴더 | 분류 | 용도 | 정리 의견 |
| --- | --- | --- | --- |
| `slack_jarvis` | 운영 | Slack 업무 접수·승인·보고 허브 | 유지 |
| `genesis_bot` | 운영 | YouDefine Genesis / OpenClaw 총괄 | 유지 |
| `volt_studio` | 운영 | 콘텐츠·영상·스튜디오 작업 | 유지 |
| `volt_lab` | 운영 | 실험·개발·오류 점검 | 유지 |
| `volt_class` | 운영 | 수업·클래스 운영 | 유지 |
| `volt_hermes` | 운영 후보 | Hermes 연계 Volt 구성 | 실제 사용 범위 확인 필요 |
| `hermes_main` | 과거/후보 | Hermes 기반 구성 | 현재 운영 여부 확인 필요 |
| `hermes-for-web-main` | 참고 | 과거 Hermes Web 자료 | 운영 봇에서 제외 |
| `yousam4u` | 확인 필요 | 별도 봇 구성 | 역할과 현재 사용 여부 확인 필요 |
| `volt-telegram-bot` | 중복 후보 | Volt Telegram 구성 | `volt_*` 3종과 경계 확인 필요 |
| `_shared` | 지원 | 공통 프롬프트·규칙·템플릿 | 봇 수에 포함하지 않음 |
| `_runtime_notes` | 지원 | 실행 경로·PM2·점검 기록 | 봇 수에 포함하지 않음 |

## 6. PM2 실제 실행 상태

점검 시점의 프로세스 상태:

| 프로세스 | 상태 | 분류 |
| --- | --- | --- |
| `yd_genesis_bot` | online | 총괄 봇 |
| `yd_genesis_handoff` | online | 인계 보조 프로세스 |
| `yd_slack_jarvis` | online | Slack 접점 봇 |
| `yd_vault_sync` | waiting | 예약형 동기화 프로세스 |
| `yd_volt_class` | online | 수업 봇 |
| `yd_volt_lab` | online | 개발·실험 봇 |
| `yd_volt_studio` | online | 콘텐츠 봇 |
| `youdefine_proactive_agent` | online | 선제 작업 에이전트 |

`yd_vault_sync`의 `waiting`은 예약 실행 방식일 수 있으므로 오류로 단정하지 않는다. 별도 로그와 PM2 설정을 확인해야 한다.

## 7. 중복과 혼동 후보

1. `reviewer`와 Codex `code-reviewer`는 이름은 비슷하지만 범위가 다르다.
   - `reviewer`: 업무 결과물 전반 검수
   - `code-reviewer`: 코드 품질 검토
2. `automation_engineer`와 Codex `executor`도 대체 관계가 아니다.
   - `automation_engineer`: 업무 자동화 책임과 운영 기준
   - `executor`: 코드 구현 수행 역할
3. `volt-telegram-bot`, `volt_hermes`, `volt_studio/lab/class`는 기능 경계를 추가 확인해야 한다.
4. `hermes_main`, `hermes-for-web-main`, `yousam4u`는 현재 운영 목록과 차이가 있어 보관·폐기·통합 판단이 필요하다.
5. `youdefine_proactive_agent`는 PM2에서 실행 중이지만 봇 정본 README의 운영 기준 목록에는 없다. 정본 문서 반영 여부를 점검해야 한다.

## 8. 권장 설치·정리 순서

### 1단계: 현행 운영 정본 확정

- 실제 사용 중인 접점: Slack, Telegram, 로컬 UI 구분
실제 사용 중인 접점: Slack, Telegram, 로컬 UI 구분- `youdefine_proactive_agent`의 소스 및 책임 위치 확인

### 2단계: 업무자동화 최소 팀 구성

처음부터 24개를 모두 실행형으로 만들지 않고 다음 6개를 핵심 팀으로 연결한다.

1. 총괄샘 `orchestrator`
2. 자동화샘 `automation_engineer`
3. 분석샘 `data_analyst`
4. 서류생성샘 `document_builder`
5. 검수샘 `reviewer`
6. 기록샘 `archivist`

학교 업무가 주 대상이면 `school_rules`, `template_manager`, `attendance_manager`, `settlement_checker`를 다음 순서로 추가한다.

### 3단계: 실행 계약 통일

각 실행형 에이전트에 다음 공통 입력·출력 계약을 적용한다.

- 입력: 요청자, 업무 유형, 원본 위치, 마감, 승인 조건
- 처리: 분석, 담당 배정, 실행, 검수, 기록
- 출력: 결과 파일, 상태, 근거, 보류 사유, 다음 담당자
- 예외: 자료 부족, 중복, 개인정보, 승인 필요 상태
- 로그: 요청 ID, 처리 에이전트, 시작·종료 시각, 결과 위치

### 4단계: 대화형 접점 연결

- Slack Jarvis: 업무 접수·승인·상태 확인
- Genesis: 총괄 라우팅과 복합 요청
- Volt Class/Lab/Studio: 분야별 실행

## 9. 다음 점검 항목

- PM2 각 프로세스의 실제 스크립트 경로
- `youdefine_proactive_agent`의 정본 폴더
- `volt-telegram-bot`, `volt_hermes`, `hermes_main`, `yousam4u`의 현재 사용 여부
- 봇별 입력·출력·로그·실패 처리의 표준 준수 여부
- 운영 봇과 24개 역할 에이전트 간 라우팅 매핑

