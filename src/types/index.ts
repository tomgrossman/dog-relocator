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

// --- Static Data Types ---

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
  travelDate: string | null;
  eligibility: EligibilityAnswers | null;
  completedSteps: Record<string, boolean>;
}

export const DEFAULT_USER_STATE: UserState = {
  travelDate: null,
  eligibility: null,
  completedSteps: {},
};

export const LOCAL_STORAGE_KEY = "dog-relocator-state";

// --- Derived Types ---

export type StepStatus = "overdue" | "upcoming" | "future" | "no-date";

export interface StepWithDeadline {
  step: ChecklistStep;
  isCompleted: boolean;
  deadline: Date | null;
  status: StepStatus;
}
