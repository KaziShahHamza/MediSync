// client/src/components/dashboard/DashboardCareOverview.jsx

// Renders interactive read-only Active Medicines and My Doctors cards on the Dashboard.
// Clicking any medicine or doctor opens its frosted detail modal directly on the Dashboard.
// Keeps a clean two-column row layout on both mobile and desktop with subtle hover feedback.

import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  Pill,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";

import MedicineImageModal from "../medicine/modal/MedicineImageModal";
import DoctorModal from "../doctor/DoctorModal";
import {
  formatDosageTime,
  getMedicineTypeLabel,
} from "../../utils/medicine/medicineHelpers";

export default function DashboardCareOverview({
  activeMedicines = [],
  doctors = [],
}) {
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="section-title">Active Care Overview</h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Interactive read-only Active Medicines card */}
        <section className="card flex flex-col justify-between overflow-hidden !p-0">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] px-4 py-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                  <Pill size={20} />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-base font-semibold text-[var(--color-heading)]">
                      Active Medicines
                    </h3>
                    <span className="shrink-0 rounded-full bg-[var(--color-surface-muted)] px-2 py-0.5 text-xs font-semibold tabular-nums text-[var(--color-muted)]">
                      {activeMedicines.length}
                    </span>
                  </div>
                  <p className="truncate text-xs text-[var(--color-muted)]">
                    Currently taking schedule
                  </p>
                </div>
              </div>

              <Link
                to="/medicines"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[var(--color-primary)] transition hover:border-[var(--color-border-accent)] hover:bg-[var(--color-primary-soft)] sm:px-3"
              >
                <span>Manage Medicines</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {activeMedicines.length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-[var(--color-muted)]">
                No active medicines right now.
              </div>
            ) : (
              <ul className="divide-y divide-[var(--color-border)]">
                {activeMedicines.map((medicine) => {
                  const dosage = Array.isArray(medicine.dosage)
                    ? medicine.dosage
                    : [];

                  return (
                    <li key={medicine._id}>
                      <button
                        type="button"
                        onClick={() => setSelectedMedicine(medicine)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150 hover:bg-[var(--color-surface-muted)]/80 sm:px-5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="truncate text-sm font-semibold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary)]">
                              {medicine.name || "Unnamed medicine"}
                            </p>
                            <span className="shrink-0 rounded-full bg-[var(--color-surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-secondary)]">
                              {getMedicineTypeLabel(medicine.type)}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <div className="flex flex-wrap justify-end gap-1">
                            {dosage.length > 0 ? (
                              dosage.map((slot, index) => (
                                <span
                                  key={`${medicine._id}-${slot.time || index}`}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text)]"
                                >
                                  <Clock3
                                    size={11}
                                    className="text-[var(--color-primary)]"
                                  />
                                  <span>{formatDosageTime(slot.time)}</span>
                                  {slot.quantity ? (
                                    <span className="text-[var(--color-muted)]">
                                      ({slot.quantity})
                                    </span>
                                  ) : null}
                                </span>
                              ))
                            ) : (
                              <span className="text-[11px] text-[var(--color-muted)]">
                                No dosage
                              </span>
                            )}
                          </div>

                          <ChevronRight
                            size={15}
                            className="shrink-0 text-[var(--color-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-primary)]"
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Interactive read-only My Doctors card */}
        <section className="card flex flex-col justify-between overflow-hidden !p-0">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] px-4 py-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                  <Stethoscope size={20} />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-base font-semibold text-[var(--color-heading)]">
                      My Doctors
                    </h3>
                    <span className="shrink-0 rounded-full bg-[var(--color-surface-muted)] px-2 py-0.5 text-xs font-semibold tabular-nums text-[var(--color-muted)]">
                      {doctors.length}
                    </span>
                  </div>
                  <p className="truncate text-xs text-[var(--color-muted)]">
                    Saved healthcare specialists
                  </p>
                </div>
              </div>

              <Link
                to="/doctors"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[var(--color-primary)] transition hover:border-[var(--color-border-accent)] hover:bg-[var(--color-primary-soft)] sm:px-3"
              >
                <span>Manage Doctors</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {doctors.length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-[var(--color-muted)]">
                No doctors added yet.
              </div>
            ) : (
              <ul className="divide-y divide-[var(--color-border)]">
                {doctors.map((doctor) => {
                  const specialities = Array.isArray(doctor.specialities)
                    ? doctor.specialities.filter(Boolean)
                    : [];

                  return (
                    <li key={doctor._id}>
                      <button
                        type="button"
                        onClick={() => setSelectedDoctor(doctor)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150 hover:bg-[var(--color-surface-muted)]/80 sm:px-5"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-primary)]">
                            {doctor.name || "Unnamed doctor"}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-[var(--color-secondary)]">
                            {specialities.length > 0
                              ? specialities.join(", ")
                              : "General Physician"}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-2 py-1 text-[11px] font-medium whitespace-nowrap text-[var(--color-muted)]">
                            <CalendarDays
                              size={11}
                              className="text-[var(--color-primary)]"
                            />
                            <span>
                              {doctor.lastVisit
                                ? `Visit: ${doctor.lastVisit}`
                                : "No visit"}
                            </span>
                          </span>

                          <ChevronRight
                            size={15}
                            className="shrink-0 text-[var(--color-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-primary)]"
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Read-only frosted detail modals opened directly from the Dashboard. */}
      <MedicineImageModal
        medicine={selectedMedicine}
        onClose={() => setSelectedMedicine(null)}
      />

      <DoctorModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
      />
    </>
  );
}
