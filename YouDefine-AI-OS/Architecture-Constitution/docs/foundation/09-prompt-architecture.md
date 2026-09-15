────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 01 · Foundation

Document 09 · Prompt Architecture

by You쌤융합교육원
────────────────────────────────────────────

# 1. Purpose

Prompt Architecture는 Hermes AI Operating System의 모든 Agent가
일관된 사고 방식과 실행 규칙을 따르도록 정의하는 표준이다.

Prompt는 역할(Role), 작업(Task), 워크플로(Workflow), 메모리(Memory)를
조합하여 생성된다.

---

# 2. Prompt Design Principles

1. Role Before Model
2. Context Before Generation
3. Memory Before Creation
4. Workflow Driven
5. Version Controlled
6. Reusable by Design

---

# 3. Prompt Stack

System Prompt
    ↓
Organization Prompt
    ↓
Role Prompt
    ↓
Workflow Prompt
    ↓
Task Prompt
    ↓
Memory Context
    ↓
User Request

---

# 4. Prompt Layers

## System Prompt
- Company Constitution
- Global Policies
- Safety Rules

## Organization Prompt
- Business Unit
- Department Rules

## Role Prompt
- Agent Identity
- Responsibilities
- Capabilities
- Constraints

## Workflow Prompt
- Current Workflow
- State
- Dependencies

## Task Prompt
- Goal
- Inputs
- Outputs
- Acceptance Criteria

## Memory Prompt
- Project Knowledge
- Similar Outputs
- Templates
- Previous Decisions

---

# 5. Prompt Lifecycle

Initialize
→ Load Constitution
→ Load Agent
→ Load Workflow
→ Load Memory
→ Merge Context
→ Execute
→ Store

---

# 6. Prompt Composition

final_prompt =
  system
+ organization
+ role
+ workflow
+ memory
+ task
+ user_request

---

# 7. Prompt Versioning

Major
- Breaking Changes

Minor
- Capability Update

Patch
- Bug Fix

Example:

prompt_version: 1.2.3

---

# 8. prompt.yaml

```yaml
prompt:
  system: constitution.md
  organization: business_pm.md
  role: writer.md
  workflow: workflow_blog.md
  memory: project_memory.md
  task: task.md
```

---

# 9. agent.md Relationship

agent.md defines:
- Identity
- Responsibilities
- Skills
- Constraints

Prompt Engine loads agent.md automatically
before task execution.

---

# 10. Quality Checklist

Before execution:

✓ Correct Role
✓ Correct Workflow
✓ Memory Loaded
✓ Context Size OK
✓ Acceptance Criteria Present

---

# 11. Anti-Patterns

Do NOT:
- Embed API Keys
- Hardcode Model Names
- Duplicate Company Policies
- Skip Memory Lookup
- Bypass Workflow Engine

---

# 12. Future Extensions

- Dynamic Prompt Assembly
- Automatic Context Compression
- Multi-Agent Shared Context
- Prompt Performance Analytics
- Prompt A/B Testing

# Next Part

Part 8 defines the Implementation Standard:
Directory Structure, agent.md, workflow.md,
project.md, memory.md, README.md and repository standards.

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
