────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 01 · Foundation

Document 06 · Model Router

by You쌤융합교육원
────────────────────────────────────────────

# 1. Purpose

Model Router는 Agent가 사용할 AI 모델을 선택하는 독립 컴포넌트이다.

Agent는 모델을 알지 못하며,
Model Router만 Provider와 Model을 선택한다.

---

# 2. Design Principles

- Role ≠ Model
- Provider Independent
- Complexity First
- Quality Before Cost
- Automatic Escalation
- Automatic Fallback

---

# 3. Architecture

User
 ↓
Hermes
 ↓
Workflow Engine
 ↓
Model Router
 ↓
Provider Adapter
 ├─ OpenAI
 ├─ Anthropic
 ├─ Google
 ├─ DeepSeek
 ├─ EXAONE
 └─ Future Providers

---

# 4. Default Mapping

| Agent | Primary | Escalation |
|-------|---------|------------|
| CEO | GPT-5 | - |
| Business PM | GPT-5 mini | GPT-5 |
| 콘텐츠쌤 | Gemini Flash | GPT-5 |
| 문장쌤 | Claude Sonnet | GPT-5 |
| 픽셀쌤 | Gemini Flash | GPT-5 |
| 프레임쌤 | Gemini Flash | GPT-5 |
| 음성쌤 | Gemini Flash | GPT-5 |
| 번역쌤 | Gemini Flash | Claude |
| 랩쌤 | GPT-5 Codex | Claude |
| 자동화쌤 | GPT-5 Codex | GPT-5 |
| 데이터쌤 | Gemini | GPT-5 |
| 체크쌤 | DeepSeek | Claude |
| 홍보쌤 | Gemini Flash | GPT-5 |
| 메모리쌤 | Gemini | GPT-5 |
| 운영쌤 | GPT-5 mini | GPT-5 |

---

# 5. Complexity Levels

L1 Routine
- FAQ
- Summaries
- Simple formatting

L2 Standard
- Blog
- Lesson plans
- Reports

L3 Advanced
- Architecture
- Coding
- Multi-agent planning

L4 Critical
- Company policy
- Final approval
- Strategic design

---

# 6. Escalation Rules

L1 → Fast model

Review failed → Better model

Code failure → Codex

Architecture task → GPT-5

Final approval → GPT-5

---

# 7. Fallback

Provider Timeout
→ Retry

Retry Failed
→ Alternate Provider

Alternate Failed
→ Human Approval

---

# 8. Cost Policy

1. Reuse Memory first
2. Use smallest capable model
3. Escalate only when needed
4. Cache reusable outputs
5. Avoid duplicate generations

---

# 9. Cache Strategy

Request Hash
↓
Memory Lookup
↓
Cache Hit → Return

Cache Miss
↓
Generate
↓
Store

---

# 10. router.yaml

```yaml
routing:
  default:
    planner: gpt5-mini
    writer: claude-sonnet
    image: gemini-flash
    code: gpt5-codex
    review: deepseek

escalation:
  review_failed: claude-sonnet
  architecture: gpt5
  coding: gpt5-codex

fallback:
  timeout:
    - retry
    - alternate_provider
    - human
```

# 11. Success Metrics

- Quality First Pass Rate
- Average Cost / Task
- Average Latency
- Escalation Rate
- Cache Hit Rate
- Review Pass Rate

# Next Part

Part 5 specifies Memory Architecture, schemas, storage rules and lifecycle.

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
