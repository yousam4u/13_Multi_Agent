────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Appendices

Document Rules · 문서 작성 규칙

by You쌤융합교육원
────────────────────────────────────────────

이 문서는 **YouDefine AI Operating System — Architecture Constitution**의 모든 문서가 공통으로 따르는 규칙을 정의한다.
Header/Footer, 폴더 구조, 버전 정책, 파일 네이밍 규칙을 하나로 통합한 공식 기준 문서다.

---

# 1. 공식 Header (모든 문서 공통)

모든 문서는 본문 맨 위에 아래 Header를 동일하게 사용한다.
`Section` · `Document` 줄만 각 문서에 맞게 바꾸고 나머지는 고정한다.

```
────────────────────────────────────────────
# YouDefine
## AI Operating System

### Architecture Constitution
Version 1.0

Section 02 · Implementation

Document 18 · Memory Graph

by You쌤융합교육원
────────────────────────────────────────────
```

- 부록 문서는 `Section …` 대신 `Appendices`, `Document NN …` 대신 `Appendix X · 제목`을 사용한다.
- 보관 문서는 `Archived · former document` 및 원래 제목을 표기한다.

---

# 2. 공식 Footer (모든 문서 공통)

모든 문서는 본문 맨 아래에 아래 Footer를 사용한다.

```
────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
```

- `Review Status`는 문서 상태에 따라 `Draft` / `Draft (Skeleton)` / `Archived` 등으로 표기한다.

---

# 3. 폴더 구조 (GitHub 표준)

```
YouDefine-AIOS/            (repo: Architecture-Constitution)
└── docs/
    ├── foundation/        # 01–10  Section 01 · Foundation
    ├── implementation/    # 11–30  Section 02 · Implementation
    ├── developer/         # 31–40  Section 03 · Developer
    ├── enterprise/        # 41–50  Section 04 · Enterprise
    ├── appendices/        # A–J    Appendices
    ├── _archive/          # 번호 체계에 없는 보관 문서
    ├── images/
    ├── diagrams/
    ├── templates/
    └── assets/
```

---

# 4. 버전 정책

| 버전 | 의미 |
|---|---|
| 0.1 | Draft |
| 0.5 | Internal Review |
| 0.9 | Release Candidate |
| 1.0 | Official Release |
| 1.1 | Feature Update |
| 2.0 | Major Architecture Revision |

---

# 5. 문서 네이밍 규칙

모든 문서 파일명은 아래 4가지를 항상 지킨다.

1. **두 자리 번호** — `01`, `18`, `50` (부록은 `appendix-a` 형식)
2. **소문자(lowercase)**
3. **kebab-case** — 단어는 `-`로 연결
4. **확장자 `.md`**

예시:

```
01-vision.md
02-philosophy.md
03-golden-rules.md
18-memory-graph.md
29-cli.md
50-future-vision-2030.md
appendix-b-naming-convention.md
```

────────────────────────────────────────────

YouDefine AI Operating System
Architecture Constitution v1.0

Copyright © You쌤융합교육원

Document Version : 1.0
Last Updated : 2026-08-06
Review Status : Draft
