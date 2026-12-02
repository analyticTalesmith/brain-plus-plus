# Runbook: Architecture and Technical Design

## Purpose

Establish a proportionate technical design that satisfies requirements, manages architectural risk, and enables incremental implementation and verification.

## Applicability

Applies to new capabilities, significant technical changes, shared interfaces, external integrations, and consequential architectural decisions.

## Triggers

- Existing architecture cannot clearly satisfy a requirement.
- A new architectural boundary or dependency is introduced.
- Technical uncertainty prevents estimation.
- A consequential technology decision is required.
- Implementation reveals invalid architectural assumptions.

## Prerequisites

- Relevant requirements and acceptance criteria exist.
- Existing architectural decisions and constraints are available.

## Inputs

- Refined requirements.
- Acceptance scenarios.
- Quality attributes.
- Existing architecture.
- Architectural decision records.
- Known dependencies and risks.
- Testing and Verification Standard.

## Outputs

- Defined technical approach.
- Relevant architectural models.
- Interface and data contracts.
- Architectural decision records where warranted.
- Identified failure modes.
- Verification boundaries and expectations.
- Implementation work items.

## Procedure

### Step 1: Understand required behavior

Review the governing requirements and acceptance scenarios.

Identify what the architecture must enable.

Distinguish current requirements from speculative future capabilities.

### Step 2: Establish design drivers

Identify relevant quality attributes, including reliability, security, privacy, performance, maintainability, portability, interoperability, testability, and operational complexity.

Prioritize these according to actual requirements and consequences of failure.

### Step 3: Inspect existing architecture

Identify relevant components, responsibilities, interfaces, dependencies, and architectural decisions.

Determine whether existing boundaries can satisfy the requirement.

Avoid introducing abstractions without a demonstrated need.

### Step 4: Establish system boundaries

Identify actors, external systems, trust boundaries, data ownership, persistent state, and system responsibilities.

Create or update a system context diagram when these relationships materially change.

### Step 5: Identify consequential decisions

Identify decisions that affect architecture, quality attributes, dependencies, or future flexibility.

Distinguish significant architectural decisions from routine implementation choices.

### Step 6: Investigate uncertainty

Conduct timeboxed research where evidence is insufficient.

Use documentation review, minimal prototypes, compatibility experiments, security analysis, performance measurements, or failure-mode experiments.

Record findings, limitations, and implications.

### Step 7: Evaluate alternatives

Compare viable approaches against requirements, quality attributes, implementation effort, operational complexity, risks, reversibility, and maintenance costs.

Select the simplest approach that adequately satisfies the design drivers.

### Step 8: Model the proposed design

Create the diagrams necessary to reason about the proposed architecture.

Select diagrams according to the question being answered:

| Question                                       | Model                  |
| ---------------------------------------------- | ---------------------- |
| Who interacts with the system?                 | System context diagram |
| What runtime applications and stores exist?    | Container diagram      |
| How are responsibilities separated?            | Component diagram      |
| How do components interact over time?          | Sequence diagram       |
| How does a workflow branch?                    | Activity diagram       |
| Which state transitions are valid?             | State machine          |
| How is information represented?                | Data model             |
| Where does information cross trust boundaries? | Data flow diagram      |
| Where does software execute?                   | Deployment diagram     |

Model significant normal and failure paths where applicable.

Do not create diagrams solely to satisfy documentation requirements.

### Step 9: Define interfaces and contracts

Establish:

- Component responsibilities.
- Inputs and outputs.
- Data schemas.
- Preconditions and postconditions.
- Error behavior.
- Side effects.
- State ownership.
- Dependency expectations.
- Security and authorization requirements.

Distinguish externally observable contracts from private implementation details.

### Step 10: Analyze failure modes

Identify applicable failures involving invalid input, external services, timeouts, partial completion, concurrency, resource exhaustion, incompatible data, unauthorized operations, and data loss.

For each significant failure, establish expected behavior and recovery or containment strategies.

### Step 11: Design for verification

Determine how component behavior and interactions can be observed and controlled.

Introduce dependency injection, deterministic clocks, controlled randomness, isolated environments, or other testability mechanisms where justified.

Do not introduce unnecessary abstractions solely to increase mockability.

Preserve the ability to exercise real boundaries that contribute to architectural risk.

### Step 12: Select verification boundaries

Follow the Test Design Runbook.

Map significant contracts and failure modes to applicable verification layers.

Prefer static guarantees where sufficient.

Identify interactions requiring real integration or protocol verification.

Reserve expensive system-level checks for behavior that cannot be adequately verified at cheaper boundaries.

For AI-powered behavior, distinguish structural guarantees from semantic quality expectations.

### Step 13: Record architectural decisions

Create ADRs for consequential decisions.

Document context, drivers, alternatives, selected approach, rationale, consequences, and reconsideration criteria.

Reference relevant architectural models and verification implications.

### Step 14: Decompose implementation

Identify cohesive, independently verifiable implementation outcomes.

Establish dependencies and integration ordering.

Include relevant verification activities within the work that introduces the behavior.

### Step 15: Review the design

Evaluate whether the design:

- Satisfies requirements.
- Addresses significant failure modes.
- Preserves meaningful architectural boundaries.
- Supports effective verification.
- Avoids unnecessary complexity.
- Can be implemented incrementally.

Revise the design when deficiencies are identified.

### Step 16: Establish implementation readiness

Update affected work items with technical considerations, ADR references, relevant diagrams, contract expectations, dependencies, and verification requirements.

## Decision Rules

- Design detail is proportional to uncertainty, risk, and cost of reversal.
- Establish architectural feasibility before committing to dependent implementation.
- Establish detailed contracts before implementing the behavior that depends on them.
- Create diagrams before implementation when they materially improve reasoning.
- Update living diagrams when implementation changes the architecture.
- Record architectural decisions rather than every implementation choice.
- Treat testability as a quality attribute, not a justification for arbitrary abstraction.

## Completion Criteria

- The proposed approach satisfies the governing requirements.
- Significant architectural decisions are recorded.
- Relevant contracts and failure modes are understood.
- Verification boundaries are established.
- Implementation can proceed incrementally.

## Exception Handling

When implementation invalidates the design:

1. Identify the invalid assumption.
2. Assess affected requirements, contracts, and dependencies.
3. Revise the design.
4. Supersede ADRs where appropriate.
5. Update verification expectations.
6. Resume implementation against the revised specification.

## Related Documents

- Testing and Verification Standard.
- Epic and Backlog Refinement Runbook.
- Test Design Runbook.
- Sprint Preparation and Planning Runbook.
- Living-Suite Handoff Runbook.
