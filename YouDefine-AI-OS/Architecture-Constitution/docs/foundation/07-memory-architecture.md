────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 01 · Foundation

Document 07 · Memory Architecture

by You쌤융합교육원
────────────────────────────────────────────

# 1. Purpose

Memory Layer는 Hermes AI Operating System의 장기 지식 저장소이다.
모든 승인된 결과물은 Memory Layer에 저장되며, 이후 작업에서 재사용된다.

---

# 2. Memory Principles

1. Memory First
2. Save Once, Reuse Many
3. Review Before Store
4. Version Every Change
5. Search Before Generate

---

# 3. Memory Layers

## Working Memory
- 현재 실행 중인 작업
- 임시 데이터
- 세션 종료 시 정리

## Session Memory
- 현재 대화
- 실행 컨텍스트
- 단기 유지

## Project Memory
- 프로젝트 문서
- 설계
- 산출물
- 결정 사항

## Knowledge Memory
- 검증된 재사용 지식
- 템플릿
- 가이드
- 베스트 프랙티스

## Vector Memory
- 의미 기반 검색
- RAG 지원
- 유사 문서 탐색

## Archive
- 완료 프로젝트
- 장기 보관
- 변경 이력

---

# 4. Memory Lifecycle

Draft
↓
Review
↓
Approved
↓
Stored
↓
Indexed
↓
Reusable
↓
Archived

---

# 5. Metadata Standard

| Field | Description |
|-------|-------------|
| id | Document ID |
| project_id | Project |
| workflow_id | Workflow |
| agent | Creator |
| reviewer | Reviewer |
| owner | Business PM |
| version | Semantic Version |
| status | draft/review/final |
| tags | Classification |
| created_at | ISO Date |
| updated_at | ISO Date |

---

# 6. Directory Structure

memory/
├── working/
├── session/
├── projects/
│   ├── project_alpha/
│   └── project_beta/
├── knowledge/
│   ├── prompts/
│   ├── workflows/
│   ├── templates/
│   └── policies/
├── vector/
└── archive/

---

# 7. Naming Convention

DOC-0001
WF-0001
AG-0001
MEM-0001
PRJ-0001

Example:

PRJ-001_Architecture_v1.0.md

---

# 8. memory.yaml

```yaml
memory:
  working:
    retention: session
  project:
    retention: permanent
  knowledge:
    review_required: true
  archive:
    compress: true
```

# 9. metadata.schema.json (example)

```json
{
  "id":"DOC-0001",
  "project_id":"PRJ-0001",
  "workflow_id":"WF-0010",
  "version":"1.0.0",
  "status":"approved",
  "tags":["architecture","hermes"]
}
```

# 10. Retrieval Policy

1. Search Knowledge Memory
2. Search Project Memory
3. Search Vector Memory
4. Generate only if no suitable result
5. Store approved output

---

# 11. Governance

- Only approved artifacts enter Knowledge Memory.
- Drafts remain in Project Memory.
- Every update creates a new version.
- Never overwrite historical records.

# Next Part

Part 6 defines the MCP Architecture, connector standards, external systems, and integration rules.

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
