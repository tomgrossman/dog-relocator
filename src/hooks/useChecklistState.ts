import { useState, useCallback } from "react";
import type { UserState, EligibilityAnswers } from "../types/index.ts";
import { DEFAULT_USER_STATE, LOCAL_STORAGE_KEY } from "../types/index.ts";

function loadState(): UserState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_USER_STATE;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "completedSteps" in parsed
    ) {
      return parsed as UserState;
    }
    return DEFAULT_USER_STATE;
  } catch {
    return DEFAULT_USER_STATE;
  }
}

function saveState(state: UserState): void {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
}

export function useChecklistState() {
  const [state, setState] = useState<UserState>(loadState);

  const toggleStep = useCallback((stepId: string) => {
    setState((prev) => {
      const next: UserState = {
        ...prev,
        completedSteps: {
          ...prev.completedSteps,
          [stepId]: !prev.completedSteps[stepId],
        },
      };
      saveState(next);
      return next;
    });
  }, []);

  const setTravelDate = useCallback((date: string | null) => {
    setState((prev) => {
      const next: UserState = { ...prev, travelDate: date };
      saveState(next);
      return next;
    });
  }, []);

  const setEligibility = useCallback((answers: EligibilityAnswers) => {
    setState((prev) => {
      const next: UserState = { ...prev, eligibility: answers };
      saveState(next);
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT_USER_STATE);
    saveState(DEFAULT_USER_STATE);
  }, []);

  return { state, toggleStep, setTravelDate, setEligibility, resetAll };
}
