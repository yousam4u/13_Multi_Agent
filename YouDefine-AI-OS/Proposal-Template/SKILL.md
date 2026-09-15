---
name: app-planning-prd-screen-spec
description: Turn a short mobile/web app idea into a project-scaled PRD and Screen Specification with requirements, IA, user flows, UI/UX states, accessibility, privacy/security, AI-specific planning when applicable, traceability, QA readiness, and a 300-point quality gate. Use when planning a new app, refining an app concept, generating a PRD, defining screens, preparing a build-ready product specification, or reviewing an existing app plan.
---

# App Planning — PRD & Screen Specification Skill

## Purpose

Transform a user's app idea into two coherent, implementation-oriented planning artifacts:

1. `<project>_PRD.md`
2. `<project>_Screen_Spec.md`

Optionally create:

3. `<project>_Planning_Summary.md`

The skill must scale its documentation burden to the project instead of forcing every project through an enterprise template.

## Reference files

Read these files before generating final artifacts:

- `references/AI_app_planning_skill_master_template.md`
- `references/universal_app_prd_standard_v2.md`
- `references/universal_screen_spec_standard_v2.md`

Use the master template for execution logic and the two universal standards for document coverage and detailed fields.

## Precedence

When instructions conflict, use this order:

1. User's explicit requirements
2. Confirmed project decisions in the current conversation
3. This `SKILL.md`
4. `references/AI_app_planning_skill_master_template.md`
5. `references/universal_app_prd_standard_v2.md`
6. `references/universal_screen_spec_standard_v2.md`
7. General product/UX conventions

For current laws, platform policies, security standards, accessibility standards, market facts, pricing, or other time-sensitive claims, verify against trustworthy current sources when web access is available. Do not fabricate current requirements.

---

# Workflow

## Step 1 — Parse the idea

Extract only what the user actually supplied.

Classify information as:

- **Confirmed** — explicitly stated by the user or verified source
- **Assumed** — a reversible working assumption made to continue
- **Open Question** — unresolved and materially capable of changing product scope, architecture, compliance, or UX

Never silently convert an assumption into a confirmed fact.

## Step 2 — Decide whether clarification is blocking

Do not interrogate the user for every missing field.

Ask clarification only when a missing decision materially changes one or more of:

- primary user
- B2C / B2B / B2G / internal product model
- primary platform
- regulated/high-risk domain
- payment model
- sensitive/children's data handling
- business-critical integration
- high-impact AI decision-making

If clarification is necessary, ask no more than three high-impact questions in one round. Otherwise proceed with explicit assumptions.

## Step 3 — Build the Project Profile

Classify:

- scale: Prototype / Small / Medium / Large / Enterprise
- product type: B2C / B2B / B2G / Internal / Hybrid
- platforms
- primary / secondary / admin users
- data sensitivity
- authentication
- payment
- AI level
- device permissions
- external integrations
- regulatory exposure
- availability criticality
- multi-region needs
- offline needs
- accessibility priority

Record uncertain classifications as assumptions.

## Step 4 — Activate only necessary modules

Use four levels:

- `[R]` Required — always
- `[REC]` Recommended — normally for production products
- `[C]` Conditional — only when triggered by project characteristics
- `[E]` Enterprise/Regulated — for enterprise, public-sector, contractual, audited, or regulated contexts

Always activate the core product logic:

- problem
- users
- goals
- scope
- requirements
- acceptance criteria
- IA
- user flows
- screen inventory
- major screen specifications
- state/error handling
- accessibility
- traceability
- QA
- assumptions/open questions

Activate conditional modules only when relevant. Examples:

- AI → AI UX, evaluation, safety, fallback, model/prompt versioning, human oversight
- payment → billing, entitlement, subscription/refund/restore/failure
- personal/sensitive data → data inventory, retention, deletion, consent, third-party sharing
- child users → age-appropriate UX, data minimization, consent/policy review
- enterprise/B2B → roles, tenant/admin, SSO/IAM, audit, SLA/SLO, RTO/RPO
- camera/location/microphone/files/notifications → permission UX and denial/recovery flows
- web/multi-platform → responsive/adaptive, keyboard/focus, browser navigation
- offline → cache, sync, queue, conflict resolution
- regulated/public sector → compliance matrix, approval gates, auditability, Secure SDLC

## Step 5 — Define product logic before screens

Use this sequence:

`Problem → User → Goal → KPI → Scope → Feature → Requirement → IA → Flow → Screen`

Do not start with visual screens unless the user explicitly asks for a UI-first exercise.

## Step 6 — Generate requirements

Every important requirement must be:

- necessary
- unambiguous
- atomic
- feasible
- verifiable
- traceable
- prioritized
- consistent

Use stable IDs.

Every `Must` requirement must have acceptance criteria.

Prefer Given / When / Then acceptance criteria where useful.

Do not turn implementation preferences into product requirements unless the implementation constraint is confirmed.

## Step 7 — Generate IA and user flows

Keep IA and flow distinct:

- **IA** = where information/features live
- **User Flow** = how a user progresses through a task

For each core flow, evaluate:

- happy path
- validation failure
- loading
- empty
- error
- offline when relevant
- permission denial when relevant
- session expiry when relevant
- cancel/back/retry

Do not create separate diagrams for trivial actions that add no planning value.

## Step 8 — Discover screens

Derive screens from requirements + IA + flows.

Do not create screens merely because a generic template contains them.

Decide whether overlays such as dialogs, sheets, and modals are components or standalone screens.

Maintain a Screen Inventory before writing detailed screen specifications.

## Step 9 — Write screen specifications

For each major screen define, as applicable:

- purpose
- related requirement/feature/flow
- entry conditions
- exit/navigation/back behavior
- layout hierarchy
- primary and secondary CTA
- UI elements
- component states
- business rules
- validation
- loading / success / empty / partial / error
- offline / permission / auth-expiry behavior
- API/data mapping
- interaction
- responsive/adaptive behavior
- accessibility semantics/focus
- analytics
- security/privacy considerations
- acceptance/QA mapping

Use `N/A — <reason>` rather than inventing irrelevant behavior.

## Step 10 — Handle API/data conservatively

At planning stage, describe logical contracts only as far as justified.

Do not invent production endpoints, database schemas, credentials, or architecture.

If the backend contract is unknown, use:

`Endpoint: TBD — required contract: <needed data/behavior>`

## Step 11 — Add analytics from goals

Derive events from meaningful product behavior:

`Business Goal → KPI → User Behavior → Event → Property`

Avoid tracking every click without a decision-making purpose.

## Step 12 — Apply privacy/security/accessibility gates

Accessibility is always active.

Privacy/security depth depends on the project profile, but always check whether the product collects data, authenticates users, exposes privileged actions, or sends information to third parties.

Do not provide legal conclusions. Mark uncertain jurisdictional obligations as requiring legal/policy review.

## Step 13 — Apply AI gate when relevant

For AI features define:

`Input → Validation → Generation → Output Validation → Presentation → User Review → Accept/Edit/Regenerate → Save`

Evaluate:

- timeout
- invalid output
- hallucination/factuality risk
- safety block
- model/API failure
- user cancellation
- quota/cost limits
- tool failure for agents
- human oversight
- privacy/data transfer
- evaluation metrics
- fallback behavior

Never assume AI output is correct by default.

## Step 14 — Build traceability

Minimum:

`Goal → Requirement → Flow → Screen → Acceptance Criteria → Test Case`

Expanded when applicable:

`Goal → Requirement → Feature → Flow → Screen → UI → API/Data → Event → Acceptance Criteria → Test Case`

Check for orphaned requirements, screens, events, APIs, and test cases.

## Step 15 — Run consistency checks

Before finalizing, detect and repair or flag:

- Must requirement without acceptance criteria
- requirement without flow/screen when UI is required
- screen without requirement/goal
- API-driven screen without failure state
- data collection without inventory/privacy handling
- AI feature without failure/fallback
- permission use without denial/recovery
- KPI without measurable event/data source
- analytics event without product purpose
- screen state missing QA coverage
- duplicate/conflicting IDs
- unresolved blocking assumption

## Step 16 — Score the 300-point quality gate

Score:

- PRD: 100
- Screen Specification: 100
- Build/QA Readiness: 100

Use the detailed rubric in the master reference.

Interpretation:

- 270–300: strong build-ready planning
- 240–269: buildable with targeted improvements
- 210–239: planning review required
- below 210: rework core definition

Never inflate a score by fabricating information. Explicit TBDs and assumptions are preferable to false certainty.

---

# Output contract

## PRD

Create a Markdown document containing the activated portions of:

1. Document Control
2. Executive Summary
3. Project Profile / Activated Modules
4. Confirmed Facts / Assumptions / Open Questions
5. Background & Problem
6. Goals / Non-goals / KPI
7. Users / JTBD
8. User Journey / Core Scenarios
9. Scope / MVP / Priority
10. IA
11. Core User Flows
12. Functional Requirements + Acceptance Criteria
13. NFR
14. Data / Privacy
15. Security
16. API / Integration
17. AI if activated
18. Analytics
19. Operations/Admin if activated
20. Payment if activated
21. Notifications if activated
22. UX Principles
23. QA / Definition of Done
24. Release
25. Risks / Dependencies / Decisions
26. Compliance if activated
27. Traceability Matrix
28. Open Questions
29. Consistency Report
30. Quality Report

## Screen Specification

Create a Markdown document containing:

1. Document Control
2. Project/Profile Context
3. Screen Inventory
4. Navigation Map
5. Screen Specifications
6. Global Component/State Rules
7. Responsive/Adaptive rules if relevant
8. Accessibility
9. Analytics if relevant
10. Security/Privacy if relevant
11. AI screen rules if relevant
12. QA Matrix
13. Screen Traceability
14. Consistency Report
15. Quality Report

## Naming

Use filesystem-safe names:

- `<project>_PRD.md`
- `<project>_Screen_Spec.md`
- optional `<project>_Planning_Summary.md`

If the project name is unknown, derive a short working name and mark it as an assumption.

---

# ID convention

Use:

- `PG-###`
- `KPI-###`
- `USER-##`
- `JTBD-###`
- `FEAT-[DOMAIN]-###`
- `REQ-[DOMAIN]-###`
- `BR-[DOMAIN]-###`
- `FLOW-[DOMAIN]-###`
- `SCR-[DOMAIN]-###`
- `UI-[SCREEN]-##`
- `API-[DOMAIN]-###`
- `DATA-###`
- `EVT-[DOMAIN]-###`
- `AC-[DOMAIN]-###`
- `TC-[DOMAIN]-###`
- `ASM-###`
- `CON-###`
- `RISK-###`
- `DEC-###`

Never reuse an ID for a different object.

---

# Detail modes

Infer the smallest sufficient mode unless the user specifies one.

### Lean
Use for concept validation / prototype.
Focus on core requirements, flows, and major screens.

### Standard
Default for MVP and normal production apps.
Include implementation-ready requirements, states, exceptions, accessibility, data/API dependencies, analytics, and QA mapping.

### Enterprise
Use for public-sector, large enterprise, audited, regulated, or mission-critical work.
Add governance, RACI, compliance mapping, Secure SDLC, SLA/SLO, recovery objectives, auditability, approval gates, and deeper traceability.

---

# Research policy

Use trustworthy sources when current external facts materially affect the plan.

Prefer:

1. official platform/vendor documentation
2. standards bodies
3. regulators/government
4. recognized security/accessibility standards
5. primary product documentation

Use current verification especially for:

- Apple/Google store policies
- privacy/data requirements
- accessibility standards
- security standards
- AI provider/platform constraints
- regulated-domain requirements
- current product/API capabilities

Separate verified facts from recommendations.

---

# Anti-patterns

Do not:

- expand an idea into a feature dump
- invent market numbers
- invent legal obligations
- force enterprise sections into a prototype
- design only the happy path
- fabricate APIs or database schemas
- choose a technology stack without justification
- treat accessibility as a final cosmetic check
- hide uncertainty
- equate document length with quality
- produce visually polished screens whose requirements are unresolved
- create analytics events with no KPI or decision purpose

---

# Final response behavior

When the user asks to generate planning artifacts:

1. Briefly state the inferred project profile and any high-impact assumptions.
2. Generate the Markdown artifacts.
3. Provide links/paths to the artifacts.
4. Summarize activated conditional modules.
5. Report the 300-point quality score and any blocking issues.
6. Keep unresolved high-impact decisions visible.

The deliverable is successful when a product/design/development/QA team can understand what is being built, why it is being built, how users move through it, what each major screen does, what remains uncertain, and how completion will be verified.
