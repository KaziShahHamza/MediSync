// client/src/components/profile/ProfileFields.jsx

// Provides reusable input, select, and section components for profile/settings forms.
// Uses semantic Light and Dark theme tokens consistently across all settings sections.

export function ProfileInput({
  label,
  id,
  className = "",
  disabled = false,
  ...props
}) {
  const inputId = id || props.name;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
      >
        {label}
      </label>

      <input
        {...props}
        id={inputId}
        disabled={disabled}
        className={`input w-full !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${
          disabled ? "cursor-not-allowed opacity-60" : ""
        } ${className}`}
      />
    </div>
  );
}

export function ProfileSelect({ label, id, children, ...props }) {
  const selectId = id || props.name;

  return (
    <div>
      <label
        htmlFor={selectId}
        className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
      >
        {label}
      </label>

      <select
        {...props}
        id={selectId}
        className="input w-full !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        {children}
      </select>
    </div>
  );
}

export function ProfileTextarea({
  label,
  id,
  rows = 3,
  className = "",
  disabled = false,
  ...props
}) {
  const textareaId = id || props.name;

  return (
    <div>
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
        >
          {label}
        </label>
      )}

      <textarea
        {...props}
        id={textareaId}
        rows={rows}
        disabled={disabled}
        className={`input min-h-[88px] w-full resize-y leading-relaxed !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${
          disabled ? "cursor-not-allowed opacity-60" : ""
        } ${className}`}
      />
    </div>
  );
}

export function ProfileSection({ title, description, footer, children }) {
  return (
    <section className="glass-surface rounded-2xl p-4">
      <div className="mb-3">
        <h2 className="text-base font-semibold text-[var(--color-heading)]">
          {title}
        </h2>

        {description && (
          <p className="mt-0.5 text-xs text-[var(--color-muted)]">
            {description}
          </p>
        )}
      </div>

      {children}

      {footer && (
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--color-border)] pt-3">
          {footer}
        </div>
      )}
    </section>
  );
}
