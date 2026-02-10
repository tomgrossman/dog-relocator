import type { StepWithDeadline } from "../types/index.ts";
import styles from "./TravelDatePicker.module.css";

interface TravelDatePickerProps {
  travelDate: string | null;
  setTravelDate: (date: string | null) => void;
  tooSoonSteps: StepWithDeadline[];
}

export function TravelDatePicker({
  travelDate,
  setTravelDate,
  tooSoonSteps,
}: TravelDatePickerProps) {
  return (
    <div className={styles.container}>
      <label className={styles.label}>
        Planned travel date
        <div className={styles.inputRow}>
          <input
            type="date"
            className={styles.input}
            value={travelDate ?? ""}
            onChange={(e) =>
              setTravelDate(e.target.value || null)
            }
          />
          {travelDate && (
            <button
              className={styles.clearBtn}
              onClick={() => setTravelDate(null)}
            >
              Clear
            </button>
          )}
        </div>
      </label>

      {tooSoonSteps.length > 0 && (
        <div className={styles.warning}>
          <strong>Warning:</strong> The following steps cannot be completed in
          time for this travel date:
          <ul className={styles.warningList}>
            {tooSoonSteps.map((s) => (
              <li key={s.step.id}>{s.step.title}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
