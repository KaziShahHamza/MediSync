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
        className={`input w-full ${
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

      <select {...props} id={selectId} className="input w-full">
        {children}
      </select>
    </div>
  );
}

export function ProfileSection({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-[var(--color-heading)]">
          {title}
        </h2>

        {description && (
          <p className="mt-0.5 text-xs text-[var(--color-muted)] sm:text-sm">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}
