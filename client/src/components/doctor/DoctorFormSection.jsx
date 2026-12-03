// client/src/components/doctor/DoctorFormSection.jsx

// Provides a reusable elevated section wrapper for doctor form fields.
// Supports optional layout classes for responsive form placement.

export default function DoctorFormSection({ title, children, className = "" }) {
  return (
    <section
      className={`flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)]/50 p-4 sm:p-5 ${className}`}
    >
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
        {title}
      </h3>

      {children}
    </section>
  );
}
