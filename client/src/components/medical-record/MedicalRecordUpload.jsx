// client/src/components/medical-record/MedicalRecordUpload.jsx

// Provides the redesigned medical record title and image upload panel.
// Displays upload progress, AI language selector, and Light/Dark theme tokens.

import { useState } from "react";
import { Image as ImageIcon, Sparkles, Upload } from "lucide-react";

import AiLanguageToggle from "../common/AiLanguageToggle";

export default function MedicalRecordUpload({
  config,
  title,
  file,
  loading,
  uploadStatus,
  formError = "",
  disabled = false,
  onTitleChange,
  onFileChange,
  onUpload,
}) {
  const [aiLanguage, setAiLanguage] = useState("en");

  const fileName = file ? file.name : config.imagePlaceholder;

  const buttonLabel = loading
    ? uploadStatus || "Processing..."
    : disabled
      ? `Maximum ${config.plural} reached`
      : config.uploadButton;

  const controlsDisabled = loading || disabled;

  return (
    <aside className="glass-surface sticky top-24 rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--color-heading)]">
            {config.uploadTitle}
          </h2>

          <p className="mt-1 text-xs text-[var(--color-muted)] sm:text-sm">
            {config.uploadDescription}
          </p>
        </div>

        <AiLanguageToggle
          value={aiLanguage}
          onChange={setAiLanguage}
          disabled={controlsDisabled}
        />
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]">
            {config.titleLabel}
          </label>

          <input
            type="text"
            placeholder={config.titlePlaceholder}
            value={title}
            disabled={controlsDisabled}
            onChange={(event) => onTitleChange(event.target.value)}
            className="input !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]">
            {config.imageLabel}
          </label>

          <label
            className={`glass-surface flex items-center gap-3 rounded-xl !border-2 !border-dashed px-4 py-4 transition duration-150 ${
              controlsDisabled
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:!border-[var(--color-primary)]"
            }`}
          >
            <ImageIcon
              size={20}
              className="shrink-0 text-[var(--color-primary)]"
            />

            <span className="truncate text-sm text-[var(--color-secondary)]">
              {fileName}
            </span>

            <input
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              className="hidden"
              disabled={controlsDisabled}
              onChange={onFileChange}
            />
          </label>
        </div>

        {loading && uploadStatus && (
          <div className="flex items-center gap-3 rounded-xl border border-[var(--color-border-accent)] bg-[var(--color-primary-soft)] px-4 py-3">
            <Sparkles
              size={17}
              className="shrink-0 animate-pulse text-[var(--color-primary)]"
            />

            <p className="text-xs font-medium text-[var(--color-primary)] sm:text-sm">
              {uploadStatus}
            </p>
          </div>
        )}

        {disabled && !loading && (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 py-3">
            <p className="text-xs text-[var(--color-secondary)] sm:text-sm">
              You have reached the maximum of {config.plural} allowed. Delete an
              existing {config.singular} to upload a new one.
            </p>
          </div>
        )}

        {formError && (
          <p className="text-sm font-medium text-[var(--color-danger)]">
            {formError}
          </p>
        )}

        <button
          type="button"
          onClick={() => onUpload(aiLanguage)}
          disabled={controlsDisabled}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Upload size={17} />
          {buttonLabel}
        </button>

        <p className="text-xs leading-relaxed text-[var(--color-muted)]">
          {config.aiDescription}
        </p>
      </div>
    </aside>
  );
}
