// client/src/components/lifestyle/ScoreHeader.jsx

// Displays the live lifestyle score, grade badge, and completion progress bar.
// Uses semantic Light/Dark tokens and a restrained Royal Blue to Sky Blue gradient.

import { Trophy } from "lucide-react";

// Renders the live score, grade, and questionnaire completion progress.
export function StickyScoreBar({
  totalScore,
  grade,
  answeredCount,
  totalQuestions,
}) {
  // Clamps the displayed score to the expected 0-100 assessment range.
  const safeScore = Math.max(0, Math.min(100, Number(totalScore) || 0));
  const completionPct =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return (
    <section className="glass-surface rounded-2xl p-4 transition-all duration-150">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[var(--color-muted)]">
            Live Lifestyle Score
          </p>

          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-4xl font-bold tracking-tight tabular-nums text-transparent sm:text-5xl">
              {safeScore}
            </span>
            <span className="text-sm font-semibold text-[var(--color-muted)]">
              / 100
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary-soft)] px-3.5 py-2 text-sm font-bold text-[var(--color-primary)]">
          <Trophy size={15} />
          <span>Grade {grade}</span>
        </div>
      </div>

      {/* Accessible gradient progress bar for the current score. */}
      <div className="mt-5">
        <div
          className="h-2.5 overflow-hidden rounded-full bg-[var(--color-border)]"
          role="progressbar"
          aria-valuenow={safeScore}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] transition-all duration-300"
            style={{ width: `${safeScore}%` }}
          />
        </div>
      </div>

      {/* Displays the number of completed questions against the total. */}
      <div className="mt-3 flex items-center justify-between text-xs text-[var(--color-muted)]">
        <span>
          {answeredCount} of {totalQuestions} answered
        </span>
        <span className="font-semibold tabular-nums text-[var(--color-heading)]">
          {completionPct}%
        </span>
      </div>
    </section>
  );
}
