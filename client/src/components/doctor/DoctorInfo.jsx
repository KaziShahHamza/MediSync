// client/src/components/doctor/DoctorInfo.jsx

// Displays a reusable icon, label, and value block for doctor details.
// Uses semantic surface and text tokens for Light and Dark mode support.

export default function DoctorInfo({ icon, label, value, className = "" }) {
  // Skip empty information blocks to keep the details view concise.
  if (!value) {
    return null;
  }

  const containerClassName = `flex gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3.5 ${className}`;

  return (
    <div className={containerClassName}>
      <div className="mt-0.5 shrink-0 text-[var(--color-primary)]">{icon}</div>

      <div className="min-w-0">
        <p className="text-xs text-[var(--color-muted)]">{label}</p>

        <p className="mt-1 break-words font-medium text-[var(--color-heading)]">
          {value}
        </p>
      </div>
    </div>
  );
}
