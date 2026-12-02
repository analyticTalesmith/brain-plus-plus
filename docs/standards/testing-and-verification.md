# Testing and Verification Standard

## 1. Purpose

Establish a consistent approach to software verification that maximizes confidence in product behavior while minimizing redundant tests, brittle assertions, execution costs, and maintenance overhead.

This standard is designed for both conventional and AI-assisted software development.

## 2. Governing Principles

- Verification derives from requirements and behavioral contracts.
- Verification effort is proportional to risk, complexity, and consequences of failure.
- Static verification takes precedence where it provides equivalent assurance.
- Behavior is verified at the cheapest boundary capable of exposing the relevant failure.
- Integration and contract verification are preferred when correctness depends on interactions between components.
- Permanent tests must provide meaningful regression protection.
- Passing tests are evidence of correctness, not proof of correctness.
- Deterministic verification and probabilistic evaluation are treated as distinct concerns.
- Requirements, architecture, implementation, and verification remain traceable.

## 3. Contract Ownership

The human decision-maker retains authority over:

- Product requirements.
- Acceptance criteria.
- Architectural decisions.
- Behavioral contracts.
- Quality expectations.
- Evaluation criteria.
- Acceptance of consequential trade-offs.

Implementers, including AI agents, may propose changes to these artifacts but must not silently redefine them to accommodate an implementation.

## 4. Verification Model

The verification model combines principles from the testing trophy and testing honeycomb.

Its foundation consists of inexpensive static verification. Pure logic receives targeted testing. Integration, protocol, and contract verification receive substantial emphasis. Expensive acceptance journeys and operational checks are reserved for behaviors that cannot be adequately verified at cheaper boundaries.

No universal ratio between verification layers is prescribed.

The distribution of tests emerges from project requirements, risk, verification placement, and the inclusion gate.

## 5. Project Profiles

Each project declares an applicable verification profile.

### 5.1 Static or Content Site

Prioritize content integrity, static analysis, design-system compliance, accessibility, visual verification, and critical navigation journeys.

### 5.2 Local and Agent Tooling

Prioritize static analysis, configuration integrity, pure logic, process boundaries, protocol behavior, filesystem interactions, component integration, and model or agent evaluations.

### 5.3 Dynamic Content and Light Services

Add service integration, data validation, persistence, authorization, interactive contracts, and relevant acceptance journeys.

### 5.4 Full-Stack Product

Expand verification to include database integration, migrations, authorization boundaries, concurrency, accessibility, responsive behavior, and cross-system journeys.

### 5.5 Enterprise Distributed System

Expand verification to include independently deployed service contracts, distributed consistency, operational resilience, recovery, load, security, and production canaries.

Profiles establish expected verification concerns rather than exhaustive mandatory checklists.

Additional layers may be activated whenever project risks justify them.

## 6. Verification Layers

The following nineteen layers form a reference taxonomy. They are not nineteen mandatory stages of development.

### Tier A: Static Verification Gates

| Layer | Concern                              | Anti-bloat rule                                                        |
| ----- | ------------------------------------ | ---------------------------------------------------------------------- |
| 0     | Types, lint, infrastructure policy   | Do not duplicate guarantees already enforced by static analysis.       |
| 1     | Content, frontmatter, link integrity | Prefer schema and build-time validation over individual content tests. |
| 2     | Design-system and syntax-tree rules  | Prefer linting and structural rules over repetitive style assertions.  |
| 3     | Security, secrets, supply chain      | Automate relevant scanning and apply risk-based failure policies.      |
| 4     | Skill and prompt structure           | Validate structural contracts without pinning incidental wording.      |

### Tier B: Pure Logic and Assertion Quality

| Layer | Concern                              | Anti-bloat rule                                                                |
| ----- | ------------------------------------ | ------------------------------------------------------------------------------ |
| 5     | Pure logic and properties            | Prefer meaningful properties and parameterized cases over repetitive examples. |
| 6     | Stateful models and protocol fuzzing | Exercise state transitions through reusable generators and reference models.   |
| 7     | Mutation testing                     | Strengthen weak assertions before increasing test count.                       |

### Tier C: Protocol, Data, Contracts and Concurrency

| Layer | Concern                                       | Anti-bloat rule                                                                                   |
| ----- | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 8     | CLI and protocol harnesses                    | Exercise real process and protocol boundaries when those boundaries carry the risk.               |
| 9     | Data, interface and authorization integration | Do not mock away the dependency or interaction being verified.                                    |
| 10    | Consumer-driven contracts                     | Verify shared interface expectations without unnecessary end-to-end journeys.                     |
| 11    | Migration and rollback                        | Verify relevant upgrade, compatibility and recovery paths when persistent representations change. |
| 12    | Concurrency and idempotency                   | Consolidate equivalent race and retry scenarios into reusable operation-level checks.             |

### Tier D: Interface, Visual, Performance and Acceptance

| Layer | Concern                                         | Anti-bloat rule                                                              |
| ----- | ----------------------------------------------- | ---------------------------------------------------------------------------- |
| 13    | Interactive component contracts                 | Prefer parameterized scenarios across component families.                    |
| 14    | Focus, overlay and accessibility stress         | Incorporate shared accessibility checks into relevant interaction scenarios. |
| 15    | Visual and responsive verification              | Select representative paths, viewports and states.                           |
| 16    | Acceptance journeys and user-facing performance | Reserve journeys for meaningful cross-boundary behavior.                     |

### Tier E: Evaluations, Resilience and Operational Verification

| Layer | Concern                                                    | Anti-bloat rule                                                                                      |
| ----- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 17    | Model, skill and agent evaluations                         | Prefer deterministic behavioral evidence where available; evaluate semantic quality where necessary. |
| 18    | Chaos, live security, operational performance and canaries | Run expensive or disruptive checks in appropriate environments and execution windows.                |

Some layers are verification techniques rather than conventional test levels. For example, mutation testing evaluates assertion quality and may operate across multiple layers.

## 7. Verification Placement

Place each verification scenario at the cheapest boundary capable of exposing the failure it is intended to detect.

Consider:

- The requirement being verified.
- The failure mechanism.
- The boundary at which the failure becomes observable.
- Dependencies that contribute to the failure.
- Execution cost.
- Maintenance cost.
- Diagnostic value.

A lower-level test is not preferable when it removes the interaction responsible for the risk.

A higher-level test is not preferable merely because it exercises more code.

## 8. Living-Suite Inclusion Gate

Every candidate permanent test must satisfy four questions.

### 8.1 Static Exclusion

Can an existing compiler, linter, schema validator, policy checker, or build-time mechanism provide equivalent assurance?

If so, prefer that mechanism.

Runtime validation behavior may still require testing when rejection, recovery, or error reporting is part of the behavioral contract.

### 8.2 Lowest Effective Boundary

Is the test placed at the cheapest boundary capable of detecting the relevant defect?

If not, relocate the verification.

### 8.3 Black-Box Behavior

Does the test verify observable behavior at a meaningful contract boundary?

Avoid assertions against private implementation details and mocks that remove the source of risk.

Internal interfaces may constitute legitimate contracts when other components depend on them.

### 8.4 Non-Redundancy

Does the test provide meaningful confidence beyond existing verification?

Where equivalent coverage exists, extend an existing scenario, property, fixture, or parameterized test.

Overlapping verification is justified when it protects against distinct failure mechanisms.

## 9. Test Lifecycle

### 9.1 Red-Green Tests

Red-green tests are implementation aids derived from the specification.

Their purpose is to guide implementation toward required behavior.

They may contain narrow examples or temporary assertions that are useful during development but unsuitable for permanent regression protection.

Red-green tests are temporary by default, not automatically disposable.

### 9.2 Living Regression Suite

The living suite provides durable protection against realistic regressions.

During the living-suite handoff, candidate tests are:

- Retained when they provide durable verification.
- Retired when their temporary purpose is complete.
- Replaced when a stronger or cheaper verification mechanism exists.
- Supplemented when important regression scenarios remain uncovered.

Permanent retention is determined by the inclusion gate rather than by the origin of the test.

### 9.3 Test Integrity

A test must not be weakened, skipped, or removed merely to make an implementation pass.

A failing test must be triaged as one or more of:

- Implementation defect.
- Test defect.
- Ambiguous requirement.
- Invalid assumption.
- Architectural deficiency.
- Environment or infrastructure failure.

Changes to expected behavior require corresponding specification changes.

Retirement of a failing test requires an explicit, justified resolution of the failure.

## 10. Dependency and Isolation Policy

Pure unit tests must not require real external services, network calls, or uncontrolled persistent state.

Use dependency injection, controlled clocks, deterministic randomness, fixtures, and appropriate test doubles.

Integration tests should exercise real dependencies when their behavior contributes to the risk being verified.

Use isolated filesystems, disposable databases, controlled service instances, or equivalent environments where appropriate.

External services may be replaced by controlled substitutes when verifying application behavior. Separate compatibility checks must address assumptions about the real external service.

## 11. AI and Probabilistic Evaluation

Distinguish deterministic correctness from probabilistic quality.

### Deterministic Verification

Examples include:

- Schema conformance.
- Tool argument validity.
- Permission enforcement.
- Protocol behavior.
- Error handling.
- Required workflow transitions.
- Persistence integrity.

### Semantic Evaluation

Examples include:

- Factual grounding.
- Relevance.
- Completeness.
- Atomicity.
- Instruction adherence.
- Appropriate abstention.
- Resistance to misleading or malicious input.

Use representative evaluation datasets, explicit rubrics, known failure cases, and human-reviewed examples.

Do not rely on exact prose matching unless the wording itself is a contractual requirement.

For agentic systems, prefer observable tool calls, state transitions, and resulting effects over claims made in the final response.

Model-based evaluators must be calibrated against human judgment where their scores influence consequential decisions.

Record relevant model versions, prompts, configuration, dataset versions, and execution conditions.

## 12. Assertion Quality

A test should fail for the defect it claims to detect.

Use appropriate combinations of:

- Observed red-green transitions.
- Negative controls.
- Deliberately invalid fixtures.
- Targeted fault injection.
- Mutation testing.
- Independent review.

Mutation testing is advisory by default.

Projects may establish scoped mutation thresholds when the confidence gained justifies the execution and maintenance costs.

No universal mutation score is required.

## 13. Independent Verification

Implementation-generated tests are not sufficient evidence on their own.

Review implementation and verification against the governing specification.

For AI-assisted development, prefer a fresh review context that receives the requirements and relevant evidence without relying on the implementer's reasoning.

Separate test authorship may be required for high-risk or particularly consequential behavior.

It is not mandatory for every change.

## 14. Verification Execution

Execute inexpensive, high-signal checks before expensive checks.

Projects should distinguish:

- Development feedback checks.
- Change-scoped verification.
- Pre-integration verification.
- Scheduled or environment-specific verification.

Change-scoped execution must include affected dependencies and shared contracts, not merely files located in the changed directory.

Full verification must run at an appropriate integration or release boundary.

## 15. Execution Tags

Verification scenarios may carry execution or purpose classifications such as:

- Contract.
- Acceptance.
- Smoke.
- Regression.
- Quarantined.

These classifications are independent of verification placement.

A regression test may exist at any applicable verification layer.

Quarantined tests require a documented reason, tracked resolution, and explicit consideration of the risk they leave unverified.

## 16. Suite Health

Monitor:

- Execution duration.
- Feedback latency.
- Flakiness.
- Assertion strength.
- Redundancy.
- Regression detection.
- Diagnostic quality.
- Maintenance effort.
- Coverage of significant requirements and risks.

Test count and code coverage are diagnostic indicators, not primary success measures.

Establish project-specific execution budgets and acceptance journey budgets based on actual needs.

## 17. Spikes and Prototypes

Disposable research spikes and prototypes do not require permanent regression suites.

Their results must still provide sufficient evidence to answer the research question.

Code retained for production use must satisfy the normal implementation and verification standards.

## 18. Related Documents

- Backlog Refinement Runbook.
- Architecture and Technical Design Runbook.
- Sprint Preparation and Planning Runbook.
- Test Design Runbook.
- Living-Suite Handoff Runbook.
