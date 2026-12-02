// client/src/components/common/AiLanguageToggle.jsx

// Renders a compact EN | বাংলা toggle for AI-generated summaries and chat responses.
// Keeps language selection accessible and consistent across AI features.

export default function AiLanguageToggle({ value = "en", onChange, disabled = false }) {
  return (
    <div
      role="group"
      aria-label="AI response language"
      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-medium"
    >
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange("en")}
        aria-pressed={value === "en"}
        className={`rounded-md px-2 py-1 transition ${
          value === "en"
            ? "bg-white text-slate-900 shadow-xs"
            : "text-slate-600 hover:text-slate-900"
        } disabled:cursor-not-allowed disabled:opacity-50`}
      >
        EN
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange("bn")}
        aria-pressed={value === "bn"}
        className={`rounded-md px-2 py-1 transition ${
          value === "bn"
            ? "bg-white text-slate-900 shadow-xs"
            : "text-slate-600 hover:text-slate-900"
        } disabled:cursor-not-allowed disabled:opacity-50`}
      >
        বাংলা
      </button>
    </div>
  );
}
