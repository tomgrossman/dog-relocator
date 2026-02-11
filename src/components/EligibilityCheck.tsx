import { useState } from "react";
import type {
  EligibilityAnswers,
  AgeCategory,
  YesNoUnsure,
  WeightCategory,
  EligibilityResult,
} from "../types/index.ts";
import { RESTRICTED_BREEDS } from "../data/breeds.ts";
import styles from "./EligibilityCheck.module.css";

interface EligibilityCheckProps {
  onSubmit: (answers: EligibilityAnswers) => void;
}

function computeEligibility(
  ageCategory: AgeCategory,
  isBrachycephalic: YesNoUnsure,
  weightCategory: WeightCategory | null,
  isRestrictedBreed: YesNoUnsure,
): { result: EligibilityResult; warnings: string[] } {
  if (ageCategory === "under-6-months") {
    return { result: "blocked", warnings: [] };
  }

  const warnings: string[] = [];

  if (isBrachycephalic === "yes" && weightCategory === "9kg-or-over") {
    warnings.push(
      "Your dog is a brachycephalic (snub-nosed) breed over 9 kg. El Al cannot transport this dog in cabin or cargo. You must research alternative carriers.",
    );
  }

  if (isRestrictedBreed === "yes") {
    warnings.push(
      "Your dog is on Israel's restricted breed list. Export paperwork is more complex. Contact Israeli Veterinary Services directly for guidance.",
    );
  }

  return {
    result: warnings.length > 0 ? "warnings" : "eligible",
    warnings,
  };
}

export function EligibilityCheck({ onSubmit }: EligibilityCheckProps) {
  const [ageCategory, setAgeCategory] = useState<AgeCategory | null>(null);
  const [isBrachycephalic, setIsBrachycephalic] = useState<YesNoUnsure | null>(null);
  const [weightCategory, setWeightCategory] = useState<WeightCategory | null>(null);
  const [isRestrictedBreed, setIsRestrictedBreed] = useState<YesNoUnsure | null>(null);
  const [showBreedList, setShowBreedList] = useState(false);
  const [preview, setPreview] = useState<{ result: EligibilityResult; warnings: string[] } | null>(null);

  const canSubmit =
    ageCategory !== null &&
    isBrachycephalic !== null &&
    (isBrachycephalic !== "yes" || weightCategory !== null) &&
    isRestrictedBreed !== null;

  function handleClear() {
    setAgeCategory(null);
    setIsBrachycephalic(null);
    setWeightCategory(null);
    setIsRestrictedBreed(null);
    setShowBreedList(false);
    setPreview(null);
  }

  function handleCheck() {
    if (!canSubmit || ageCategory === null || isBrachycephalic === null || isRestrictedBreed === null) return;
    const eligibility = computeEligibility(ageCategory, isBrachycephalic, weightCategory, isRestrictedBreed);
    setPreview(eligibility);

    if (eligibility.result === "eligible") {
      onSubmit({
        ageCategory,
        isBrachycephalic,
        weightCategory,
        isRestrictedBreed,
        ...eligibility,
      });
    }
  }

  function handleProceed() {
    if (ageCategory === null || isBrachycephalic === null || isRestrictedBreed === null || !preview) return;
    onSubmit({
      ageCategory,
      isBrachycephalic,
      weightCategory,
      isRestrictedBreed,
      ...preview,
    });
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Dog Relocator</h1>
      <p className={styles.subtitle}>
        Let's check a few things before we start. Answer these questions about
        your dog to confirm eligibility for relocation from Israel to the US.
      </p>

      {/* Question 1: Age */}
      <fieldset className={styles.question}>
        <legend className={styles.legend}>
          How old will your dog be on your travel date?
        </legend>
        <label className={styles.radio}>
          <input
            type="radio"
            name="age"
            checked={ageCategory === "under-6-months"}
            onChange={() => setAgeCategory("under-6-months")}
          />
          Under 6 months
        </label>
        <label className={styles.radio}>
          <input
            type="radio"
            name="age"
            checked={ageCategory === "6-months-or-older"}
            onChange={() => setAgeCategory("6-months-or-older")}
          />
          6 months or older
        </label>
      </fieldset>

      {/* Question 2: Brachycephalic */}
      <fieldset className={styles.question}>
        <legend className={styles.legend}>
          Is your dog a snub-nosed (brachycephalic) breed?
        </legend>
        <label className={styles.radio}>
          <input
            type="radio"
            name="brachy"
            checked={isBrachycephalic === "yes"}
            onChange={() => setIsBrachycephalic("yes")}
          />
          Yes
        </label>
        <label className={styles.radio}>
          <input
            type="radio"
            name="brachy"
            checked={isBrachycephalic === "no"}
            onChange={() => setIsBrachycephalic("no")}
          />
          No
        </label>
        <label className={styles.radio}>
          <input
            type="radio"
            name="brachy"
            checked={isBrachycephalic === "unsure"}
            onChange={() => setIsBrachycephalic("unsure")}
          />
          Not sure
        </label>

        {isBrachycephalic === "yes" && (
          <fieldset className={styles.subQuestion}>
            <legend className={styles.legend}>
              What is your dog's weight?
            </legend>
            <label className={styles.radio}>
              <input
                type="radio"
                name="weight"
                checked={weightCategory === "under-9kg"}
                onChange={() => setWeightCategory("under-9kg")}
              />
              Under 9 kg
            </label>
            <label className={styles.radio}>
              <input
                type="radio"
                name="weight"
                checked={weightCategory === "9kg-or-over"}
                onChange={() => setWeightCategory("9kg-or-over")}
              />
              9 kg or over
            </label>
          </fieldset>
        )}
      </fieldset>

      {/* Question 3: Restricted breed */}
      <fieldset className={styles.question}>
        <legend className={styles.legend}>
          Is your dog on Israel's restricted breed list?
        </legend>
        <label className={styles.radio}>
          <input
            type="radio"
            name="restricted"
            checked={isRestrictedBreed === "yes"}
            onChange={() => setIsRestrictedBreed("yes")}
          />
          Yes
        </label>
        <label className={styles.radio}>
          <input
            type="radio"
            name="restricted"
            checked={isRestrictedBreed === "no"}
            onChange={() => setIsRestrictedBreed("no")}
          />
          No
        </label>
        <label className={styles.radio}>
          <input
            type="radio"
            name="restricted"
            checked={isRestrictedBreed === "unsure"}
            onChange={() => setIsRestrictedBreed("unsure")}
          />
          Not sure
        </label>
        <button
          type="button"
          className={styles.toggleBreeds}
          onClick={() => setShowBreedList(!showBreedList)}
        >
          {showBreedList ? "Hide" : "Show"} restricted breed list
        </button>
        {showBreedList && (
          <ul className={styles.breedList}>
            {RESTRICTED_BREEDS.map((breed) => (
              <li key={breed}>{breed}</li>
            ))}
          </ul>
        )}
      </fieldset>

      {/* Preview / Results */}
      {preview?.result === "blocked" && (
        <div className={styles.blocker}>
          <h2>Cannot Proceed</h2>
          <p>
            Your dog must be at least 6 months old to enter the United States.
            This is a CDC requirement with no exceptions.
          </p>
          <a
            href="https://www.cdc.gov/importation/dogs/high-risk-countries.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more at CDC.gov
          </a>
          <button className={styles.clearBtn} onClick={handleClear}>
            Clear &amp; Start Over
          </button>
        </div>
      )}

      {preview?.result === "warnings" && (
        <div className={styles.warnings}>
          <h2>Warnings</h2>
          {preview.warnings.map((w, i) => (
            <p key={i} className={styles.warningText}>
              {w}
            </p>
          ))}
          <div className={styles.warningActions}>
            <button className={styles.proceedBtn} onClick={handleProceed}>
              I understand, proceed to checklist
            </button>
            <button className={styles.clearBtn} onClick={handleClear}>
              Clear &amp; Start Over
            </button>
          </div>
        </div>
      )}

      {!preview && (
        <div className={styles.formActions}>
          <button
            className={styles.submitBtn}
            disabled={!canSubmit}
            onClick={handleCheck}
          >
            Check Eligibility
          </button>
          {(ageCategory !== null || isBrachycephalic !== null || isRestrictedBreed !== null) && (
            <button className={styles.clearBtn} onClick={handleClear}>
              Clear Form
            </button>
          )}
        </div>
      )}
    </div>
  );
}
