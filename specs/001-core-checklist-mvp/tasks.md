# Tasks: Core Checklist MVP

**Input**: Design documents from `/specs/001-core-checklist-mvp/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/checklist-data.ts

**Tests**: Not requested in spec (constitution: "Flexible"). Test tasks omitted.

**Organization**: Tasks grouped by user story for independent implementation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1, US2, US3, US4 (maps to spec user stories)
- File paths are relative to repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Scaffold Vite + React + TypeScript project with all dependencies

- [ ] T001 Initialize Vite project with react-ts template at repository root using `npm create vite@latest . -- --template react-ts`
- [ ] T002 Install runtime dependency: `npm install vite-plugin-pwa`
- [ ] T003 Install dev dependencies: `npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`
- [ ] T004 Configure vite.config.ts with VitePWA plugin (registerType: autoUpdate, workbox globPatterns, manifest with app name "Dog Relocator" and icons)
- [ ] T005 Update tsconfig.json to enforce strict: true and set target: ES2020, module: ESNext per constitution
- [ ] T006 [P] Create directory structure: src/components/, src/data/, src/hooks/, src/types/, public/

**Checkpoint**: `npm run dev` starts without errors, empty app loads at localhost:5173

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, static data, persistence hook, and app shell that ALL user stories depend on

**CRITICAL**: No user story work can begin until this phase is complete

- [ ] T007 Define all shared TypeScript types in src/types/index.ts — copy types from contracts/checklist-data.ts: ChecklistPhase, PhaseInfo, ChecklistStep, EligibilityAnswers (AgeCategory, YesNoUnsure, WeightCategory, EligibilityResult), UserState, DEFAULT_USER_STATE, LOCAL_STORAGE_KEY, StepStatus, StepWithDeadline
- [ ] T008 [P] Create static checklist data in src/data/checklist.ts — define PHASES array (6 phases with id, label, timeframe) and CHECKLIST_STEPS array (all 12 steps with id, order, phase, title, summary, daysBeforeTravel, relativeTimeframe, guidance text, sourceUrl, sourceAuthority) using research.md as the source for content and URLs
- [ ] T009 [P] Create breed data in src/data/breeds.ts — export RESTRICTED_BREEDS array (9 Israeli dangerous breeds: Pit Bull Terrier, American Staffordshire Bull Terrier, Staffordshire Bull Terrier, Bull Terrier, Rottweiler, Dogo Argentino, Fila Brasileiro, Japanese Tosa, American Bully) and BRACHYCEPHALIC_BREEDS array (Pug, Boxer, English Bulldog, French Bulldog, Shih Tzu, Boston Terrier, Pekingese, Shar-Pei, Chow Chow)
- [ ] T010 [P] Implement useChecklistState hook in src/hooks/useChecklistState.ts — reads UserState from localStorage on mount (falls back to DEFAULT_USER_STATE if missing/corrupt), exposes: state, toggleStep(stepId), setTravelDate(date), setEligibility(answers), resetAll() — writes to localStorage on every mutation
- [ ] T011 [P] Create global styles in src/index.css — mobile-first CSS reset, base typography, CSS custom properties for colors (overdue: red, upcoming: amber, future: neutral, completed: green)
- [ ] T012 Create App.tsx shell — uses useChecklistState hook, conditionally renders EligibilityCheck (if state.eligibility is null) or ChecklistView (if eligibility completed and not blocked), passes state and handlers as props

**Checkpoint**: App compiles, shows empty shell, localStorage read/write works

---

## Phase 3: User Story 1 - Check Eligibility Before Starting (Priority: P1)

**Goal**: First-time users answer prerequisite questions to confirm their dog can relocate. Blockers prevent checklist access. Warnings inform but allow proceeding.

**Independent Test**: Open app → see questionnaire → answer for eligible dog → see checklist. Restart → answer under-6-months → see blocker message.

### Implementation for User Story 1

- [ ] T013 [US1] Implement EligibilityCheck component in src/components/EligibilityCheck.tsx — renders 3 sequential questions: (1) age category radio (under 6 months / 6+ months), (2) brachycephalic radio (yes/no/not sure) with conditional weight question (under 9kg / 9kg+) if yes, (3) restricted breed radio (yes/no/not sure) with collapsible list of 9 breeds for reference. Computes EligibilityResult per data-model rules. On submit: calls setEligibility(answers) prop. If blocked: shows blocker message with CDC source link. If warnings: shows warning banners with proceed button. If eligible: auto-proceeds.
- [ ] T014 [US1] Style EligibilityCheck in src/components/EligibilityCheck.module.css — mobile-first layout, clear radio button groups, blocker message styled as red alert box, warning messages as amber alert boxes, prominent proceed/blocked action area
- [ ] T015 [US1] Wire EligibilityCheck into App.tsx — pass setEligibility handler, render when state.eligibility is null, skip (show checklist) when eligibility already saved

**Checkpoint**: US1 independently functional — new user sees questionnaire, eligible dog proceeds to empty checklist area, under-6-month dog sees blocker, brachycephalic/restricted breeds see warnings

---

## Phase 4: User Story 2 - View and Complete the Relocation Checklist (Priority: P1)

**Goal**: Users see the full 12-step checklist grouped by 6 phases, can check/uncheck items, see progress, and progress persists across sessions.

**Independent Test**: Pass eligibility → see 12 items in 6 phase groups → check 3 items → see "3 of 12" progress → close and reopen → 3 items still checked.

### Implementation for User Story 2

- [ ] T016 [US2] Implement ProgressBar component in src/components/ProgressBar.tsx — accepts completedCount and totalCount props, renders a visual progress bar with "X of Y steps complete" text
- [ ] T017 [US2] Style ProgressBar in src/components/ProgressBar.module.css — horizontal bar, filled portion uses completion color, mobile-friendly height
- [ ] T018 [P] [US2] Implement ChecklistItem component in src/components/ChecklistItem.tsx — renders a single step with: checkbox (calls toggleStep on click), title, summary text, relative timeframe badge. Accepts step data, isCompleted, and onToggle props. No expand/detail yet (US4).
- [ ] T019 [P] [US2] Style ChecklistItem in src/components/ChecklistItem.module.css — checkbox with visual completed state (strikethrough or dimmed title), timeframe badge, mobile touch-friendly tap targets (min 44px)
- [ ] T020 [US2] Implement ChecklistView component in src/components/ChecklistView.tsx — maps PHASES array, for each phase renders a section header (phase label + timeframe) then filters and renders ChecklistItem for each step in that phase. Includes ProgressBar at top. Includes reset button that calls resetAll() with window.confirm() dialog.
- [ ] T021 [US2] Style ChecklistView in src/components/ChecklistView.module.css — phase section headers with visual separation, scrollable list, reset button at bottom, mobile-first single-column layout
- [ ] T022 [US2] Wire ChecklistView into App.tsx — pass checklist state (completedSteps, toggleStep, resetAll), render when eligibility is completed and not blocked

**Checkpoint**: US2 independently functional — full checklist visible, items checkable, progress bar updates, progress persists across reload, reset works with confirmation

---

## Phase 5: User Story 3 - Set Travel Date and See Personalized Timeline (Priority: P2)

**Goal**: Users set a travel date, see concrete deadline dates for each step, overdue and upcoming steps are highlighted, and a warning appears if the date is too soon.

**Independent Test**: Enter date 3 months out → see deadlines → confirm overdue steps flagged → change date → deadlines update.

### Implementation for User Story 3

- [ ] T023 [US3] Implement useTravelDate hook in src/hooks/useTravelDate.ts — accepts travelDate (string|null) and checklist steps, returns StepWithDeadline[] array. For each step: calculates deadline = travelDate - daysBeforeTravel (or + abs for negative values). Computes status: overdue (past + uncompleted), upcoming (within 14 days + uncompleted), future (else). Also returns tooSoonSteps: uncompleted steps whose deadline has already passed.
- [ ] T024 [US3] Implement TravelDatePicker component in src/components/TravelDatePicker.tsx — renders a date input (type="date") with label "Planned travel date". On change calls setTravelDate prop. Shows clear button when date is set. If tooSoonSteps is non-empty, renders a warning banner listing which steps cannot be completed in time.
- [ ] T025 [US3] Style TravelDatePicker in src/components/TravelDatePicker.module.css — date input with clear button, warning banner styled as amber alert, mobile-friendly
- [ ] T026 [US3] Update ChecklistItem in src/components/ChecklistItem.tsx — accept optional deadline (Date|null) and status (StepStatus) props. When deadline is set: show formatted date instead of relative timeframe. Apply status-based CSS class (overdue: red, upcoming: amber, future: default).
- [ ] T027 [US3] Update ChecklistItem.module.css — add overdue, upcoming, and no-date status color classes
- [ ] T028 [US3] Integrate TravelDatePicker and deadline display into ChecklistView — add TravelDatePicker below ProgressBar, use useTravelDate hook to compute deadlines, pass deadline/status to each ChecklistItem

**Checkpoint**: US3 independently functional — date picker works, deadlines calculated and displayed, overdue/upcoming coloring applied, too-soon warning shown, date change recalculates instantly

---

## Phase 6: User Story 4 - View Detailed Guidance for Each Step (Priority: P3)

**Goal**: Users tap a checklist item to expand and see detailed instructions, timeframes, and a link to the authoritative source.

**Independent Test**: Tap "Rabies Titer Test" → see detailed guidance with instructions and CDC link → tap link → opens external site.

### Implementation for User Story 4

- [ ] T029 [US4] Implement StepDetail component in src/components/StepDetail.tsx — renders expanded guidance for a step: guidance text (plain text with paragraphs), source authority name, source URL as external link (target="_blank" rel="noopener noreferrer"). Accepts a ChecklistStep prop.
- [ ] T030 [US4] Style StepDetail in src/components/StepDetail.module.css — indented below the checklist item, distinct background, source link styled as button/pill, readable paragraph text
- [ ] T031 [US4] Update ChecklistItem in src/components/ChecklistItem.tsx — add expand/collapse toggle (tap on title area, not checkbox). Track local isExpanded state. When expanded, render StepDetail below the item summary.
- [ ] T032 [US4] Update ChecklistItem.module.css — add expanded state styles, expand/collapse chevron indicator, smooth transition

**Checkpoint**: US4 independently functional — items expand on tap, guidance text readable, source links work, collapse on second tap

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: PWA assets, offline verification, final quality pass

- [ ] T033 [P] Add PWA icons to public/ — create pwa-192x192.png and pwa-512x512.png (simple dog/paw icon or placeholder)
- [ ] T034 [P] Add favicon.ico and apple-touch-icon to public/ and reference in index.html
- [ ] T035 Verify offline mode — run `npm run build && npm run preview`, open in browser, go to DevTools Network → Offline, confirm app loads and all content accessible
- [ ] T036 Run quickstart.md validation checklist — verify all 5 items pass
- [ ] T037 Final TypeScript strict compliance check — run `npx tsc --noEmit` and fix any errors

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Phase 2 — specifically T007 (types), T009 (breeds), T010 (hook), T012 (App shell)
- **US2 (Phase 4)**: Depends on Phase 2 + US1 (T015 wires eligibility gate into App.tsx)
- **US3 (Phase 5)**: Depends on Phase 4 (extends ChecklistItem and ChecklistView)
- **US4 (Phase 6)**: Depends on Phase 4 (extends ChecklistItem)
- **Polish (Phase 7)**: Depends on all user stories complete

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 2. No dependencies on other stories.
- **US2 (P1)**: Can start after Phase 2 + US1. Needs eligibility gate in App.tsx.
- **US3 (P2)**: Depends on US2. Extends ChecklistItem and ChecklistView with deadline display.
- **US4 (P3)**: Depends on US2. Extends ChecklistItem with expand/detail. Can run in parallel with US3.

### Within Each User Story

- Component implementation before styling (same-component CSS can be parallel)
- Core component before integration with App.tsx/parent
- Story complete before moving to next priority

### Parallel Opportunities

- Phase 1: T006 can run in parallel with T001-T005
- Phase 2: T008, T009, T010, T011 can all run in parallel (after T007)
- Phase 4: T016+T017 (ProgressBar) can run in parallel with T018+T019 (ChecklistItem)
- Phase 5 and Phase 6 (US3 and US4) can run in parallel after US2 completes
- Phase 7: T033 and T034 can run in parallel

---

## Implementation Strategy

### MVP First (US1 + US2)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: US1 — Eligibility Check
4. Complete Phase 4: US2 — Core Checklist
5. **STOP and VALIDATE**: Eligibility → checklist flow works, progress persists, reset works
6. Deploy/demo — app is usable with static timeframes and basic checklist

### Incremental Delivery

1. Setup + Foundational → project compiles
2. US1 (Eligibility) → first user-facing screen
3. US2 (Checklist) → core value delivered (MVP!)
4. US3 (Timeline) → personalized deadlines, overdue warnings
5. US4 (Guidance) → detailed step-by-step instructions
6. Polish → PWA icons, offline verification, final QA

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- All 12 checklist steps' content (titles, summaries, guidance, source URLs) comes from research.md
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Guidance text in src/data/checklist.ts is plain text (not markdown) for MVP simplicity
