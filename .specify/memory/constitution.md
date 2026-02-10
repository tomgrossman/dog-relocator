<!--
  Sync Impact Report
  ==================
  Version change: N/A → 1.0.0 (initial ratification)
  Modified principles: N/A (first version)
  Added sections:
    - Core Principles (3): User-First Simplicity, Data Accuracy,
      Incremental Delivery
    - Technology Constraints
    - Development Workflow
    - Governance
  Removed sections: N/A
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ no changes needed
    - .specify/templates/spec-template.md ✅ no changes needed
    - .specify/templates/tasks-template.md ✅ no changes needed
    - .specify/templates/commands/*.md ✅ no command files exist
  Follow-up TODOs: None
-->

# Dog Relocator Constitution

## Core Principles

### I. User-First Simplicity

Relocating a dog internationally is stressful. The app MUST reduce
that stress, never add to it.

- Every screen MUST guide the user toward a clear next action.
- Checklists are the core UX pattern. Avoid modal complexity,
  multi-step wizards, or deeply nested navigation.
- Copy MUST be plain language — no legal jargon or bureaucratic
  phrasing without an accompanying plain-English explanation.
- Features that do not directly help a user complete their
  relocation checklist MUST be deferred or removed.

### II. Data Accuracy

This app advises people on a regulated process involving live
animals. Incorrect guidance can result in denied boarding, rejected
entry, quarantine, or harm to the dog.

- All regulatory information (USDA import requirements, Israeli
  veterinary export rules, airline pet policies) MUST cite a
  verifiable source.
- The app MUST clearly distinguish between general guidance and
  requirements that vary by airline, dog breed, or season.
- When requirements are uncertain or frequently changing, the app
  MUST direct users to the authoritative source rather than present
  potentially stale information as fact.
- Checklist items involving regulatory deadlines (e.g., rabies
  titer test timing, health certificate windows) MUST include the
  specific timeframe and a link to the source.

### III. Incremental Delivery

- Features MUST be delivered as small, independently functional
  increments. Each checklist section MUST provide value even if
  other sections are incomplete.
- A working MVP is one complete checklist flow — from first vet
  visit to arrival in the US — even if it covers only the most
  common scenario (single dog, direct flight, standard breed).
- New features MUST NOT break existing working checklist flows.

## Technology Constraints

- **Language**: TypeScript (strict mode)
- **Frontend**: React
- **Styling**: Decision deferred to planning phase
- **Testing**: Flexible — tests are encouraged but not mandated
  before implementation. Testing strategy is decided per feature.
- All dependencies MUST be justified. Do not add libraries for
  functionality achievable with a few lines of code.

## Development Workflow

- Specification-first: features begin with a spec
  (`/speckit.specify`) before any code is written.
- Commit after each logical unit of work. Prefer small, focused
  commits over large batch commits.
- Code MUST compile and pass any existing tests before being
  committed.

## Governance

- This constitution supersedes ad-hoc decisions. When a practice
  conflicts with a principle above, the principle wins.
- Amendments require:
  1. A written description of the change and its rationale.
  2. An update to this file with an incremented version number.
  3. A review of dependent templates for consistency
     (plan, spec, tasks).
- Version follows semantic versioning:
  - MAJOR: Principle removed or fundamentally redefined.
  - MINOR: New principle or section added, or material expansion.
  - PATCH: Clarifications, wording fixes, non-semantic refinements.

**Version**: 1.0.0 | **Ratified**: 2026-02-10 | **Last Amended**: 2026-02-10
