# Implementation Plan: Core Checklist MVP

**Branch**: `001-core-checklist-mvp` | **Date**: 2026-02-10 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-core-checklist-mvp/spec.md`

## Summary

A mobile-first PWA checklist app that guides users through the
12-step process of relocating a dog from Israel to the United
States. Built as a client-side React SPA with no backend. All
checklist content is bundled at build time. Progress is persisted
in localStorage. The app works fully offline.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)
**Primary Dependencies**: React 19, vite-plugin-pwa
**Storage**: Browser localStorage (single-user, ~1 KB)
**Testing**: Vitest + React Testing Library (dev dependencies)
**Target Platform**: Mobile-first PWA (modern browsers, Chrome/Safari)
**Project Type**: Single project (client-side SPA)
**Performance Goals**: Instant render (<100ms), offline-capable
**Constraints**: Offline-first, no backend, all content bundled
**Scale/Scope**: Single user, 12 checklist steps, 1 screen + expandable detail

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
|-----------|------|--------|
| I. User-First Simplicity | Every screen guides toward a clear next action. Checklists are the core UX pattern. No modal complexity or deep navigation. | PASS — Single-screen checklist with expandable items. No wizards, no nested navigation. |
| II. Data Accuracy | All regulatory info cites a verifiable source. Distinguish general vs. variable guidance. Link to authoritative sources for changing info. | PASS — Each ChecklistStep includes sourceUrl. Research.md documents all 12 steps with CDC/Israeli gov sources. |
| III. Incremental Delivery | Features delivered as small increments. MVP = one complete checklist flow. New features must not break existing flows. | PASS — 3 user stories are independently deliverable (P1 checklist, P2 timeline, P3 detail guidance). |
| Technology Constraints | TypeScript strict, React, dependencies justified. | PASS — Vite + React + TS strict. 1 runtime dep (vite-plugin-pwa, justified for FR-012). CSS Modules built-in. |

No violations. Complexity Tracking section not needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-core-checklist-mvp/
├── plan.md              # This file
├── research.md          # Phase 0: domain + tech research
├── data-model.md        # Phase 1: TypeScript types and data
├── quickstart.md        # Phase 1: developer setup guide
├── contracts/           # Phase 1: data schema
│   └── checklist-data.ts
└── tasks.md             # Phase 2: /speckit.tasks output
```

### Source Code (repository root)

```text
src/
├── App.tsx              # Root component, routing eligibility → checklist
├── main.tsx             # Entry point, React root
├── index.css            # Global reset / base styles
├── data/
│   ├── checklist.ts     # Static checklist step data (12 steps)
│   └── breeds.ts        # Restricted + brachycephalic breed lists
├── components/
│   ├── EligibilityCheck.tsx     # Prerequisite questionnaire
│   ├── EligibilityCheck.module.css
│   ├── ChecklistView.tsx        # Main checklist with phases
│   ├── ChecklistView.module.css
│   ├── ChecklistItem.tsx        # Single step (checkbox + expand)
│   ├── ChecklistItem.module.css
│   ├── ProgressBar.tsx          # Overall progress indicator
│   ├── ProgressBar.module.css
│   ├── TravelDatePicker.tsx     # Date input + deadline calc
│   ├── TravelDatePicker.module.css
│   ├── StepDetail.tsx           # Expanded guidance view
│   └── StepDetail.module.css
├── hooks/
│   ├── useChecklistState.ts     # localStorage persistence
│   └── useTravelDate.ts         # Date + deadline calculations
└── types/
    └── index.ts                 # Shared TypeScript types

public/
├── pwa-192x192.png      # PWA icon
└── pwa-512x512.png      # PWA icon

tests/
├── components/
│   ├── ChecklistView.test.tsx
│   ├── ChecklistItem.test.tsx
│   └── TravelDatePicker.test.tsx
└── hooks/
    ├── useChecklistState.test.ts
    └── useTravelDate.test.ts
```

**Structure Decision**: Single project. No backend, no API. All
source lives under `src/`. The app is a React SPA with two views:
an eligibility check (shown once on first use) and the main
checklist. `App.tsx` routes between them based on saved state.
Checklist and breed data are static TypeScript modules in
`src/data/`. Tests mirror the source structure under `tests/`.
