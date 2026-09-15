────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 02 · Implementation

Document 11 · Agent Specification

by You쌤융합교육원
────────────────────────────────────────────

# 1. Purpose

본 문서는 모든 Agent가 따라야 하는 공통 규격(SDK)을 정의한다.
모든 Agent는 동일한 생명주기, 인터페이스, 품질 기준을 따른다.

---

# 2. Standard Agent Lifecycle

Register
→ Load Prompt
→ Load Memory
→ Execute
→ Self Check
→ Peer Review
→ Store Memory
→ Complete

---

# 3. Mandatory Sections (agent.md)

```text
Identity
Mission
Vision
Responsibilities
Inputs
Outputs
Capabilities
Constraints
Workflow Integration
Memory Access
MCP Permissions
Escalation Rules
Quality Checklist
KPIs
Test Cases
Version History
```

---

# 4. Input Contract

Every Agent must declare:

- Accepted input formats
- Required context
- Required memory
- Expected workflow state
- Required permissions

---

# 5. Output Contract

Every Agent outputs:

- Primary Artifact
- Metadata
- Confidence Score
- Review Status
- Memory Recommendation

---

# 6. Memory Permissions

| Memory Layer | Access |
|--------------|--------|
| Working | Read/Write |
| Session | Read |
| Project | Read/Write |
| Knowledge | Read |
| Archive | Read |

Knowledge Memory requires promotion workflow.

---

# 7. MCP Permissions

Default:
- Filesystem (R/W)
- GitHub (Role based)
- Notion (Role based)
- Slack (Notify only)

No Agent has Admin permission by default.

---

# 8. Quality Checklist

□ Output complete
□ Acceptance criteria met
□ No duplicated content
□ References preserved
□ Ready for review

---

# 9. KPI

- Completion Rate
- Review Pass Rate
- Rework Rate
- Average Latency
- Reuse Rate

---

# 10. Agent Categories

Business PM
Production
Engineering
Operations

Each category inherits this specification.

---

# 11. Inheritance Model

Constitution
 ↓
Organization
 ↓
Agent SDK
 ↓
Individual Agent
 ↓
Workflow
 ↓
Execution

---

# 12. Next Volumes

Volume 2
- Business PM Agents

Volume 3
- Production Agents

Volume 4
- Engineering Agents

Volume 5
- Operations Agents

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
