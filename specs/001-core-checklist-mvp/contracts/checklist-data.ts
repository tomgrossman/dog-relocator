/**
 * Checklist Data Schema
 *
 * This file defines the shape of the static checklist data bundled
 * with the app. It serves as the contract between the data layer
 * (src/data/checklist.ts) and the UI components.
 *
 * NOTE: This is a design artifact, not runtime code. The actual
 * types will live in src/types/index.ts during implementation.
 */

// --- Eligibility Types ---

export type AgeCategory = "under-6-months" | "6-months-or-older";
export type YesNoUnsure = "yes" | "no" | "unsure";
export type WeightCategory = "under-9kg" | "9kg-or-over";
export type EligibilityResult = "eligible" | "blocked" | "warnings";

export interface EligibilityAnswers {
  ageCategory: AgeCategory;
  isBrachycephalic: YesNoUnsure;
  weightCategory: WeightCategory | null;
  isRestrictedBreed: YesNoUnsure;
  result: EligibilityResult;
  warnings: string[];
}

// --- Static Data Types (bundled at build time) ---

export type ChecklistPhase =
  | "early-preparation"
  | "documentation-prep"
  | "final-documentation"
  | "travel-week"
  | "day-of-travel"
  | "upon-arrival";

export interface PhaseInfo {
  id: ChecklistPhase;
  label: string;
  timeframe: string;
}

export interface ChecklistStep {
  id: string;
  order: number;
  phase: ChecklistPhase;
  title: string;
  summary: string;
  daysBeforeTravel: number;
  relativeTimeframe: string;
  guidance: string;
  sourceUrl: string;
  sourceAuthority: string;
}

// --- User State (persisted in localStorage) ---

export interface UserState {
  travelDate: string | null; // ISO date "YYYY-MM-DD" or null
  eligibility: EligibilityAnswers | null;
  completedSteps: Record<string, boolean>;
}

export const DEFAULT_USER_STATE: UserState = {
  travelDate: null,
  eligibility: null,
  completedSteps: {},
};

export const LOCAL_STORAGE_KEY = "dog-relocator-state";

// --- Derived Types (computed at render time) ---

export type StepStatus = "overdue" | "upcoming" | "future" | "no-date";

export interface StepWithDeadline {
  step: ChecklistStep;
  isCompleted: boolean;
  deadline: Date | null;
  status: StepStatus;
}
