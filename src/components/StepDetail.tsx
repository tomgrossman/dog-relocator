import type { ChecklistStep } from "../types/index.ts";
import styles from "./StepDetail.module.css";

interface StepDetailProps {
  step: ChecklistStep;
}

export function StepDetail({ step }: StepDetailProps) {
  return (
    <div className={styles.container}>
      {step.guidance.split("\n").map((paragraph, i) => (
        <p key={i} className={styles.text}>
          {paragraph}
        </p>
      ))}
      <a
        className={styles.sourceLink}
        href={step.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Source: {step.sourceAuthority}
      </a>
    </div>
  );
}
