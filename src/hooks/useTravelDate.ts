import { useMemo } from "react";
import type { StepWithDeadline, StepStatus } from "../types/index.ts";
import { CHECKLIST_STEPS } from "../data/checklist.ts";

const UPCOMING_THRESHOLD_DAYS = 14;

function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function computeDeadline(travelDate: Date, daysBeforeTravel: number): Date {
  const deadline = new Date(travelDate);
  if (daysBeforeTravel >= 0) {
    deadline.setDate(deadline.getDate() - daysBeforeTravel);
  } else {
    deadline.setDate(deadline.getDate() + Math.abs(daysBeforeTravel));
  }
  return startOfDay(deadline);
}

function computeStatus(
  deadline: Date,
  today: Date,
  isCompleted: boolean,
): StepStatus {
  if (isCompleted) return "future";
  const diffMs = deadline.getTime() - today.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  if (diffDays < 0) return "overdue";
  if (diffDays <= UPCOMING_THRESHOLD_DAYS) return "upcoming";
  return "future";
}

interface UseTravelDateResult {
  stepsWithDeadlines: StepWithDeadline[];
  tooSoonSteps: StepWithDeadline[];
}

export function useTravelDate(
  travelDateStr: string | null,
  completedSteps: Record<string, boolean>,
): UseTravelDateResult {
  return useMemo(() => {
    const today = startOfDay(new Date());
    const travelDate = travelDateStr ? new Date(travelDateStr + "T00:00:00") : null;

    const stepsWithDeadlines: StepWithDeadline[] = CHECKLIST_STEPS.map((step) => {
      const isCompleted = !!completedSteps[step.id];
      if (!travelDate) {
        return { step, isCompleted, deadline: null, status: "no-date" as StepStatus };
      }
      const deadline = computeDeadline(travelDate, step.daysBeforeTravel);
      const status = computeStatus(deadline, today, isCompleted);
      return { step, isCompleted, deadline, status };
    });

    const tooSoonSteps = stepsWithDeadlines.filter(
      (s) => s.deadline && s.status === "overdue" && !s.isCompleted,
    );

    return { stepsWithDeadlines, tooSoonSteps };
  }, [travelDateStr, completedSteps]);
}
