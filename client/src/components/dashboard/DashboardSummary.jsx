// client/src/components/dashboard/DashboardSummary.jsx

// Displays the AI health summary beside the lifestyle score assessment.
// Handles AI summary cooldown timing, language toggle, and generation controls.

import { useEffect, useState } from "react";
import { Clock, HeartPulse, RefreshCw } from "lucide-react";

import LifestyleScoreCard from "../health/LifestyleScoreCard";
import AiLanguageToggle from "../common/AiLanguageToggle";
import { formatDateAndTime } from "../../utils/formatDateTime";

const COOLDOWN_MS = 10 * 60 * 1000;

// Render the AI summary and lifestyle assessment side by side.
export default function DashboardSummary({
  aiSummary,
  aiGeneratedAt,
  aiLoading,
  aiGenerating,
  aiMessage,
  onGenerateSummary,
  latestAssessment,
}) {
  // Keep dashboard cards independent so each section manages its own state.
  return (
    <div className="grid gap-6 xl:grid-cols-[6fr_4fr]">
      <AISummaryCard
        summary={aiSummary}
        generatedAt={aiGeneratedAt}
        loading={aiLoading}
        generating={aiGenerating}
        message={aiMessage}
        onGenerate={onGenerateSummary}
      />

      <LifestyleScoreCard assessment={latestAssessment} />
    </div>
  );
}

// Manage AI summary rendering, generation state, and cooldown timing.
function AISummaryCard({
  summary,
  generatedAt,
  loading,
  generating,
  message,
  onGenerate,
}) {
  const [now, setNow] = useState(() => Date.now());
  const [aiLanguage, setAiLanguage] = useState("en");

  // Update the current timestamp while a summary cooldown is active.
  useEffect(() => {
    if (!generatedAt) {
      return undefined;
    }

    // Refresh the clock once per second for the visible countdown.
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    // Stop the timer when the generated timestamp changes or the card unmounts.
    return () => clearInterval(interval);
  }, [generatedAt]);

  const generatedTime = generatedAt ? new Date(generatedAt).getTime() : 0;
  const cooldownEndsAt = generatedTime + COOLDOWN_MS;

  // Derive the remaining cooldown directly from the current timestamp.
  const remainingTime = generatedAt ? Math.max(0, cooldownEndsAt - now) : 0;
  const cooldownActive = remainingTime > 0;

  // Format the remaining cooldown duration for the interface.
  const formatRemainingTime = () => {
    const totalSeconds = Math.ceil(remainingTime / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    }

    return `${seconds}s`;
  };

  return (
    <div className="card relative flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundImage: "var(--gradient-brand)" }}
      />

      <div>
        <div className="mb-5 flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl text-[var(--color-primary)] ring-1 ring-sky-200/70 dark:ring-sky-500/25"
            style={{ backgroundImage: "var(--gradient-brand-soft)" }}
          >
            <HeartPulse size={22} />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-[var(--color-heading)]">
              AI Weekly Health Summary
            </h3>
            <p className="truncate text-xs text-[var(--color-muted)]">
              Overview from your latest health logs
            </p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-2.5 py-2">
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-5/6 rounded" />
            <div className="skeleton h-4 w-2/3 rounded" />
          </div>
        ) : summary ? (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-[var(--color-text)] sm:text-base">
              {summary}
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] p-5 text-sm text-[var(--color-muted)]">
            Generate a personalized health summary based on your available
            health logs, medicines, and lifestyle metrics.
          </div>
        )}

        {message && (
          <p className="mt-4 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3.5 py-2.5 text-sm text-[var(--color-danger)]">
            {message}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onGenerate(aiLanguage)}
            disabled={generating || cooldownActive}
            className="btn-primary !h-9 !rounded-lg !px-3.5 !text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            title={
              cooldownActive ? `Try again in ${formatRemainingTime()}` : ""
            }
          >
            <RefreshCw size={14} className={generating ? "animate-spin" : ""} />

            {generating
              ? "Generating..."
              : summary
                ? "Generate New Summary"
                : "Generate Summary"}
          </button>

          <AiLanguageToggle
            value={aiLanguage}
            onChange={setAiLanguage}
            disabled={generating || cooldownActive}
          />
        </div>

        <div className="flex flex-col items-start gap-1 text-xs text-[var(--color-muted)] sm:items-end">
          {generatedAt && (
            <span>Generated {formatDateAndTime(generatedAt)}</span>
          )}

          {cooldownActive && (
            <span className="inline-flex items-center gap-1 font-medium text-[var(--color-primary)]">
              <Clock size={12} />
              Next refresh in {formatRemainingTime()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
