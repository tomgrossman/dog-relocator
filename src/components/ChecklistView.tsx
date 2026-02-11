import type { UserState } from "../types/index.ts";
import { PHASES, CHECKLIST_STEPS } from "../data/checklist.ts";
import { ProgressBar } from "./ProgressBar.tsx";
import { ChecklistItem } from "./ChecklistItem.tsx";
import { TravelDatePicker } from "./TravelDatePicker.tsx";
import { useTravelDate } from "../hooks/useTravelDate.ts";
import styles from "./ChecklistView.module.css";

interface ChecklistViewProps {
  state: UserState;
  toggleStep: (stepId: string) => void;
  setTravelDate: (date: string | null) => void;
  resetAll: () => void;
}

export function ChecklistView({
  state,
  toggleStep,
  setTravelDate,
  resetAll,
}: ChecklistViewProps) {
  const { stepsWithDeadlines, tooSoonSteps } = useTravelDate(
    state.travelDate,
    state.completedSteps,
  );

  const completedCount = CHECKLIST_STEPS.filter(
    (s) => state.completedSteps[s.id],
  ).length;

  const warningSteps = state.eligibility?.warnings ?? [];

  function handleReset() {
    if (window.confirm("Reset all progress? This will clear your checklist, travel date, and eligibility answers.")) {
      resetAll();
    }
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Dog Relocator</h1>

      {warningSteps.length > 0 && (
        <div className={styles.warningBanner}>
          {warningSteps.map((w, i) => (
            <p key={i}>{w}</p>
          ))}
        </div>
      )}

      <ProgressBar
        completedCount={completedCount}
        totalCount={CHECKLIST_STEPS.length}
      />

      <TravelDatePicker
        travelDate={state.travelDate}
        setTravelDate={setTravelDate}
        tooSoonSteps={tooSoonSteps}
      />

      {PHASES.map((phase) => {
        const phaseSteps = stepsWithDeadlines.filter(
          (s) => s.step.phase === phase.id,
        );
        if (phaseSteps.length === 0) return null;

        return (
          <section key={phase.id} className={styles.phase}>
            <div className={styles.phaseHeader}>
              <h2 className={styles.phaseLabel}>{phase.label}</h2>
              <span className={styles.phaseTimeframe}>{phase.timeframe}</span>
            </div>
            {phaseSteps.map((item) => (
              <ChecklistItem
                key={item.step.id}
                step={item.step}
                isCompleted={item.isCompleted}
                onToggle={toggleStep}
                deadline={item.deadline}
                status={item.status}
              />
            ))}
          </section>
        );
      })}

      <div className={styles.resetArea}>
        <button className={styles.resetBtn} onClick={handleReset}>
          Start Over
        </button>
        <p className={styles.resetHint}>Clears all progress and returns to eligibility check</p>
      </div>
    </div>
  );
}
