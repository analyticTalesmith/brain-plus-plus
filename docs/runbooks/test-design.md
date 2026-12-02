# Runbook: Test Design

## Purpose

Derive effective verification scenarios from requirements, architectural contracts, and realistic failure modes while minimizing redundant and brittle tests.

## Applicability

Applies to deterministic software behavior, external integrations, persistent data, user interfaces, AI-powered capabilities, and agentic workflows.

## Triggers

- A story or task is refined.
- Technical contracts are established.
- Implementation is about to begin.
- A defect or previously unknown failure mode is discovered.
- Existing verification becomes insufficient.

## Prerequisites

- The behavior or quality attribute requiring verification is identified.
- Relevant requirements and contracts are available.
- The applicable project verification profile is understood.

## Inputs

- Acceptance criteria.
- Acceptance scenarios.
- Technical design.
- Interface and data contracts.
- Failure-mode analysis.
- Existing verification.
- Testing and Verification Standard.

## Outputs

- Verification scenarios.
- Selected verification boundaries.
- Expected outcomes.
- Fixture and environment requirements.
- Red-green test candidates.
- Living-suite candidates.
- Evaluation criteria where applicable.

## Procedure

### Step 1: Identify the verification target

Identify the requirement, contract, invariant, or quality attribute requiring evidence.

State what must remain true regardless of implementation details.

### Step 2: Establish the test purpose

Describe the realistic defect or regression the verification should detect.

Identify the consequence if the defect occurs.

Avoid creating tests without a meaningful failure mechanism.

### Step 3: Establish the expected outcome

Define the expected observable result from the specification.

Identify relevant outputs, state changes, side effects, errors, and prohibited behavior.

Do not derive expected results solely from the current implementation.

### Step 4: Identify applicable scenarios

Consider relevant:

- Representative successful behavior.
- Equivalence classes.
- Boundary values.
- Invalid inputs.
- Failure and recovery.
- State transitions.
- Concurrency.
- Security and authorization.
- Data integrity.
- Resource and performance constraints.

Select scenarios according to risk rather than mechanically enumerating every category.

### Step 5: Inspect existing verification

Identify static guarantees, existing scenarios, parameterized tests, properties, fixtures, and shared contract checks.

Determine whether the target behavior is already adequately protected.

Extend existing verification when appropriate.

### Step 6: Apply static exclusion

Determine whether a compiler, linter, schema validator, build-time check, or policy mechanism can provide equivalent assurance.

Prefer static verification when sufficient.

Retain runtime scenarios when observable runtime behavior remains at risk.

### Step 7: Select the verification boundary

Identify the lowest-cost boundary capable of exposing the relevant defect.

Use the applicable verification taxonomy.

Examples:

- Pure calculations: unit or property-based tests.
- Shared component interactions: integration tests.
- External interface expectations: contract tests.
- Process behavior: real CLI or protocol harnesses.
- Cross-system user outcomes: acceptance journeys.
- Semantic model quality: evaluations.

### Step 8: Establish dependency strategy

Identify which dependencies contribute to the risk.

Exercise those dependencies realistically.

Control unrelated dependencies using appropriate fixtures, dependency injection, or test doubles.

Use isolated environments for stateful integration tests.

Do not mock away the behavior being verified.

### Step 9: Design test data

Identify representative inputs, invalid inputs, boundary cases, and relevant state.

Prefer reusable fixtures, parameterized tables, typed registries, and generators.

Ensure fixtures are understandable, reproducible, and free of unnecessary sensitive data.

### Step 10: Design assertions

Assert the observable behavior that distinguishes correct from incorrect implementation.

Prefer precise contract assertions over broad snapshots or incidental internal details.

Ensure assertions detect prohibited side effects when those effects are part of the risk.

### Step 11: Establish assertion controls

Determine how the verification will demonstrate its ability to detect failure.

Use an observed red state, invalid fixture, negative control, targeted fault, or mutation where appropriate.

A test that cannot detect the intended defect must be strengthened.

### Step 12: Design probabilistic evaluations

For model-dependent behavior, separate deterministic contracts from semantic expectations.

Establish:

- Representative evaluation inputs.
- Desired and prohibited outcomes.
- Evaluation rubrics.
- Reference examples where useful.
- Known failure cases.
- Evaluation method.
- Reproducibility information.
- Acceptance thresholds where justified.

For agentic behavior, inspect tool trajectories, state transitions, permissions, and resulting effects.

Avoid relying solely on final-response wording.

### Step 13: Classify execution requirements

Determine whether verification should run during development, on relevant changes, before integration, or in scheduled environments.

Consider execution cost, external dependencies, determinism, and diagnostic value.

### Step 14: Prepare red-green tests

Implement appropriate test-first scenarios before the corresponding production behavior.

Confirm that the red state reflects the intended missing or incorrect behavior rather than a broken test environment.

Use the specification as the source of expected behavior.

Not every verification technique requires a red-green cycle. Some checks require a runnable system or representative operational environment.

### Step 15: Record the verification plan

Record the requirement, failure mechanism, verification boundary, scenario, expected outcome, and execution requirements.

Use lightweight issue checklists for simple work.

Use dedicated verification documentation for complex or high-risk capabilities.

### Step 16: Review the design

Confirm that the proposed verification:

- Traces to requirements or meaningful risks.
- Uses appropriate boundaries.
- Does not remove the source of risk through mocking.
- Avoids unnecessary duplication.
- Has meaningful assertions.
- Can be executed within appropriate feedback budgets.

## Decision Rules

- Verify contracts rather than incidental implementation structure.
- Prefer the cheapest effective boundary, not the smallest test in isolation.
- Do not equate test count with confidence.
- Parameterize equivalent scenarios.
- Use property-based testing when a meaningful invariant spans many inputs.
- Use real process boundaries when process behavior is the requirement.
- Use separate semantic evaluations when structural correctness cannot establish quality.
- Treat red-green tests as candidates for permanent retention, not automatic additions.

## Completion Criteria

- Significant requirements and risks have verification scenarios.
- Expected outcomes are established.
- Appropriate verification boundaries are selected.
- Required fixtures and environments are identified.
- Assertion quality can be demonstrated.
- Implementation can proceed with a clear verification strategy.

## Exception Handling

If a requirement cannot be meaningfully verified, return it to refinement or technical design.

If the architecture prevents necessary observation or control, address the architectural deficiency.

If verification requires disproportionate effort, reassess the risk and document the accepted trade-off.

## Related Documents

- Testing and Verification Standard.
- Epic and Backlog Refinement Runbook.
- Architecture and Technical Design Runbook.
- Living-Suite Handoff Runbook.
