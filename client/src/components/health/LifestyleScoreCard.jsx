// client/src/components/health/LifestyleScoreCard.jsx

// Displays the latest lifestyle assessment and overall score in a balanced summary card.
// Uses semantic Light/Dark tokens, monochrome highlights, and ordinal date formatting.

import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Moon,
  Sparkles,
  Trophy,
  Utensils,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { formatOrdinalDate } from "../../utils/formatDateTime";

function getScoreStatus(score) {
  // Map the numeric score to its label and guidance note with a cohesive brand gradient.
  if (score >= 80) {
    return {
      label: "Excellent",
      summary: "Strong daily routines across sleep, nutrition, and activity.",
    };
  }

  if (score >= 70) {
    return {
      label: "Very Good",
      summary: "Consistent healthy habits with room for small refinements.",
    };
  }

  if (score >= 60) {
    return {
      label: "Good",
      summary: "Solid foundation—focus on consistency to reach Grade A.",
    };
  }

  if (score >= 50) {
    return {
      label: "Needs Focus",
      summary: "Targeted habit tweaks in sleep, diet, or movement can help.",
    };
  }

  return {
    label: "Needs Attention",
    summary: "Review your breakdown to prioritize high-impact daily habits.",
  };
}

export default function LifestyleScoreCard({ assessment }) {
  const navigate = useNavigate();

  const openLifestyle = () => navigate("/lifestyle");

  const handleCardKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLifestyle();
    }
  };

  // Provide an empty-state card when no assessment has been completed.
  if (!assessment) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={openLifestyle}
        onKeyDown={handleCardKeyDown}
        className="glass-surface group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border !p-0 transition hover:border-[var(--color-border-accent)]"
      >
        <div className="p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Activity size={21} />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[var(--color-heading)]">
                Lifestyle Score
              </h3>
              <p className="text-xs text-[var(--color-muted)]">
                Understand your daily health habits
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-4 py-8 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-muted)]">
              <Activity size={22} />
            </div>

            <h4 className="font-semibold text-[var(--color-heading)]">
              No assessment yet
            </h4>

            <p className="mt-1.5 max-w-xs text-xs text-[var(--color-muted)]">
              Complete your Lifestyle Score assessment to see how your daily
              habits impact your health.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            openLifestyle();
          }}
          className="glass-surface flex w-full items-center justify-center gap-1.5 border-t px-4 py-3.5 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-primary-soft)]"
        >
          <span>Take Assessment</span>
          <ArrowRight size={15} />
        </button>
      </div>
    );
  }

  // Normalize the saved score before calculating its presentation state.
  const score = Number(assessment.totalScore) || 0;
  const status = getScoreStatus(score);

  // Render the latest lifestyle assessment with score panel, habit pillars, and footer CTA.
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openLifestyle}
      onKeyDown={handleCardKeyDown}
      className="glass-surface group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border !p-0 transition hover:border-[var(--color-border-accent)]"
    >
      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Activity size={21} />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[var(--color-heading)]">
                Lifestyle Score
              </h3>
              <p className="text-xs text-[var(--color-muted)]">
                Latest assessment
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
            {status.label}
          </span>
        </div>

        <div className="glass-surface my-4 flex flex-col items-center rounded-xl border px-4 py-4 text-center">
          <div className="flex items-baseline justify-center gap-1.5">
            <span className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-5xl font-bold tracking-tight tabular-nums text-transparent">
              {score}
            </span>
            <span className="text-base font-semibold text-[var(--color-muted)]">
              / 100
            </span>
          </div>

          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
            <Trophy size={13} />
            <span>Grade {assessment.grade}</span>
          </div>

          <div className="mt-4 w-full">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--color-muted)]">
                Overall lifestyle score
              </span>
              <span className="font-bold tabular-nums text-[var(--color-heading)]">
                {score}%
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] transition-all duration-300"
                style={{
                  width: `${Math.min(100, Math.max(0, score))}%`,
                }}
              />
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[var(--color-muted)]">
            {status.summary}
          </p>
        </div>

        {/* Monochrome habit pillar chips to ground the card visually. */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="glass-surface flex flex-col items-center gap-1 rounded-lg border px-2 py-2">
            <Moon size={14} className="text-[var(--color-secondary)]" />
            <span className="text-[11px] font-medium text-[var(--color-muted)]">
              Sleep
            </span>
          </div>
          <div className="glass-surface flex flex-col items-center gap-1 rounded-lg border px-2 py-2">
            <Utensils size={14} className="text-[var(--color-secondary)]" />
            <span className="text-[11px] font-medium text-[var(--color-muted)]">
              Nutrition
            </span>
          </div>
          <div className="glass-surface flex flex-col items-center gap-1 rounded-lg border px-2 py-2">
            <Sparkles size={14} className="text-[var(--color-secondary)]" />
            <span className="text-[11px] font-medium text-[var(--color-muted)]">
              Habits
            </span>
          </div>
        </div>

        {assessment.assessedAt && (
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[var(--color-muted)]">
            <Calendar size={12} />
            <span>Assessed on {formatOrdinalDate(assessment.assessedAt)}</span>
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          openLifestyle();
        }}
        className="glass-surface flex w-full items-center justify-center gap-1.5 border-t px-4 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-primary-soft)]"
      >
        <CheckCircle2 size={15} />
        <span>View Lifestyle Score</span>
        <ArrowRight size={15} />
      </button>
    </div>
  );
}
