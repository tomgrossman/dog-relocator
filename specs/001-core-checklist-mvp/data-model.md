# Data Model: Core Checklist MVP

**Branch**: `001-core-checklist-mvp` | **Date**: 2026-02-10

## Entities

### ChecklistPhase

Represents a time-based grouping of checklist steps.

```typescript
type ChecklistPhase =
  | "early-preparation"      // 6+ months before travel
  | "documentation-prep"     // 1-2 months before travel
  | "final-documentation"    // 30 days before travel
  | "travel-week"            // 7-10 days before travel
  | "day-of-travel"          // Day of departure
  | "upon-arrival";          // At US airport + after
```

**Display labels**:

| Phase ID | Display Label | Timeframe |
|----------|--------------|-----------|
| early-preparation | Early Preparation | 6+ months before |
| documentation-prep | Documentation Preparation | 1-2 months before |
| final-documentation | Final Documentation | ~30 days before |
| travel-week | Travel Week | 7-10 days before |
| day-of-travel | Day of Travel | Day of departure |
| upon-arrival | Upon Arrival | At destination |

### ChecklistStep

A single required action in the relocation process. This is
**static data** bundled with the app at build time.

```typescript
interface ChecklistStep {
  /** Unique identifier, e.g., "microchip" */
  id: string;

  /** Display order within the full checklist (1-12) */
  order: number;

  /** Which phase this step belongs to */
  phase: ChecklistPhase;

  /** Short title, e.g., "Microchip Implantation" */
  title: string;

  /** One-line summary shown in the collapsed checklist view */
  summary: string;

  /**
   * Days before travel this step should be completed.
   * Positive number = days before travel date.
   * 0 = day of travel.
   * Negative number = after arrival.
   * Used to calculate concrete deadlines from travel date.
   */
  daysBeforeTravel: number;

  /**
   * Human-readable relative timeframe shown when no travel
   * date is set, e.g., "6+ months before travel".
   */
  relativeTimeframe: string;

  /** Detailed guidance (US3). Markdown-formatted string. */
  guidance: string;

  /** URL to the authoritative source for this requirement */
  sourceUrl: string;

  /** Source authority name, e.g., "CDC", "Israel Ministry of Agriculture" */
  sourceAuthority: string;
}
```

**Validation rules**:
- `id` must be unique across all steps.
- `order` must be unique and sequential (1-12).
- `sourceUrl` must be a valid URL.
- `daysBeforeTravel` must be a finite integer.

### EligibilityAnswers

The user's responses to the prerequisite eligibility check.

```typescript
type AgeCategory = "under-6-months" | "6-months-or-older";
type YesNoUnsure = "yes" | "no" | "unsure";
type WeightCategory = "under-9kg" | "9kg-or-over";

type EligibilityResult = "eligible" | "blocked" | "warnings";

interface EligibilityAnswers {
  /** Dog's age relative to planned travel date */
  ageCategory: AgeCategory;

  /** Whether the dog is a brachycephalic (snub-nosed) breed */
  isBrachycephalic: YesNoUnsure;

  /** Dog's weight — only relevant if brachycephalic */
  weightCategory: WeightCategory | null;

  /** Whether the dog is on Israel's restricted breed list */
  isRestrictedBreed: YesNoUnsure;

  /** Computed eligibility result */
  result: EligibilityResult;

  /** Warning messages to display (empty if no warnings) */
  warnings: string[];
}
```

**Eligibility rules**:
- `ageCategory === "under-6-months"` → result = `"blocked"`.
  Reason: CDC requires dogs to be at least 6 months old. No
  exceptions. Source: CDC.
- `isBrachycephalic === "yes" && weightCategory === "9kg-or-over"`
  → result = `"warnings"`. Warning: Dog cannot fly on El Al in
  cabin or cargo. Must research alternative carriers.
- `isRestrictedBreed === "yes"` → result = `"warnings"`. Warning:
  Export paperwork is more complex. Contact Israeli Veterinary
  Services.
- Multiple warnings can stack. If no blockers and no warnings,
  result = `"eligible"`.

**Israel's restricted breed list** (static data):
Pit Bull Terrier, American Staffordshire Bull Terrier, Staffordshire
Bull Terrier, Bull Terrier, Rottweiler, Dogo Argentino, Fila
Brasileiro, Japanese Tosa, American Bully.

### UserState

The user's persisted state. Stored in localStorage as JSON.

```typescript
interface UserState {
  /** ISO date string (YYYY-MM-DD) or null if not set */
  travelDate: string | null;

  /** Eligibility check answers, null if not yet completed */
  eligibility: EligibilityAnswers | null;

  /** Map of step ID to completion status */
  completedSteps: Record<string, boolean>;
}
```

**Default value** (new user):

```typescript
const DEFAULT_USER_STATE: UserState = {
  travelDate: null,
  eligibility: null,
  completedSteps: {},
};
```

**Persistence rules**:
- Stored under localStorage key `"dog-relocator-state"`.
- Written on every state change (toggle step, set date).
- Read once on app startup; used to hydrate React state.
- If localStorage value is missing or unparseable, fall back
  to `DEFAULT_USER_STATE`.

### Derived Types (computed, not stored)

```typescript
type StepStatus = "overdue" | "upcoming" | "future" | "no-date";

interface StepWithDeadline {
  step: ChecklistStep;
  isCompleted: boolean;

  /** Concrete deadline date if travel date is set, null otherwise */
  deadline: Date | null;

  /** Visual status for deadline coloring */
  status: StepStatus;
}
```

**Status calculation rules**:
- If no travel date set: status = `"no-date"` for all steps.
- If travel date set:
  - `"overdue"`: deadline < today AND step not completed.
  - `"upcoming"`: deadline is within 14 days from today AND
    step not completed.
  - `"future"`: deadline is more than 14 days away OR step
    is completed.
- Deadline = travel date minus `daysBeforeTravel` days.
  For steps with `daysBeforeTravel <= 0`, deadline = travel
  date + abs(daysBeforeTravel).

## State Transitions

### ChecklistStep completion

```
Incomplete --[user taps checkbox]--> Complete
Complete   --[user taps checkbox]--> Incomplete
```

No cascading effects. Steps are independent.

### Travel date

```
Not set --[user enters date]--> Set
Set     --[user changes date]--> Set (all deadlines recalculate)
Set     --[user clears date]-->  Not set (revert to relative timeframes)
```

### Reset all progress

```
Any state --[user confirms reset]--> DEFAULT_USER_STATE
```

Requires confirmation dialog before executing.

## Checklist Data (12 Steps)

| Order | ID | Phase | Title | Days Before |
|-------|----|-------|-------|-------------|
| 1 | microchip | early-preparation | Microchip Implantation | 180 |
| 2 | rabies-vaccine | early-preparation | Rabies Vaccination | 120 |
| 3 | titer-test | early-preparation | Rabies Titer Test | 90 |
| 4 | reserve-facility | documentation-prep | Reserve CDC Animal Care Facility | 45 |
| 5 | book-flight | documentation-prep | Book Airline Travel | 45 |
| 6 | export-certificate | documentation-prep | Israeli Export Health Certificate | 30 |
| 7 | cdc-vaccination-form | final-documentation | CDC Foreign Rabies Vaccination Form | 30 |
| 8 | cdc-import-form | travel-week | Complete CDC Dog Import Form | 7 |
| 9 | pre-travel-vet | travel-week | Pre-Travel Veterinary Health Check | 10 |
| 10 | assemble-documents | day-of-travel | Assemble All Documents | 0 |
| 11 | facility-processing | upon-arrival | Processing at CDC Facility | -1 |
| 12 | state-requirements | upon-arrival | Check State Requirements | -1 |
