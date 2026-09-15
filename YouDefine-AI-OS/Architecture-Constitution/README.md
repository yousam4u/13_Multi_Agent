────────────────────────────────────────────

# YouDefine

## AI Operating System

### Architecture Constitution

Version 1.0

Master Index · README

by You쌤융합교육원
────────────────────────────────────────────

이 저장소는 **YouDefine AI Operating System(AIOS)**의 공식 설계 문서(Architecture Constitution v1.0)이다. 전체 문서는 4개 Section과 Appendices로 구성되며, 모든 문서는 동일한 공식 Header/Footer 규격을 사용한다.

상태 표기: ✅ 확정 · 📝 초안(본문 있음) · 🚧 골격(본문 예정) · 🗄️ 보관

---

## 문서 지도

### Section 01 · Foundation

_AIOS의 철학_

| # | 문서 | 상태 | 설명 |
|---|---|---|
| 01 | [Vision](docs/foundation/01-vision.md) | 📝 | 사람과 협업하는 AI OS(Hermes) 구축 비전과 4가지 핵심 미션 |
| 02 | [Philosophy](docs/foundation/02-philosophy.md) | 📝 | "Human decides, AI executes" 원칙과 7가지 아키텍처 설계 철학 |
| 03 | [Golden Rules](docs/foundation/03-golden-rules.md) | 📝 | 10대 황금률 · 의사결정 권한 체계 · Quality Gate · 버전 정책 |
| 04 | [Organization](docs/foundation/04-organization.md) | 📝 | Business PM / Production / Engineering / Operations 4개 조직 구조와 역할·에스컬레이션 매트릭스 |
| 05 | [Workflow](docs/foundation/05-workflow.md) | 📝 | Request→Archive 9단계 실행 흐름 · 상태 머신 · 워크플로우 유형 · Mermaid 다이어그램 |
| 06 | [Model Router](docs/foundation/06-model-router.md) | 📝 | Agent별 기본 모델·에스컬레이션 매핑, L1~L4 복잡도 기반 라우팅·폴백·비용 정책 |
| 07 | [Memory Architecture](docs/foundation/07-memory-architecture.md) | 📝 | Working/Session/Project/Knowledge/Vector/Archive 6계층 메모리 구조와 라이프사이클·거버넌스 |
| 08 | [MCP Architecture](docs/foundation/08-mcp-architecture.md) | 📝 | 외부 시스템 연결 표준(MCP Gateway) 아키텍처 · 9종 커넥터 · 보안 정책 · 감사 로그 |
| 09 | [Prompt Architecture](docs/foundation/09-prompt-architecture.md) | 📝 | System→Role→Workflow→Task→Memory 6계층 프롬프트 스택 · 버전 관리 · Anti-Pattern |
| 10 | [Roadmap](docs/foundation/10-roadmap.md) | 📝 | v0.1→v3.0 5단계 버전 로드맵 · 교육 플랫폼 계획 · AI 거버넌스 원칙 |

### Section 02 · Implementation

_실제 구현 규격_

| # | 문서 | 상태 | 설명 |
|---|---|---|
| 11 | [Agent Specification](docs/implementation/11-agent-specification.md) | 📝 | 모든 Agent 공통 생명주기·입출력 계약·메모리 권한·KPI 표준 SDK 정의 |
| 12 | [Business PM](docs/implementation/12-business-pm.md) | 📝 | 방과후쌤·드론쌤·AI교육쌤·출판쌤·프로젝트쌤 5개 PM Agent 역할·KPI·에스컬레이션 규칙 |
| 13 | [Production](docs/implementation/13-production.md) | 📝 | 콘텐츠쌤·문장쌤·픽셀쌤·프레임쌤·음성쌤·번역쌤 6개 Specialist Agent 미션과 산출물 계약 |
| 14 | [Engineering](docs/implementation/14-engineering.md) | 📝 | 랩쌤(개발)·자동화쌤·데이터쌤 3개 Engineering Agent 역할·도구·KPI와 코드 표준 |
| 15 | [Operations](docs/implementation/15-operations.md) | 📝 | 체크쌤(QA)·홍보쌤·메모리쌤·운영쌤 4개 Ops Agent · Quality Gate 흐름 · 장애 등급 정의 |
| 16 | [Prompt Compiler](docs/implementation/16-prompt-compiler.md) | 📝 | 정책·역할·메모리·워크플로우를 단일 프롬프트로 컴파일하는 엔진 설계 · 토큰 예산 정책 |
| 17 | [Workflow DSL](docs/implementation/17-workflow-dsl.md) | 📝 | YAML 기반 선언형 Workflow DSL 사양 · Step 유형 · 재시도·롤백·이벤트 모델 예시 포함 |
| 18 | [Memory Graph](docs/implementation/18-memory-graph.md) | 📝 | 프로젝트·문서·Agent·Workflow를 연결하는 Knowledge Graph 엔티티·관계·검색 전략 |
| 19 | [MCP SDK](docs/implementation/19-mcp-sdk.md) | 📝 | Connector 표준 인터페이스(initialize/execute/audit) · OAuth2/API Key 인증 · 권한 레벨 |
| 20 | [Security](docs/implementation/20-security.md) | 📝 | Zero Trust 보안 원칙 · RBAC 매트릭스 · 비밀 관리 · 장애 등급별 대응 · RPO/RTO 목표 |
| 21 | [Agent Communication Protocol](docs/implementation/21-agent-communication-protocol.md) | 📝 | Agent 간 메시지 표준(ACP) · 메시지 유형·상태 코드·감사 요건 · 에이전트 직접 호출 금지 |
| 22 | [Reference Architecture](docs/implementation/22-reference-architecture.md) | 📝 | 7계층 아키텍처 · 핵심 컴포넌트 역할표 · 배포 토폴로지 · 보안 경계 · Observability |
| 23 | [Starter Repository](docs/implementation/23-starter-repository.md) | 📝 | 표준 프로젝트 폴더 구조 · Agent·Workflow 템플릿 · GitHub 브랜치 전략 · 시작 체크리스트 |
| 24 | [Developer Guide](docs/implementation/24-developer-guide.md) | 📝 | 개발 환경 세팅 · Agent·Workflow·MCP 추가 절차 · 테스트 전략 · 5일 온보딩 타임라인 |
| 25 | [Starter Kit](docs/implementation/25-starter-kit.md) | 📝 | 5분 실행 목표의 AIOS 프로젝트 템플릿 · runtime/ SDK/ CLI 구조 · 샘플 프로젝트 5종 |
| 26 | [Reference Implementation](docs/implementation/26-reference-implementation.md) | 📝 | Constitution을 실제 코드로 구현하는 레퍼런스 블루프린트 · 런타임 부팅 순서 · REST API |
| 27 | [SDK Specification](docs/implementation/27-sdk-specification.md) | 📝 | Agent/Workflow/Prompt/Memory/Router/MCP 6개 SDK 모듈 인터페이스·버전 정책·확장 규칙 |
| 28 | [Runtime Engine](docs/implementation/28-runtime-engine.md) | 📝 | AIOS 실행 커널 설계 · Scheduler·EventBus·Retry·Rollback 엔진 · 성능 목표(≤1s 시작) |
| 29 | [CLI](docs/implementation/29-cli.md) | 📝 | `yd` CLI 전체 명령 체계 · Workflow/Agent/Memory/MCP 제어 · 디버그·진단 도구 |
| 30 | [Enterprise Deployment & DevOps](docs/implementation/30-enterprise-deployment.md) | 📝 | CI/CD 파이프라인 표준 · 4단계 환경 전략 · 컨테이너·인프라 스펙 · Blue/Green 배포 |

### Section 03 · Developer

| # | 문서 | 상태 | 설명 |
|---|---|---|
| 31 | [Coding Standard](docs/developer/31-coding-standard.md) | 🚧 | 코드 스타일·네이밍·리뷰 가이드라인 정의 예정 |
| 32 | [Project Structure](docs/developer/32-project-structure.md) | 🚧 | 레포지토리 표준 디렉터리 구조 상세 설명 예정 |
| 33 | [Agent SDK Guide](docs/developer/33-agent-sdk-guide.md) | 🚧 | Agent SDK 실전 활용법 및 코드 구현 예제 |
| 34 | [Workflow SDK Guide](docs/developer/34-workflow-sdk-guide.md) | 🚧 | Workflow API 및 개발 패턴 작성 가이드 |
| 35 | [Prompt SDK Guide](docs/developer/35-prompt-sdk-guide.md) | 🚧 | Prompt SDK 주입 및 커스터마이징 가이드 |
| 36 | [Memory SDK Guide](docs/developer/36-memory-sdk-guide.md) | 🚧 | 메모리 저장·검색 및 승격 API 가이드 |
| 37 | [MCP SDK Guide](docs/developer/37-mcp-sdk-guide.md) | 🚧 | MCP 커넥터 개발 및 등록 프로세스 가이드 |
| 38 | [Testing Guide](docs/developer/38-testing-guide.md) | 🚧 | 시스템 단위·통합 및 워크플로우 테스트 전략 |
| 39 | [Deployment Guide](docs/developer/39-deployment-guide.md) | 🚧 | 환경별 배포 절차 및 설정 방법 가이드 |
| 40 | [Contribution Guide](docs/developer/40-contribution-guide.md) | 🚧 | 오픈소스 기여 절차 및 리뷰 규칙 정의 |

### Section 04 · Enterprise

| # | 문서 | 상태 | 설명 |
|---|---|---|
| 41 | [Operations Handbook](docs/enterprise/41-operations-handbook.md) | 🚧 | 운영 팀 정책·절차·체크리스트 핸드북 작성 예정 |
| 42 | [Security Handbook](docs/enterprise/42-security-handbook.md) | 🚧 | 보안 정책·위협 모델·대응 방안 핸드북 작성 예정 |
| 43 | [Governance Handbook](docs/enterprise/43-governance-handbook.md) | 🚧 | 조직 거버넌스·의사결정 프로세스 핸드북 작성 예정 |
| 44 | [Incident Runbook](docs/enterprise/44-incident-runbook.md) | 🚧 | 사고 등급별 대응 단계·책임자 실행 매뉴얼 작성 예정 |
| 45 | [Monitoring Guide](docs/enterprise/45-monitoring-guide.md) | 🚧 | 시스템 모니터링 지표·도구·알림 설정 가이드 작성 예정 |
| 46 | [Release Management](docs/enterprise/46-release-management.md) | 🚧 | 릴리즈 주기·버전 관리·배포 절차 가이드 작성 예정 |
| 47 | [Architecture Decision Records (ADR)](docs/enterprise/47-architecture-decision-records.md) | 🚧 | 주요 설계 결정 및 근거를 기록한 ADR 목록 작성 예정 |
| 48 | [AI Ethics](docs/enterprise/48-ai-ethics.md) | 🚧 | AI 윤리 원칙·책임·준수 기준 작성 예정 |
| 49 | [Data Governance](docs/enterprise/49-data-governance.md) | 🚧 | 데이터 관리 정책·품질·보안 기준 작성 예정 |
| 50 | [Future Vision 2030](docs/enterprise/50-future-vision-2030.md) | 🚧 | 2030년 AIOS 중장기 발전 비전 작성 예정 |

### Appendices

| # | 문서 | 상태 | 설명 |
|---|---|---|
| A | [Glossary](docs/appendices/appendix-a-glossary.md) | 🚧 | Hermes·Agent·MCP 등 AIOS 핵심 용어 정의집 작성 예정 |
| B | [Naming Convention](docs/appendices/appendix-b-naming-convention.md) | 🚧 | 파일·디렉터리·코드 네이밍 규칙 레퍼런스 작성 예정 |
| C | [Directory Standard](docs/appendices/appendix-c-directory-standard.md) | 🚧 | 레포지토리 표준 디렉터리 구조 정의 작성 예정 |
| D | [Agent Template](docs/appendices/appendix-d-agent-template.md) | 🚧 | 신규 Agent 작성용 agent.md 표준 템플릿 작성 예정 |
| E | [Workflow Template](docs/appendices/appendix-e-workflow-template.md) | 🚧 | 신규 Workflow 작성용 workflow.yaml 표준 템플릿 작성 예정 |
| F | [Prompt Template](docs/appendices/appendix-f-prompt-template.md) | 🚧 | 프롬프트 레이어별 표준 작성 템플릿 예시 작성 예정 |
| G | [Configuration Reference](docs/appendices/appendix-g-configuration-reference.md) | 🚧 | router/memory/mcp.yaml 등 전체 설정 옵션 레퍼런스 작성 예정 |
| H | [YAML Examples](docs/appendices/appendix-h-yaml-examples.md) | 🚧 | 워크플로우·에이전트·메모리 설정 YAML 예시 모음 작성 예정 |
| I | [Mermaid Library](docs/appendices/appendix-i-mermaid-library.md) | 🚧 | 문서 내 다이어그램 작성용 Mermaid 코드 라이브러리 작성 예정 |
| J | [Reference Projects](docs/appendices/appendix-j-reference-projects.md) | 🚧 | blog·ebook·drone 등 AIOS 실전 구현 사례 프로젝트 목록 작성 예정 |

### 🗄️ Archived

_새 번호 체계에 편입되지 않은 기존 문서 (보관)_

| 문서 | 원래 위치 | 상태 |
| --- | --- | --- |
| [Implementation Standard](docs/_archive/implementation-standard.md) | former Part 8 | 🗄️ |
| [Cost Optimization & Performance](docs/_archive/cost-optimization.md) | former Part 9 | 🗄️ |
| [Master Constitution Integration](docs/_archive/master-constitution-integration.md) | former Volume 21 | 🗄️ |

---

## 버전 정책

| 버전 | 의미 |
| --- | --- |
| 0.1 | Draft |
| 0.5 | Internal Review |
| 0.9 | Release Candidate |
| 1.0 | Official Release |
| 1.1 | Feature Update |
| 2.0 | Major Architecture Revision |

## 문서 네이밍 규칙

모든 문서 파일명은 아래 규칙을 따른다.

- 두 자리 번호 (`01`, `18`, `50`)
- 소문자 (lowercase)
- kebab-case (`-`로 단어 연결)
- 확장자 `.md`

예: `01-vision.md` · `18-memory-graph.md` · `29-cli.md` · `50-future-vision-2030.md`

## 폴더 구조

```
Architecture-Constitution/
├── README.md
└── docs/
    ├── foundation/      # 01–10
    ├── implementation/  # 11–30
    ├── developer/       # 31–40
    ├── enterprise/      # 41–50
    ├── appendices/      # A–J
    ├── _archive/        # 보관 문서
    ├── images/
    ├── diagrams/
    ├── templates/
    └── assets/
```

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
