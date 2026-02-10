# Feature Specification: Core Checklist MVP

**Feature Branch**: `001-core-checklist-mvp`
**Created**: 2026-02-10
**Status**: Draft
**Input**: User description: "Core MVP checklist app for helping people relocate their dogs from Israel to the US"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Check Eligibility Before Starting (Priority: P1)

Before seeing the checklist, a first-time user answers a few quick
questions to confirm their dog is eligible for relocation. The app
checks for absolute blockers — conditions that would make the
process impossible or require a fundamentally different path.

**Why this priority**: Showing a 12-step checklist to someone
whose dog cannot legally enter the US wastes their time and creates
false hope. The eligibility check prevents this and builds trust.

**Independent Test**: Open the app, answer the prerequisite
questions for an eligible dog, and see the checklist. Then restart
and answer for a dog under 6 months old — confirm a blocker
message appears instead of the checklist.

**Acceptance Scenarios**:

1. **Given** a new user opens the app, **When** the app loads,
   **Then** they see a short eligibility questionnaire before the
   main checklist.
2. **Given** a user is answering prerequisites, **When** they
   indicate their dog is under 6 months old at the planned travel
   date, **Then** the app shows a blocker message: the dog must be
   at least 6 months old to enter the US (CDC requirement), with a
   link to the CDC source.
3. **Given** a user indicates their dog is a brachycephalic
   (snub-nosed) breed over 9 kg, **When** they complete the
   questionnaire, **Then** the app warns that this dog cannot fly
   on El Al (the primary direct carrier) in cabin or cargo, and
   advises researching alternative carriers.
4. **Given** a user indicates their dog is an Israeli-classified
   dangerous breed, **When** they complete the questionnaire,
   **Then** the app shows a warning that export paperwork is more
   complex and recommends consulting Israeli Veterinary Services
   directly — but does NOT block them from the checklist.
5. **Given** a user's dog passes all eligibility checks, **When**
   they complete the questionnaire, **Then** the app proceeds to
   the main checklist view.
6. **Given** a user has previously completed the eligibility check,
   **When** they reopen the app, **Then** they go directly to the
   checklist (eligibility is not re-asked unless they reset).

**Prerequisite questions** (MVP):
- How old will your dog be on your travel date? (Under 6 months /
  6 months or older)
- Is your dog a snub-nosed (brachycephalic) breed? (Yes / No /
  Not sure) — if yes: What is your dog's weight? (Under 9 kg /
  9 kg or over)
- Is your dog on Israel's restricted breed list? (Yes / No /
  Not sure) — with a list of the 9 breeds shown for reference

---

### User Story 2 - View and Complete the Relocation Checklist (Priority: P1)

A user who has passed the eligibility check sees a clear, ordered
checklist of every step required to bring their dog from Israel to
the United States. Each item shows a short description and a
timeframe indicator (e.g., "6+ months before travel", "10 days
before travel"). The user can check off items as they complete
them, and their progress is saved between sessions.

**Why this priority**: This is the core value proposition — without
a complete, browsable checklist the app has no reason to exist. A
user who can see all the steps and track completion already gets
significant value.

**Independent Test**: Complete the eligibility check with an
eligible dog, see the full checklist, check off 3 items, close and
reopen the app, and confirm those 3 items remain checked.

**Acceptance Scenarios**:

1. **Given** a user has passed the eligibility check, **When** the
   checklist loads, **Then** they see an ordered checklist of all
   relocation steps grouped by phase (e.g., "Early Preparation",
   "1-2 Months Before Travel", "Travel Week").
2. **Given** a user is viewing the checklist, **When** they tap a
   checklist item to mark it complete, **Then** the item shows as
   completed with a visual indicator and progress is persisted.
3. **Given** a user has previously checked off items, **When** they
   reopen the app, **Then** their progress is fully restored.
4. **Given** a user has completed some items, **When** they view
   the checklist, **Then** they see an overall progress indicator
   (e.g., "7 of 15 steps complete").

---

### User Story 3 - Set Travel Date and See Personalized Timeline (Priority: P2)

A user enters their planned travel date. The app calculates
backward from that date and shows when each checklist step needs
to be completed. Steps that are overdue or coming up soon are
visually highlighted.

**Why this priority**: A static checklist is helpful, but a
personalized timeline transforms it from a reference document into
an actionable plan. This is the key differentiator from a simple
PDF guide.

**Independent Test**: Enter a travel date 3 months from now, see
calculated deadlines for each step, confirm overdue steps are
flagged, change the travel date and confirm deadlines update.

**Acceptance Scenarios**:

1. **Given** a user has not set a travel date, **When** they view
   the checklist, **Then** each item shows a relative timeframe
   (e.g., "6+ months before travel") instead of a specific date.
2. **Given** a user sets a travel date, **When** the date is saved,
   **Then** each checklist item displays a concrete deadline date
   calculated from the travel date.
3. **Given** a user has a travel date set and a step's deadline has
   passed without completion, **When** they view the checklist,
   **Then** the overdue step is visually highlighted as urgent.
4. **Given** a user changes their travel date, **When** the new
   date is saved, **Then** all deadlines recalculate immediately.

---

### User Story 4 - View Detailed Guidance for Each Step (Priority: P3)

A user taps on a checklist item to expand it and see detailed
instructions: what exactly needs to be done, where to go, what
documents to bring, how long it takes, and links to the official
source for that requirement.

**Why this priority**: The checklist titles alone are not enough
for someone unfamiliar with the process. Detailed guidance per
step makes the app self-contained, but the checklist itself (US2)
and timeline (US3) deliver value even without it.

**Independent Test**: Tap on the "Rabies Titer Test" checklist
item, see a detailed explanation with timeframes, instructions,
and a link to the relevant authority. Confirm the link opens.

**Acceptance Scenarios**:

1. **Given** a user is viewing the checklist, **When** they tap on
   a checklist item, **Then** it expands to show detailed guidance
   including: what to do, where to go, what to bring, estimated
   time/cost, and a link to the official source.
2. **Given** a user is viewing an expanded step, **When** they tap
   the source link, **Then** it opens the authoritative external
   website (e.g., CDC, USDA APHIS, Israeli Veterinary Services).
3. **Given** a user is viewing an expanded step that has
   time-sensitive requirements, **When** they read the guidance,
   **Then** the specific timeframe window is clearly stated
   (e.g., "Health certificate must be issued within 10 days of
   departure").

---

### Edge Cases

- What happens when a user sets a travel date that is too soon to
  complete all remaining steps? The app MUST warn the user which
  steps cannot be completed in time.
- What happens when a user has no internet connection? Checklist
  state and all guidance content MUST be available offline. Only
  external source links require connectivity.
- What happens when a user unchecks a previously completed item?
  The item reverts to incomplete and progress updates accordingly.
- What happens when a user wants to start over? The app MUST
  provide a way to reset all progress (with a confirmation prompt
  to prevent accidental data loss).

## Clarifications

### Session 2026-02-10

- Q: What language should the app content be in? → A: English only.
- Q: Can users check off steps in any order? → A: Yes, flexible. Order is visual only, not enforced.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST present an eligibility questionnaire
  before showing the main checklist on first use.
- **FR-002**: System MUST block access to the checklist and show
  a clear explanation if the dog is under 6 months old at the
  planned travel date (CDC absolute requirement).
- **FR-003**: System MUST warn (but not block) if the dog is a
  brachycephalic breed over 9 kg, explaining that El Al cannot
  transport them and alternative carriers must be researched.
- **FR-004**: System MUST warn (but not block) if the dog is on
  Israel's restricted breed list (Pit Bull, Amstaff, Staffordshire
  Bull Terrier, Bull Terrier, Rottweiler, Dogo Argentino, Fila
  Brasileiro, Japanese Tosa, American Bully), advising the user
  to consult Israeli Veterinary Services for export paperwork.
- **FR-005**: System MUST persist eligibility answers so returning
  users skip directly to the checklist.
- **FR-006**: System MUST display a complete, ordered checklist of
  all steps required to relocate a dog from Israel to the US.
- **FR-007**: System MUST organize checklist items into logical
  time-based phases (e.g., "Early Preparation", "1-2 Months
  Before", "Travel Week", "Upon Arrival").
- **FR-008**: Users MUST be able to mark checklist items as
  complete or incomplete, in any order. Step ordering is visual
  (reflecting the recommended sequence) but not enforced.
- **FR-009**: System MUST persist checklist completion state
  locally so progress survives app restarts.
- **FR-010**: System MUST display an overall progress indicator
  showing completed vs. total steps.
- **FR-011**: Users MUST be able to enter and update a target
  travel date.
- **FR-012**: System MUST calculate concrete deadline dates for
  each step based on the travel date and the step's required
  lead time.
- **FR-013**: System MUST visually distinguish overdue steps,
  upcoming steps (within 2 weeks of deadline), and future steps.
- **FR-014**: System MUST warn the user when their travel date is
  too soon to complete all remaining unchecked steps.
- **FR-015**: Each checklist item MUST be expandable to show
  detailed guidance text.
- **FR-016**: Detailed guidance MUST include a link to the
  authoritative source for that requirement.
- **FR-017**: All checklist content and guidance MUST be available
  offline (external links excepted).
- **FR-018**: System MUST cover the standard single-dog,
  direct-flight, non-restricted-breed scenario for the MVP.

### Assumptions

- The MVP covers the most common scenario: one dog, standard breed
  (not on any restricted breed list), direct flight from Israel to
  the US.
- Multi-dog support, breed-specific restrictions, and connecting
  flights are deferred to future features.
- The app is mobile-first but the spec does not prescribe native
  vs. web — that is a planning decision.
- Regulatory data (checklist steps, timeframes, source URLs) is
  bundled with the app at build time for the MVP. A dynamic update
  mechanism is deferred.
- Users have a basic understanding of the relocation intent; the
  app does not need to explain why relocation requires these steps.
- The app is English-only. No localization or RTL layout support
  is required for the MVP.

### Key Entities

- **EligibilityCheck**: The user's answers to prerequisite
  questions. Key attributes: dog age category (under 6 months /
  6+ months), is brachycephalic (yes/no/unsure), dog weight
  category if brachycephalic (under 9 kg / 9+ kg), is restricted
  breed (yes/no/unsure), eligibility result (eligible / blocked /
  warnings).
- **ChecklistStep**: A single required action in the relocation
  process. Key attributes: title, phase, relative timeframe
  (days before travel), detailed guidance text, source URL,
  completion status.
- **UserProfile**: The user's saved state. Key attributes: travel
  date (optional), checklist progress (map of step ID to
  completion status), eligibility answers.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A new user can view the full checklist and understand
  all required steps within 2 minutes of opening the app.
- **SC-002**: A user can set a travel date and see personalized
  deadlines within 30 seconds.
- **SC-003**: Checklist progress persists with 100% reliability
  across app restarts.
- **SC-004**: All guidance content is accessible without an
  internet connection.
- **SC-005**: Every checklist item links to an authoritative source
  that the user can verify independently.
- **SC-006**: A user completing the checklist end-to-end has
  actionable knowledge of every step from first vet visit to US
  arrival.
