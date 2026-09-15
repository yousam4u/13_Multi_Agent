────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 02 · Implementation

Document 25 · Starter Kit

by You쌤융합교육원
────────────────────────────────────────────

---

# 1. Purpose

AIOS Starter Kit은 YouDefine AI Operating System을 가장 빠르게 구축할 수 있는
표준 프로젝트 템플릿이다.

목표
- 5분 안에 실행 가능
- 표준 구조 제공
- Agent 추가 용이
- Workflow 추가 용이
- MCP 확장 가능

---

# 2. Starter Repository

```text
YouDefine-AIOS/
├── constitution/
├── agents/
├── workflows/
├── prompts/
├── memory/
├── mcp/
├── sdk/
├── runtime/
├── config/
├── docs/
├── examples/
├── scripts/
├── tests/
├── docker/
├── .github/
├── README.md
├── pyproject.toml
├── docker-compose.yml
└── .env.example
```

---

# 3. Runtime

```text
runtime/
├── workflow_engine.py
├── model_router.py
├── prompt_compiler.py
├── context_engine.py
├── memory_manager.py
├── mcp_gateway.py
├── event_bus.py
└── agent_runtime.py
```

---

# 4. SDK

```text
sdk/
├── agent-sdk/
├── workflow-sdk/
├── prompt-sdk/
├── memory-sdk/
├── mcp-sdk/
└── router-sdk/
```

---

# 5. Agent Package

모든 Agent는 다음 구조를 따른다.

```text
agent.md
prompt.md
skills.md
tests/
examples/
```

---

# 6. Configuration

- router.yaml
- workflow.yaml
- memory.yaml
- prompt.yaml
- mcp.yaml
- security.yaml
- observability.yaml

---

# 7. Runtime Startup

System Boot
→ Load Constitution
→ Load Config
→ Load Agent Registry
→ Load Workflow Registry
→ Load Memory
→ Initialize MCP
→ Start Runtime

---

# 8. CLI

- yd init
- yd run
- yd workflow run
- yd agent list
- yd memory search
- yd router inspect
- yd doctor
- yd version

---

# 9. Health Check

- Constitution
- Agent Registry
- Workflow Registry
- Prompt Registry
- Memory
- MCP
- Router
- Runtime

---

# 10. Sample Projects

- blog_generation
- ebook
- drone_class
- parent_notice
- youtube_short

---

# 11. Testing

- Unit
- Integration
- Workflow
- Prompt
- Regression
- Performance

---

# 12. Success Criteria

- 5분 안에 실행
- 10분 안에 Agent 추가
- 15분 안에 Workflow 추가
- 30분 안에 MCP 연결
- 60분 안에 첫 프로젝트 실행

---

Next Volume: Volume 16 — Reference Implementation

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
