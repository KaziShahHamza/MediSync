// client/src/components/lifestyle/assessment/AssessmentControls.jsx

// Provides controls for saving or resetting the lifestyle assessment.
// Displays semantic Light/Dark status banners and a gradient Save CTA.

import { RotateCcw, Save } from "lucide-react";

export default function AssessmentControls({
  user,
  saving,
  saveMessage,
  saveError,
  lifestyleError,
  onSave,
  onReset,
}) {
  return (
    <section className="glass-surface space-y-4 rounded-2xl p-4 transition-all duration-150">
      <div>
        <h2 className="text-base font-semibold text-[var(--color-heading)]">
          Assessment Controls
        </h2>
        <p className="mt-0.5 text-xs text-[var(--color-muted)]">
          Save your current score or reset all answers.
        </p>
      </div>

      {/* Render save and reset actions based on authentication state. */}
      <div className="flex flex-wrap items-center gap-2.5">
        {user && (
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={onSave}
            disabled={saving}
          >
            <Save size={16} />
            {saving ? "Saving..." : "Save Assessment"}
          </button>
        )}

        <button
          type="button"
          className="glass-surface inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[var(--color-heading)] transition hover:!border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          onClick={onReset}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      {/* Explain why guests cannot persist their assessment. */}
      {!user && (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-2.5">
          <p className="text-xs text-[var(--color-muted)]">
            You can complete the assessment without logging in. Log in to save
            your result.
          </p>
        </div>
      )}

      {/* Show successful save feedback when available. */}
      {saveMessage && (
        <div
          className="rounded-xl border border-[var(--color-border-accent)] bg-[var(--color-panel)] px-3.5 py-2.5"
          role="status"
        >
          <p className="text-xs font-medium text-[var(--color-primary)]">
            {saveMessage}
          </p>
        </div>
      )}

      {/* Show either save or assessment errors to the user. */}
      {(saveError || lifestyleError) && (
        <div
          className="rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3.5 py-2.5"
          role="alert"
        >
          <p className="text-xs font-medium text-[var(--color-danger)]">
            {saveError || lifestyleError}
          </p>
        </div>
      )}
    </section>
  );
}
