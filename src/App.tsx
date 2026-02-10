import { useChecklistState } from "./hooks/useChecklistState.ts";
import { EligibilityCheck } from "./components/EligibilityCheck.tsx";
import { ChecklistView } from "./components/ChecklistView.tsx";

function App() {
  const { state, toggleStep, setTravelDate, setEligibility, resetAll } =
    useChecklistState();

  if (state.eligibility === null) {
    return <EligibilityCheck onSubmit={setEligibility} />;
  }

  if (state.eligibility.result === "blocked") {
    return (
      <div>
        <h1>Dog Relocator</h1>
        <div style={{ marginTop: 16, padding: 16, backgroundColor: "var(--color-overdue-bg)", borderRadius: 8, border: "1px solid var(--color-overdue)" }}>
          <h2 style={{ color: "var(--color-overdue)", marginBottom: 8 }}>Cannot Proceed</h2>
          <p>Your dog must be at least 6 months old to enter the United States. This is a CDC requirement with no exceptions.</p>
          <p style={{ marginTop: 8 }}>
            <a href="https://www.cdc.gov/importation/dogs/high-risk-countries.html" target="_blank" rel="noopener noreferrer">
              Learn more at CDC.gov
            </a>
          </p>
          <button
            onClick={resetAll}
            style={{ marginTop: 16, padding: "8px 16px", backgroundColor: "var(--color-primary)", color: "#fff", borderRadius: 6 }}
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  return (
    <ChecklistView
      state={state}
      toggleStep={toggleStep}
      setTravelDate={setTravelDate}
      resetAll={resetAll}
    />
  );
}

export default App;
