import { useState } from "react";

/** Multi-step form ported from onboarding-v2.html (FR-A02, FR-A05–A08). */
const steps = [
  "Qualification and year of study",
  "Role or 'Not sure yet'",
  "Languages and tools known",
  "College syllabus checklist",
  "Skill ratings",
];

export function OnboardingPage() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="card">
      <h1>Your profile</h1>
      <ol className="steps">
        {steps.map((step, index) => (
          <li key={step} aria-current={index === current ? "step" : undefined}>
            {step}
          </li>
        ))}
      </ol>
      <div className="step-panel">
        <h2>{steps[current]}</h2>
        <p className="hint">TODO: render step {current + 1} fields and save progress with PUT /onboarding/form.</p>
      </div>
      <div className="actions">
        <button disabled={current === 0} onClick={() => setCurrent((n) => n - 1)}>Back</button>
        <button onClick={() => setCurrent((n) => Math.min(n + 1, steps.length - 1))}>Save and continue</button>
      </div>
    </section>
  );
}
