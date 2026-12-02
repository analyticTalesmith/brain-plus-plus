# Runbook: Sprint Preparation and Planning

## Purpose

Select a coherent and achievable increment of work that advances product objectives while respecting capacity, dependencies, uncertainty, and verification requirements.

## Applicability

Applies to iterative development using Scrum, Scrumban, or comparable sprint-based planning.

## Triggers

- An upcoming sprint requires preparation.
- The previous sprint approaches completion.
- A significant change requires replanning.

## Prerequisites

- A product roadmap or prioritized backlog exists.
- Current delivery status is available.
- Development capacity can be assessed.

## Inputs

- Product roadmap.
- Release objectives.
- Refined backlog.
- Current architecture.
- Previous sprint outcomes.
- Available capacity.
- Known risks and dependencies.
- Verification requirements.
- Retrospective findings.

## Outputs

- Sprint goal.
- Selected and prioritized work.
- Sprint assignments.
- Preliminary implementation ordering.
- Verification expectations.
- Recorded sprint forecast.

## Procedure

### Step 1: Inspect the current state

Review delivered capabilities, unfinished work, defects, technical debt, release objectives, verification health, and retrospective findings.

Establish the actual starting state.

### Step 2: Identify the next meaningful outcome

Determine which capability, risk reduction, or engineering improvement should be delivered next.

Prefer outcomes that contribute directly to product or release objectives.

### Step 3: Establish the sprint goal

Write a concise statement describing the intended outcome.

Avoid defining the goal as a list of tasks.

### Step 4: Identify candidate work

Select relevant stories, tasks, defects, and spikes from the Product Backlog.

Include work across multiple epics when necessary to achieve a coherent increment.

### Step 5: Evaluate requirements readiness

Confirm that candidate work has clear objectives, understood scope, observable acceptance criteria, and identified dependencies.

Return insufficiently understood work to refinement.

### Step 6: Evaluate architectural readiness

Determine whether consequential technical decisions, dependencies, and contracts are sufficiently understood.

Identify design activities that must precede implementation.

Do not require exhaustive detailed design for the entire sprint.

### Step 7: Evaluate verification readiness

Confirm that candidate work has a feasible verification approach.

Identify required environments, fixtures, test infrastructure, evaluation datasets, and external dependencies.

Determine whether the intended behavior can be verified within the proposed sprint.

### Step 8: Assess capacity

Consider available development time, existing obligations, maintenance work, research uncertainty, interruptions, and previous delivery experience.

Reserve capacity for unexpected work.

### Step 9: Estimate work

Estimate sufficiently understood implementation work using relative story points or the project's selected estimation method.

Include design, implementation, verification, review, living-suite handoff, and integration effort.

Timebox research spikes.

Avoid double-counting parent and child work.

### Step 10: Select the sprint forecast

Select a coherent collection of work that advances the sprint goal.

Balance value, capacity, dependencies, and uncertainty.

Prefer complete vertical slices over disconnected partial implementations.

### Step 11: Establish preliminary ordering

Identify blocking dependencies and likely sequencing.

Prioritize risk-reducing research and prerequisite contracts where appropriate.

Treat ordering as adaptable rather than immutable.

### Step 12: Assign project metadata

For selected work, confirm:

- Issue classification.
- Relevant labels.
- Parent relationships.
- Priority.
- Estimate or timebox.
- Sprint iteration.
- Release milestone.
- Sprint Backlog status.

### Step 13: Record the forecast

Record the sprint goal, initially selected work, significant assumptions, known risks, and available capacity.

Preserve the initial forecast sufficiently to distinguish planned work from subsequently added work.

### Step 14: Begin execution

Pull the highest-priority ready item into progress.

Respect work-in-progress limits.

Complete necessary detailed technical design and test design before implementing the corresponding behavior.

## During the Sprint

- Integrate verified work continuously.
- Reassess blockers and dependencies.
- Update requirements and designs when evidence changes.
- Conduct living-suite handoffs for completed implementation work.
- Monitor verification failures and suite health.
- Pull additional ready work when capacity permits.
- Record meaningful deviations from the original forecast.
- Maintain focus on the sprint goal.

## Decision Rules

- Sprint scope is a forecast; the sprint goal provides direction.
- Do not select implementation work whose uncertainty prevents responsible execution.
- Research spikes may be selected specifically to resolve uncertainty.
- Normal verification belongs within the work that introduces behavior.
- Do not defer required testing to a later sprint merely to report implementation as complete.
- Additional work must not compromise the sprint goal or required verification.
- Story points represent relative effort, complexity, and uncertainty rather than fixed hours.

## Completion Criteria

- A coherent sprint goal exists.
- Selected work satisfies readiness expectations.
- Capacity and uncertainty have been considered.
- Required verification is included in the forecast.
- Dependencies and preliminary ordering are understood.
- Selected work is assigned to the sprint.
- Implementation can begin.

## Exception Handling

When the sprint goal becomes invalid or unattainable, reassess selected work and establish a revised objective.

Do not preserve the original forecast at the expense of product value, verification integrity, or engineering quality.

## Related Documents

- Testing and Verification Standard.
- Epic and Backlog Refinement Runbook.
- Architecture and Technical Design Runbook.
- Test Design Runbook.
- Living-Suite Handoff Runbook.
