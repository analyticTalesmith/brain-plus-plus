# Runbook: Epic and Backlog Refinement

## Purpose

Transform product objectives into actionable, independently deliverable, and verifiable work items.

## Applicability

Applies to new epics, existing capabilities, user stories, technical tasks, defects, and research work requiring refinement.

## Triggers

- A capability enters the Product Backlog.
- Upcoming development requires additional ready work.
- New evidence changes existing requirements.
- A work item is too large, ambiguous, or uncertain to implement.

## Prerequisites

- A product objective or identified engineering need exists.
- Relevant existing requirements and architectural documentation are available.

## Inputs

- Product vision and roadmap.
- Epic objectives.
- User or stakeholder needs.
- Existing architecture.
- Quality attributes and constraints.
- Existing backlog.
- Testing and Verification Standard.

## Outputs

- Refined capability scope.
- User stories and technical tasks.
- Observable acceptance criteria.
- Preliminary verification intent.
- Identified dependencies and risks.
- Research spikes where necessary.
- Prioritized and estimable backlog items.

## Procedure

### Step 1: Establish the problem

Identify the affected users, existing limitations, consequences of the problem, and desired improvement.

Avoid prescribing a solution before understanding the need.

### Step 2: Define the desired outcome

Describe the capability that should exist when the epic is complete.

Establish observable capability-level success criteria.

Identify how the completed capability will be demonstrated or validated.

### Step 3: Establish scope boundaries

Identify functional requirements, nonfunctional requirements, constraints, assumptions, dependencies, and explicit exclusions.

Distinguish confirmed requirements from unresolved questions.

### Step 4: Model the capability

Identify major workflows, actors, interactions, and behavioral states.

Create user journeys, story maps, activity diagrams, or context diagrams where they improve understanding.

At this stage, prioritize understanding required behavior over internal implementation structure.

### Step 5: Identify vertical slices

Divide the capability into meaningful increments that can be implemented, verified, and integrated independently.

Identify the smallest useful version of the capability.

Defer optional complexity.

### Step 6: Create user stories

For each user-facing increment, establish:

- User or beneficiary.
- Desired capability.
- Expected value.
- Relevant context.
- Scope and constraints.
- Acceptance criteria.

Describe observable behavior rather than incidental implementation details.

### Step 7: Derive acceptance scenarios

Translate acceptance criteria into representative scenarios.

Consider applicable:

- Normal behavior.
- Boundary conditions.
- Invalid input.
- Failure and recovery.
- Security and authorization.
- Data integrity.
- Relevant quality attributes.

Use Given/When/Then where it improves clarity.

Identify the expected outcome independently of the proposed implementation.

### Step 8: Identify verification concerns

Determine what evidence would establish that the story satisfies its requirements.

Distinguish deterministic behavior, semantic quality, and operational characteristics.

Identify relevant verification layers using the Testing and Verification Standard.

Do not require executable tests at this stage.

### Step 9: Identify architectural uncertainty

Determine whether existing architecture can satisfy the requirements.

Identify consequential interfaces, data contracts, external dependencies, security boundaries, and difficult-to-reverse decisions.

Create timeboxed research spikes when uncertainty prevents responsible refinement.

### Step 10: Perform proportionate technical design

Follow the Architecture and Technical Design Runbook where necessary.

Establish enough technical understanding to identify dependencies, estimate work, and evaluate feasibility.

Defer detailed implementation design that does not affect readiness.

### Step 11: Decompose technical work

Create technical tasks for cohesive engineering outcomes that warrant independent tracking.

Use separate tasks when work establishes shared contracts, introduces meaningful dependencies, requires independent review, or has substantial complexity.

Keep minor implementation activities within story checklists.

### Step 12: Establish preliminary verification plans

Follow the Test Design Runbook at an appropriate level of detail.

Identify:

- Requirements and risks requiring verification.
- Expected observable behavior.
- Candidate verification boundaries.
- Existing verification that may be reused.
- Required fixtures, environments, or evaluation datasets.
- Significant verification uncertainty.

Detailed test design may continue immediately before implementation.

### Step 13: Establish hierarchy and dependencies

Associate work items with their parent epic or story.

Identify blocking dependencies and required sequencing.

Avoid estimating the same work at multiple hierarchy levels.

### Step 14: Estimate and prioritize

Estimate sufficiently understood work using the project's relative estimation method.

Timebox research spikes.

Consider product value, urgency, risk, dependencies, and release objectives.

Split or investigate work that remains excessively large or uncertain.

### Step 15: Evaluate readiness

Apply the Definition of Ready.

Confirm that the work has:

- A clear objective.
- Understood scope.
- Observable acceptance criteria.
- Identified dependencies.
- Sufficiently understood technical risk.
- A feasible verification approach.
- An appropriate estimate or research timebox.

### Step 16: Update the backlog

Record refined work in the project management system.

Assign appropriate classifications, labels, parent relationships, priorities, estimates, and release milestones.

Keep ready but unselected work in the Product Backlog.

Assign sprint iterations during sprint planning.

## Decision Rules

- Decompose by independently verifiable outcomes, not programming activities.
- Prefer vertical slices over isolated architectural layers.
- Do not create a separate testing issue merely because a story requires tests.
- Include normal verification effort within implementation estimates.
- Create separate verification work when it delivers a shared capability, substantial infrastructure, or independently meaningful risk reduction.
- Refine near-term work in detail; retain distant work at lower resolution.
- Do not treat unresolved assumptions as confirmed requirements.

## Completion Criteria

- Capability scope and success criteria are understood.
- Near-term work has been decomposed.
- Acceptance scenarios and preliminary verification intent exist.
- Significant dependencies and uncertainties are identified.
- Candidate work satisfies readiness expectations.

## Exception Handling

Return affected work to refinement when new evidence invalidates requirements, feasibility, acceptance criteria, or verification assumptions.

Update dependent work rather than preserving an obsolete plan.

## Related Documents

- Testing and Verification Standard.
- Architecture and Technical Design Runbook.
- Test Design Runbook.
- Sprint Preparation and Planning Runbook.
