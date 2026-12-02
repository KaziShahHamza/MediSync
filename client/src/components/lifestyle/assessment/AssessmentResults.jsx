// client/src/components/lifestyle/assessment/AssessmentResults.jsx

// Displays lifestyle assessment breakdown, category scores, and personalized feedback.
// Uses semantic Light/Dark tokens and Royal Blue to Sky Blue gradient visuals.

import { Activity, CheckCircle2, Trophy } from "lucide-react";

// Renders the overall assessment score and category breakdown.
export function AssessmentResult({
  categoryResults,
  totalScore,
  grade,
  feedback,
}) {
  // Builds the category progress cards from calculated results.
  const categoryEntries = Object.entries(categoryResults || {});

  return (
    <section className="card space-y-6">
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
            <Activity size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[var(--color-heading)] sm:text-xl">
              Assessment Breakdown
            </h2>
            <p className="mt-1 max-w-2xl text-xs text-[var(--color-muted)] sm:text-sm">
              Your score reflects your daily lifestyle habits across each health
              category. It is a wellness indicator, not a medical diagnosis.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 py-3 sm:shrink-0">
          <div>
            <p className="text-[11px] font-semibold text-[var(--color-muted)]">
              Total Score
            </p>
            <div className="flex items-baseline gap-1">
              <strong className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-3xl font-bold tabular-nums text-transparent">
                {totalScore}
              </strong>
              <span className="text-xs font-medium text-[var(--color-muted)]">
                / 100
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
            <Trophy size={13} />
            Grade {grade}
          </span>
        </div>
      </div>

      {/* Renders each category score and its gradient progress bar. */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoryEntries.map(([category, result]) => {
          const percentage =
            result.max > 0 ? Math.round((result.score / result.max) * 100) : 0;
          const safePercentage = Math.min(100, Math.max(0, percentage));

          return (
            <div
              key={category}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-[var(--color-heading)]">
                  {category}
                </p>

                <CheckCircle2
                  size={17}
                  className="shrink-0 text-[var(--color-primary)]"
                />
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-1">
                  <strong className="text-2xl font-bold tabular-nums text-[var(--color-heading)]">
                    {result.score}
                  </strong>
                  <span className="text-xs font-medium text-[var(--color-muted)]">
                    / {result.max}
                  </span>
                </div>

                <span className="text-xs font-semibold tabular-nums text-[var(--color-primary)]">
                  {safePercentage}%
                </span>
              </div>

              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-[var(--color-border)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] transition-all duration-300"
                  style={{ width: `${safePercentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Displays personalized feedback below the category results. */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
        <p className="text-xs font-semibold text-[var(--color-primary)]">
          Personalized Feedback
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text)]">
          {feedback}
        </p>
      </div>
    </section>
  );
}

// Renders the grading legend explaining the score classification ranges.
export function GradeReference() {
  // Defines the score boundaries and descriptions shown in the legend.
  const grades = [
    ["A+", "80–100", "Excellent"],
    ["A", "70–79", "Very good"],
    ["A-", "60–69", "Good"],
    ["B", "50–59", "Needs Focus"],
    ["C", "0–49", "Focus on healthy changes"],
  ];

  return (
    <section className="card">
      <div className="mb-4">
        <h2 className="text-base font-bold text-[var(--color-heading)] sm:text-lg">
          Score Classification
        </h2>
        <p className="mt-1 text-xs text-[var(--color-muted)]">
          Use these ranges to interpret your overall lifestyle score.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {grades.map(([letter, range, description]) => (
          <div
            key={letter}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3.5 text-center"
          >
            <strong className="block bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-2xl font-bold text-transparent">
              {letter}
            </strong>

            <span className="mt-1 block text-xs font-semibold tabular-nums text-[var(--color-heading)]">
              {range}
            </span>

            <span className="mt-1 block text-[11px] text-[var(--color-muted)]">
              {description}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
