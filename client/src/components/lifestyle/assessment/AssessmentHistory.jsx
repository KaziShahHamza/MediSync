// client/src/components/lifestyle/assessment/AssessmentHistory.jsx

// Displays the latest saved lifestyle assessment and chronological history list.
// Uses semantic Light/Dark tokens, gradient scores, and ordinal date formatting.

import { Calendar, History, Trophy } from "lucide-react";

import { formatOrdinalDate } from "../../../utils/formatDateTime";

function LatestAssessment({ assessment }) {
  // Hide the latest-assessment card when no saved result exists.
  if (!assessment) {
    return null;
  }

  return (
    <div className="glass-surface rounded-2xl p-4 transition-all duration-150">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[var(--color-muted)]">
            Latest Saved Assessment
          </p>
          <div className="mt-1 flex items-baseline gap-1.5">
            <strong className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-4xl font-bold tabular-nums text-transparent">
              {assessment.totalScore}
            </strong>
            <span className="text-sm font-semibold text-[var(--color-muted)]">
              / 100
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
            <Trophy size={13} />
            Grade {assessment.grade}
          </span>

          {assessment.assessedAt && (
            <span className="inline-flex items-center gap-1 text-xs text-[var(--color-muted)]">
              <Calendar size={12} />
              Saved {formatOrdinalDate(assessment.assessedAt)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function HistoryList({ assessments }) {
  // Avoid rendering an empty history card when no records exist.
  if (!assessments?.length) {
    return null;
  }

  return (
    <div className="glass-surface rounded-2xl p-4 transition-all duration-150">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[var(--color-heading)]">
            Assessment History
          </h2>
          <p className="text-xs text-[var(--color-muted)]">
            Showing your last 7 saved scores
          </p>
        </div>

        <History size={18} className="text-[var(--color-muted)]" />
      </div>

      {/* Render each saved assessment as a compact history row. */}
      <div className="divide-y divide-[var(--color-border)]">
        {assessments.map((assessment) => (
          <div
            key={assessment._id}
            className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-baseline gap-1">
                <strong className="text-xl font-bold tabular-nums text-[var(--color-heading)]">
                  {assessment.totalScore}
                </strong>
                <span className="text-xs text-[var(--color-muted)]">/ 100</span>
              </div>

              <span className="rounded-full bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                Grade {assessment.grade}
              </span>
            </div>

            <span className="text-xs text-[var(--color-muted)] sm:text-sm">
              {assessment.assessedAt
                ? formatOrdinalDate(assessment.assessedAt)
                : "Unknown date"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AssessmentHistory({ latestAssessment, assessments }) {
  // Render a clean empty state when no saved assessments exist yet.
  if (!latestAssessment && !assessments?.length) {
    return (
      <div className="glass-surface flex flex-col items-center justify-center rounded-2xl p-4 py-12 text-center transition-all duration-150">
        <History size={32} className="text-[var(--color-muted)] opacity-60" />
        <p className="mt-3 text-sm font-semibold text-[var(--color-heading)]">
          No saved assessments yet
        </p>
        <p className="mt-1 text-xs text-[var(--color-muted)]">
          Complete the questionnaire and click Save Assessment to start your
          history.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <LatestAssessment assessment={latestAssessment} />
      <HistoryList assessments={assessments} />
    </div>
  );
}
