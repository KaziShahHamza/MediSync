// client/src/components/health/BMIResult.jsx

// Displays the calculated BMI value and its corresponding category with gradient styling.
// Uses semantic Light/Dark surfaces and shows guidance when no weight is entered.

export default function BMIResult({ bmi }) {
  // Show calculation guidance when no BMI value is available.
  if (!bmi) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-4 py-4 text-center">
        <p className="text-sm font-medium text-[var(--color-secondary)]">
          Enter your weight to calculate BMI.
        </p>

        <p className="mt-1 text-xs text-[var(--color-muted)]">
          Healthy BMI range: 18.5 – 24.9 kg/m²
        </p>
      </div>
    );
  }

  const numericBmi = Number(bmi);
  let label = "Normal";

  // Assign a category label based on standard BMI thresholds.
  if (numericBmi < 18.5) {
    label = "Underweight";
  } else if (numericBmi < 25) {
    label = "Normal";
  } else if (numericBmi < 30) {
    label = "Overweight";
  } else {
    label = "Obese";
  }

  // Map BMI into a 0-100 visual bar percentage (range 15 to 40).
  const progressPercent = Math.min(
    100,
    Math.max(6, ((numericBmi - 15) / 25) * 100),
  );

  // Render the calculated BMI with a cohesive Royal Blue to Sky Blue gradient.
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[var(--color-muted)]">
            Calculated BMI
          </p>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-4xl font-bold tracking-tight tabular-nums text-transparent">
              {bmi}
            </span>
            <span className="text-xs font-semibold text-[var(--color-muted)]">
              kg/m²
            </span>
          </div>
        </div>

        <span className="rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
          {label}
        </span>
      </div>

      <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <p className="mt-2.5 text-xs text-[var(--color-muted)]">
        Healthy BMI range: 18.5 – 24.9 kg/m²
      </p>
    </div>
  );
}
