// client/src/components/doctor/DoctorCard.jsx

// Displays a compact doctor summary card with dark-mode support and motion.
// Provides keyboard and pointer interaction for opening the doctor details.

import {
  Building2,
  GraduationCap,
  Pencil,
  Stethoscope,
  Trash2,
} from "lucide-react";

import { InteractiveCard } from "../motion/MotionPrimitives";
import { formatVisitFee } from "../../utils/doctor/doctorFunctions";

// Renders a reusable labeled information row.
function Info({ icon, label, value }) {
  if (!value) return null;

  return (
    <div className="flex items-start gap-2.5">
      <div className="mt-0.5 shrink-0 text-[var(--color-muted)]">{icon}</div>

      <div className="min-w-0">
        <p className="text-[11px] text-[var(--color-muted)]">{label}</p>

        <p className="break-words text-sm font-medium text-[var(--color-text)]">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function DoctorCard({ doctor, onEdit, onDelete, onOpen }) {
  // Normalize optional doctor collections before rendering.
  const specialities = doctor.specialities || [];
  const degrees = doctor.degrees || [];
  const chambers = doctor.chambers || [];

  // Determine whether any chamber contains a configured visit fee.
  const firstFeeChamber = chambers.find(
    (chamber) =>
      chamber.visitFee !== null &&
      chamber.visitFee !== undefined &&
      chamber.visitFee !== "",
  );

  return (
    <InteractiveCard className="h-full">
      <article
        role="button"
        tabIndex={0}
        onClick={() => onOpen(doctor)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpen(doctor);
          }
        }}
        className="group flex h-full cursor-pointer flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)] transition hover:border-[var(--color-border-accent)] hover:shadow-[var(--shadow-card-hover)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <Stethoscope size={20} />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-[var(--color-heading)]">
                {doctor.name}
              </h3>

              {doctor.designation && (
                <p className="mt-0.5 truncate text-xs text-[var(--color-muted)]">
                  {doctor.designation}
                </p>
              )}
            </div>
          </div>

          <div
            className="flex shrink-0 gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onEdit(doctor)}
              className="rounded-lg p-1.5 text-[var(--color-muted)] transition hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]"
              aria-label={`Edit ${doctor.name}`}
              title="Edit"
            >
              <Pencil size={16} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(doctor._id)}
              className="rounded-lg p-1.5 text-[var(--color-muted)] transition hover:bg-[var(--color-danger-soft)] hover:text-[var(--color-danger)]"
              aria-label={`Delete ${doctor.name}`}
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        {specialities.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {specialities.map((speciality) => (
              <span
                key={speciality}
                className="rounded-full bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-primary)]"
              >
                {speciality}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex-1 space-y-3">
          <Info
            icon={<GraduationCap size={15} />}
            label="Degrees"
            value={degrees.join(", ")}
          />

          <Info
            icon={<Building2 size={15} />}
            label="Primary Hospital"
            value={doctor.primaryHospital}
          />

          {doctor.bmdcRegNo && (
            <Info
              icon={<Stethoscope size={15} />}
              label="BMDC Registration"
              value={doctor.bmdcRegNo}
            />
          )}
        </div>

        {(doctor.lastVisit || firstFeeChamber) && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3.5 text-xs text-[var(--color-muted)]">
            {doctor.lastVisit && (
              <span>
                Last visit:{" "}
                <strong className="font-semibold text-[var(--color-heading)]">
                  {doctor.lastVisit}
                </strong>
              </span>
            )}

            {firstFeeChamber && (
              <span className="rounded-lg bg-[var(--color-surface-muted)] px-2 py-1 font-semibold text-[var(--color-heading)]">
                ৳{formatVisitFee(firstFeeChamber.visitFee)}
              </span>
            )}
          </div>
        )}
      </article>
    </InteractiveCard>
  );
}
