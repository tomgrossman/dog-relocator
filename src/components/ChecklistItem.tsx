import { useState } from "react";
import type { ChecklistStep, StepStatus } from "../types/index.ts";
import { StepDetail } from "./StepDetail.tsx";
import styles from "./ChecklistItem.module.css";

interface ChecklistItemProps {
  step: ChecklistStep;
  isCompleted: boolean;
  onToggle: (stepId: string) => void;
  deadline?: Date | null;
  status?: StepStatus;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function ChecklistItem({
  step,
  isCompleted,
  onToggle,
  deadline,
  status = "no-date",
}: ChecklistItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const statusClass = isCompleted ? styles.completed : styles[status] ?? "";

  return (
    <div className={`${styles.item} ${statusClass}`}>
      <div className={styles.row}>
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle(step.id)}
          className={styles.checkbox}
        />
        <button
          type="button"
          className={styles.expandArea}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          <div className={styles.content}>
            <span className={`${styles.title} ${isCompleted ? styles.titleDone : ""}`}>
              {step.title}
            </span>
            <span className={styles.summary}>{step.summary}</span>
            <span className={`${styles.timeframe} ${statusClass}`}>
              {deadline ? formatDate(deadline) : step.relativeTimeframe}
            </span>
          </div>
          <span className={`${styles.chevron} ${isExpanded ? styles.chevronOpen : ""}`}>
            &#9660;
          </span>
        </button>
      </div>
      {isExpanded && <StepDetail step={step} />}
    </div>
  );
}
