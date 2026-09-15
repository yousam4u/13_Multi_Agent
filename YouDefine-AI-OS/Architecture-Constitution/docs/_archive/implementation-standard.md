────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Archived · former document

Implementation Standard (former Part 8)

by You쌤융합교육원
────────────────────────────────────────────

> 🗄️ **Archived** — 이 문서는 새 번호 체계(01–50, 부록 A–J)에 편입되지 않아 보관 처리되었습니다. 내용은 원본 그대로 보존됩니다.

# 1. Objective

본 문서는 Hermes AI Operating System을 실제 프로젝트로 구현하기 위한
표준 디렉터리 구조와 파일 규격을 정의한다.

---

# 2. Repository Structure

```text
yousam-ai-company/
├── constitution/
├── agents/
├── workflows/
├── prompts/
├── memory/
├── mcp/
├── projects/
├── docs/
├── scripts/
├── tests/
├── config/
├── assets/
└── README.md
```

---

# 3. agents/

```text
agents/
├── business_pm/
├── production/
├── engineering/
└── operations/
```

각 Agent는 동일한 구조를 사용한다.

```text
문장쌤/
├── agent.md
├── prompt.md
├── skills.md
├── examples/
├── tests/
└── changelog.md
```

---

# 4. agent.md Standard

필수 항목

- Identity
- Mission
- Responsibilities
- Inputs
- Outputs
- Capabilities
- Constraints
- Escalation Rules
- Memory Access
- MCP Access
- Success Metrics
- Version History

---

# 5. workflow.md Standard

필수 항목

- Workflow ID
- Trigger
- Preconditions
- Steps
- Decision Points
- Review Gates
- Outputs
- Memory Checkpoints
- Failure Handling

---

# 6. project.md Standard

필수 항목

- Project Overview
- Goals
- Scope
- Stakeholders
- Timeline
- Deliverables
- Risks
- Decisions
- References

---

# 7. memory.md Standard

필수 항목

- Knowledge Summary
- Reusable Assets
- Lessons Learned
- Open Questions
- Related Documents
- Promotion Status

---

# 8. README.md Standard

- Purpose
- Quick Start
- Architecture
- Folder Guide
- Dependencies
- Commands
- Contribution Guide
- License

---

# 9. Naming Convention

Projects:
PRJ-0001

Agents:
AG-0001

Workflows:
WF-0001

Documents:
DOC-0001

Memory:
MEM-0001

Prompts:
PRM-0001

---

# 10. Version Policy

Constitution : SemVer

Agents : SemVer

Prompt : SemVer

Workflow : SemVer

Memory Schema : SemVer

---

# 11. Git Branch Strategy

main
release/*
develop
feature/*
hotfix/*

---

# 12. Testing Standard

Unit Test
Integration Test
Workflow Test
Prompt Test
Regression Test

---

# 13. Example Project

```text
projects/
└── drone-school/
    ├── project.md
    ├── docs/
    ├── workflows/
    ├── outputs/
    ├── memory/
    └── assets/
```

---

# 14. Implementation Checklist

- Constitution loaded
- Agent registered
- Workflow defined
- Prompt linked
- Memory connected
- MCP configured
- Tests passed
- Documentation complete

# Next Part

Part 9 defines Cost Optimization, Performance Engineering, caching, budgeting and operational KPIs.

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Archived
