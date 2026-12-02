// client/src/components/common/AiLanguageToggle.jsx

// Renders a compact EN | বাংলা toggle for AI-generated summaries and chat responses.
// Uses semantic theme tokens so active and inactive states remain clear in Light and Dark mode.

export default function AiLanguageToggle({ value = "en", onChange, disabled = false }) {
  return (
    <div
      role="group"
      aria-label="AI response language"
      className="inline-flex items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-0.5 text-xs font-semibold"
    >
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange("en")}
        aria-pressed={value === "en"}
        className={`rounded-lg px-2.5 py-1 transition ${
          value === "en"
            ? "bg-[var(--color-surface)] text-[var(--color-heading)] shadow-xs"
            : "text-[var(--color-muted)] hover:text-[var(--color-heading)]"
        } disabled:cursor-not-allowed disabled:opacity-50`}
      >
        EN
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange("bn")}
        aria-pressed={value === "bn"}
        className={`rounded-lg px-2.5 py-1 transition ${
          value === "bn"
            ? "bg-[var(--color-surface)] text-[var(--color-heading)] shadow-xs"
            : "text-[var(--color-muted)] hover:text-[var(--color-heading)]"
        } disabled:cursor-not-allowed disabled:opacity-50`}
      >
        বাংলা
      </button>
    </div>
  );
}
