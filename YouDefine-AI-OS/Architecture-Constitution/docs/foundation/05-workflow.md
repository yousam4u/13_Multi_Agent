────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 01 · Foundation

Document 05 · Workflow

by You쌤융합교육원
────────────────────────────────────────────

# 1. Objective

Workflow Engine는 Hermes AI Operating System의 실행 엔진이다.
모든 요청은 Workflow를 통해 처리되며, Agent는 Workflow에 의해 호출된다.

---

# 2. Workflow Principles

1. Workflow가 Agent를 호출한다.
2. Agent는 서로 직접 호출하지 않는다.
3. 모든 작업은 상태(State)를 가진다.
4. 모든 산출물은 Memory Layer에 저장된다.
5. Review 없이 Publish하지 않는다.

---

# 3. Request Lifecycle

Request
→ Intake
→ Planning
→ Task Decomposition
→ Agent Assignment
→ Specialist Execution
→ Review
→ Approval
→ Memory
→ Publish
→ Archive

---

# 4. State Machine

NEW
↓
PLANNING
↓
READY
↓
RUNNING
↓
REVIEW
↓
APPROVED
↓
PUBLISHED
↓
ARCHIVED

Failure:
RUNNING → RETRY → REVIEW
REVIEW → REWORK → RUNNING

---

# 5. Workflow Types

## Sequential
PM → Specialist → Reviewer → Memory

## Parallel
PM
├─ 문장쌤
├─ 픽셀쌤
└─ 프레임쌤
→ 체크쌤
→ 메모리쌤

## Conditional
If complexity > threshold:
    Escalate Model

If review failed:
    Rework

---

# 6. Approval Flow

CEO
↓
Business PM
↓
Specialist
↓
Check
↓
Publish

Only Business PM or CEO may approve final output.

---

# 7. Failure Policy

- Retry transient failures
- Escalate model on quality failure
- Route to alternate provider on provider outage
- Human approval for unresolved conflicts

---

# 8. Memory Checkpoint

Checkpoint A: Planning
Checkpoint B: Draft
Checkpoint C: Review
Checkpoint D: Final
Checkpoint E: Published

---

# 9. Mermaid Flowchart

```mermaid
flowchart TD
A[Request] --> B[Planning]
B --> C[Business PM]
C --> D[Specialist]
D --> E[Review]
E -->|Pass| F[Memory]
E -->|Fail| D
F --> G[Publish]
G --> H[Archive]
```

# 10. Mermaid Sequence

```mermaid
sequenceDiagram
User->>Hermes: Request
Hermes->>Business PM: Analyze
Business PM->>Specialist: Execute
Specialist-->>Check: Draft
Check-->>Business PM: Review
Business PM-->>Memory: Store
Memory-->>User: Deliver
```

# 11. Example workflow.yaml

```yaml
workflow:
  name: blog_generation
  trigger: manual
  planner: BusinessPM
  specialists:
    - 문장쌤
    - 픽셀쌤
  reviewer: 체크쌤
  memory: 메모리쌤
  publish: true
```

# Next Part

Part 4 defines Model Router, Escalation Policy, Cost Optimization and Provider Abstraction.

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
