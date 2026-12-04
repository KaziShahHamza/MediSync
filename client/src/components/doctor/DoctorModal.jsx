// client/src/components/doctor/DoctorModal.jsx

// Displays complete doctor information in an animated, dark-mode-aware modal.
// Reuses DoctorInfo and DoctorChamber components for structured details.

import {
  BadgeCheck,
  Building2,
  CalendarDays,
  GraduationCap,
  Pencil,
  Stethoscope,
  Trash2,
  X,
} from "lucide-react";

import { AnimatedModal } from "../motion/MotionPrimitives";
import DoctorChamber from "./chamber/DoctorChamber";
import DoctorInfo from "./DoctorInfo";

// Renders a reusable section with a consistent heading style.
function Section({ title, children }) {
  return (
    <section>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
        {title}
      </h3>
      {children}
    </section>
  );
}

export default function DoctorModal({ doctor, onClose, onEdit, onDelete }) {
  const degrees = doctor?.degrees || [];
  const specialities = doctor?.specialities || [];
  const chambers = doctor?.chambers || [];

  const hasProfessionalInfo =
    degrees.length > 0 ||
    Boolean(doctor?.bmdcRegNo) ||
    Boolean(doctor?.primaryHospital) ||
    Boolean(doctor?.lastVisit);

  // Close the details modal before opening the edit form.
  function handleEdit() {
    onClose();
    onEdit(doctor);
  }

  // Close the details modal before opening the delete confirmation dialog.
  function handleDelete() {
    if (!doctor?._id || !onDelete) {
      return;
    }

    onClose();
    onDelete(doctor._id);
  }

  return (
    <AnimatedModal
      open={Boolean(doctor)}
      onBackdropClick={onClose}
      ariaLabelledBy="doctor-modal-title"
      panelClassName="glass-modal-panel flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
    >
      {doctor && (
        <>
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--color-border)] bg-transparent px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-xs">
                <Stethoscope size={18} />
              </div>

              <div className="min-w-0">
                <h2
                  id="doctor-modal-title"
                  className="text-xl font-semibold text-[var(--color-heading)]"
                >
                  {doctor.name}
                </h2>

                {doctor.designation && (
                  <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                    {doctor.designation}
                  </p>
                )}

                {specialities.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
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
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)]"
              aria-label="Close doctor details"
            >
              <X size={20} />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-7 overflow-y-auto p-5 sm:p-6">
            {hasProfessionalInfo && (
              <Section title="Professional Information">
                <div className="grid gap-3 sm:grid-cols-2">
                  {doctor.bmdcRegNo && (
                    <DoctorInfo
                      icon={<BadgeCheck size={18} />}
                      label="BMDC Registration"
                      value={doctor.bmdcRegNo}
                    />
                  )}

                  {degrees.length > 0 && (
                    <DoctorInfo
                      icon={<GraduationCap size={18} />}
                      label="Degrees"
                      value={degrees.join(", ")}
                    />
                  )}

                  {doctor.primaryHospital && (
                    <DoctorInfo
                      icon={<Building2 size={18} />}
                      label="Primary Hospital"
                      value={doctor.primaryHospital}
                    />
                  )}

                  {doctor.lastVisit && (
                    <DoctorInfo
                      icon={<CalendarDays size={18} />}
                      label="Last Visit"
                      value={String(doctor.lastVisit)}
                    />
                  )}
                </div>
              </Section>
            )}

            {chambers.length > 0 && (
              <Section title="Chambers">
                <div className="space-y-3">
                  {chambers.map((chamber, index) => (
                    <DoctorChamber
                      key={`${doctor._id}-modal-chamber-${index}`}
                      chamber={chamber}
                      index={index}
                    />
                  ))}
                </div>
              </Section>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] bg-transparent px-5 py-4 sm:px-6">
            {onDelete ? (
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-4 py-2 text-sm font-medium text-[var(--color-danger)] transition hover:bg-[var(--color-danger)] hover:text-white"
              >
                <Trash2 size={16} />
                Delete
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)]"
              >
                Close
              </button>

              {onEdit && (
                <button
                  type="button"
                  onClick={handleEdit}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
                >
                  <Pencil size={16} />
                  Edit Doctor
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </AnimatedModal>
  );
}
