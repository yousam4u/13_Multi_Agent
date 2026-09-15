────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 02 · Implementation

Document 23 · Starter Repository

by You쌤융합교육원
────────────────────────────────────────────

# 1. Purpose

본 문서는 YouDefine AI Operating System의 표준 프로젝트 구조와
Starter Repository 구성을 정의한다.

---

# 2. Repository Structure

```text
YouDefine-AIOS/
├── constitution/
├── agents/
├── workflows/
├── prompts/
├── memory/
├── mcp/
├── sdk/
├── config/
├── docs/
├── examples/
├── scripts/
├── tests/
├── assets/
├── .github/
├── docker/
├── .env.example
├── docker-compose.yml
└── README.md
```

---

# 3. Required Configuration

config/
- router.yaml
- workflow.yaml
- memory.yaml
- prompt.yaml
- mcp.yaml
- security.yaml
- observability.yaml

---

# 4. Agent Template

Each Agent directory:

```text
agents/
└── writer/
    ├── agent.md
    ├── prompt.md
    ├── workflow.md
    ├── skills.md
    ├── tests/
    └── changelog.md
```

---

# 5. Workflow Template

```yaml
workflow:
  id: WF-0001
  version: 1.0.0
  trigger: manual
  planner: 프로젝트쌤
  reviewer: 체크쌤
```

---

# 6. SDK Structure

sdk/
├── agent-sdk/
├── workflow-sdk/
├── prompt-sdk/
├── memory-sdk/
├── mcp-sdk/
└── router-sdk/

---

# 7. GitHub Standards

Default Branch:
- main

Working Branches:
- develop
- feature/*
- release/*
- hotfix/*

Required:
- Pull Request
- Code Review
- CI Checks

---

# 8. Documentation

docs/
├── architecture/
├── decisions/
├── runbooks/
├── onboarding/
└── api/

---

# 9. Test Structure

tests/
├── unit/
├── integration/
├── workflow/
├── prompts/
└── regression/

---

# 10. Starter Checklist

□ Repository created
□ Constitution added
□ Config initialized
□ Agents registered
□ Workflow loaded
□ MCP configured
□ Tests enabled
□ CI configured

---

# Next Volume

Volume 14 — Developer Guide & Onboarding

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
