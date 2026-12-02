# Runbook: Living-Suite Handoff

## Purpose

Transform implementation-time verification into durable regression protection while preserving test integrity, assertion strength, and suite maintainability.

## Applicability

Applies to production-bound changes that introduce or modify behavior, contracts, architectural boundaries, or significant failure modes.

## Triggers

- A red-green implementation cycle is complete.
- A work item is approaching integration.
- A defect has been corrected.
- Existing verification requires consolidation or replacement.
- Independent review identifies missing regression protection.

## Prerequisites

- Governing requirements and contracts are available.
- Implementation is sufficiently complete for behavioral verification.
- Relevant development tests and existing regression tests are available.
- Significant known failures have been identified.

## Inputs

- Requirements and acceptance criteria.
- Technical design.
- Implementation changes.
- Red-green tests.
- Existing living suite.
- Verification plan.
- Known defects and failure modes.
- Testing and Verification Standard.

## Outputs

- Reviewed regression coverage.
- Retained, retired, replaced, and added verification.
- Assertion-quality evidence.
- Updated fixtures and execution classifications.
- Resolved or documented verification failures.
- Integration-ready verification evidence.

## Procedure

### Step 1: Establish the governing specification

Review the requirements, acceptance criteria, contracts, and significant architectural decisions.

Treat these as the source of expected behavior.

Do not treat the implementation or its passing tests as the governing specification.

### Step 2: Inspect implementation changes

Identify changed behavior, affected contracts, dependencies, trust boundaries, and potential regressions.

Determine the relevant verification scope.

Include affected consumers and shared contracts.

### Step 3: Execute existing verification

Run applicable inexpensive checks and relevant existing regression tests.

Identify failures before pruning or restructuring the suite.

Preserve sufficient evidence to distinguish pre-existing failures from newly introduced failures.

### Step 4: Review development tests

Identify red-green tests introduced or modified during implementation.

Determine the purpose and failure mechanism of each meaningful test or test family.

Identify temporary assertions, implementation-specific checks, and overlapping scenarios.

### Step 5: Apply the inclusion gate

Evaluate each candidate against:

1. Static exclusion.
2. Lowest effective boundary.
3. Black-box behavior.
4. Non-redundancy.

Retain only verification that provides meaningful regression confidence.

### Step 6: Classify candidate tests

Assign an appropriate disposition.

#### Retain

Keep tests that verify durable requirements or realistic regressions at appropriate boundaries.

#### Retire

Remove temporary or redundant tests whose purpose has been fulfilled and whose removal does not leave an unacceptable verification gap.

#### Replace

Substitute stronger, cheaper, or more maintainable verification for brittle or misplaced tests.

#### Add

Introduce missing verification for significant contracts, failure modes, or regressions not adequately covered by development tests.

### Step 7: Consolidate verification

Merge equivalent scenarios into parameterized tables, properties, reusable fixtures, shared contract checks, or typed registries where appropriate.

Preserve diagnostic clarity.

Do not consolidate unrelated behaviors merely to reduce test count.

### Step 8: Evaluate assertion quality

Determine whether retained and added verification detects the intended defect.

Use observed red-green evidence, negative controls, invalid fixtures, targeted fault injection, or mutation testing.

Strengthen weak assertions before adding redundant tests.

Use mutation testing selectively according to project risk and execution budgets.

### Step 9: Conduct independent verification

Review the implementation and verification against the governing specification.

Where practical, use a reviewer or fresh agent context that did not participate in the implementation.

Assess:

- Requirement satisfaction.
- Missing scenarios.
- Incorrect assumptions.
- Mocked-away risks.
- Weak assertions.
- Unauthorized specification changes.
- Significant architectural deviations.

Separate authorship is optional unless required by the project's risk policy.

### Step 10: Triage failures

Classify failures as implementation defects, test defects, ambiguous requirements, invalid assumptions, architectural deficiencies, or environment failures.

Resolve failures at their source.

Do not weaken, skip, or delete verification solely to obtain passing results.

Changes to expected behavior require an authorized specification change.

### Step 11: Complete system-dependent verification

Execute applicable verification that requires a runnable or integrated system.

Examples include process harnesses, acceptance journeys, accessibility checks, performance checks, migration checks, and live model evaluations.

Add permanent coverage where these checks reveal significant regression risks.

### Step 12: Update execution classifications

Ensure retained verification runs in appropriate development, change-scoped, integration, or scheduled execution groups.

Document quarantined verification and associated risks.

Avoid excluding affected consumers from change-scoped verification.

### Step 13: Evaluate suite health

Review execution duration, flakiness, redundancy, diagnostic quality, maintenance cost, and coverage of significant requirements.

Identify substantial deterioration introduced by the change.

Resolve unnecessary suite growth before integration.

### Step 14: Execute integration verification

Run the applicable project Quality Gate and required integration checks.

Confirm that the final verification configuration, rather than an earlier development configuration, passes.

Record relevant results and limitations.

### Step 15: Establish integration readiness

Confirm that implementation satisfies the governing requirements and that retained verification provides appropriate regression protection.

Include meaningful verification evidence in the pull request or equivalent integration record.

## Decision Rules

- A test is not retained merely because it was written test-first.
- A test is not retired merely because it is inconvenient.
- A failing test must be triaged before retirement or replacement.
- Regression confidence takes precedence over arbitrary test counts.
- Replacement verification must preserve the meaningful assurance being removed.
- Independent review is preferred over automatic duplication of test authorship.
- Mutation testing is selective and advisory unless project policy establishes a justified requirement.
- Disposable research code is exempt from permanent-suite requirements.
- Productionized research code must satisfy normal verification standards.

## Completion Criteria

- Significant requirements and risks have appropriate verification.
- Candidate tests have been reviewed against the inclusion gate.
- Redundant and temporary verification has been appropriately resolved.
- Retained assertions have meaningful defect-detection capability.
- Relevant independent verification is complete.
- Required integration checks pass.
- Remaining limitations and accepted risks are documented.

## Exception Handling

If verification exposes an implementation defect, return the work to implementation.

If verification exposes ambiguous requirements, return the affected work to refinement.

If verification exposes architectural deficiencies, return the affected work to technical design.

If verification cannot run because of an environmental limitation, record the missing evidence and assess whether integration can responsibly proceed.

Do not represent unexecuted verification as passing.

## Related Documents

- Testing and Verification Standard.
- Epic and Backlog Refinement Runbook.
- Architecture and Technical Design Runbook.
- Test Design Runbook.
- Sprint Preparation and Planning Runbook.
