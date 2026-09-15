────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 01 · Foundation

Document 08 · MCP Architecture

by You쌤융합교육원
────────────────────────────────────────────

# 1. Purpose

MCP(Model Context Protocol)는 Hermes AI Operating System과
외부 시스템을 연결하는 표준 인터페이스이다.

Agent는 외부 시스템을 직접 호출하지 않는다.
모든 연결은 MCP를 통해 수행된다.

---

# 2. Core Principles

1. Connector Isolation
2. Provider Independence
3. Least Privilege
4. Auditability
5. Extensibility

---

# 3. Architecture

User
 ↓
Hermes OS
 ↓
Workflow Engine
 ↓
MCP Gateway
 ├── Filesystem MCP
 ├── GitHub MCP
 ├── Notion MCP
 ├── Slack MCP
 ├── Google Workspace MCP
 ├── n8n MCP
 ├── Claude Code MCP
 ├── Codex MCP
 └── Gemini CLI MCP

---

# 4. Connector Responsibilities

| MCP | Responsibility |
|-----|----------------|
| Filesystem | Read/Write local files |
| GitHub | Repository, PR, Issue |
| Notion | Knowledge Base |
| Slack | Notifications & Collaboration |
| Google Workspace | Docs, Drive, Calendar, Gmail |
| n8n | Workflow Automation |
| Claude Code | Code Review & Refactoring |
| Codex | Coding & Implementation |
| Gemini CLI | Research & Analysis |

---

# 5. MCP Lifecycle

Request
→ Authorization
→ Validation
→ Execute
→ Verify
→ Return Result
→ Audit Log

---

# 6. Security Policy

- API Keys stored in Secret Manager
- OAuth preferred where supported
- No secrets inside prompts
- Read-only connectors by default
- Explicit approval for write actions

---

# 7. Directory Structure

mcp/
├── configs/
├── connectors/
├── adapters/
├── credentials/
├── logs/
└── tests/

---

# 8. mcp.yaml

```yaml
connectors:
  github:
    enabled: true
    permission: read_write

  notion:
    enabled: true
    permission: read_write

  slack:
    enabled: true
    permission: write

  filesystem:
    enabled: true
    permission: read_write
```

# 9. Connector Contract

Required fields:
- id
- name
- version
- permissions
- authentication
- timeout
- retry_policy

---

# 10. Failure Handling

Timeout
→ Retry

Retry Failed
→ Alternate Connector

Authentication Failed
→ Refresh Credentials

Permanent Failure
→ Human Approval

---

# 11. Audit Logging

Every MCP execution records:
- Timestamp
- Agent
- Workflow
- Connector
- Action
- Result
- Duration

---

# 12. Extension Standard

New connectors must provide:
- Metadata
- Health Check
- Authentication
- Permission Model
- Error Mapping
- Test Suite

# Next Part

Part 7 defines Prompt Architecture:
- System Prompt
- Role Prompt
- Task Prompt
- Review Prompt
- Memory Prompt
- Prompt Versioning

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
