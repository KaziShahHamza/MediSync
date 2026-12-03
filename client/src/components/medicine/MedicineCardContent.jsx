// client/src/components/medicine/MedicineCardContent.jsx

// Renders the redesigned medicine summary card with equal-height alignment.
// Displays treatment status, dosage, usage, pricing, and edit/delete actions.

import {
  CalendarDays,
  CircleDollarSign,
  Clock3,
  ImageOff,
  Pencil,
  Pill,
  Trash2,
} from "lucide-react";

import { InteractiveCard } from "../motion/MotionPrimitives";
import { formatMedicinePrice } from "../../utils/medicine/medicineCalculations";
import {
  formatDate,
  formatDosageTime,
  getMedicineTypeLabel,
} from "../../utils/medicine/medicineHelpers";

export default function MedicineCardContent({
  medicine,
  isStripMedicine,
  monthlyPieces,
  monthlyCost,
  isActive,
  dosage,
  onCardClick,
  onView,
  onEdit,
  onDelete,
  onStopCardClick,
}) {
  return (
    <InteractiveCard className="h-full">
      <article
        onClick={onCardClick}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)] transition hover:border-[var(--color-border-accent)] hover:shadow-[var(--shadow-card-hover)]"
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          // Supports keyboard activation of the medicine card.
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onView(medicine);
          }
        }}
        aria-label={`View ${medicine?.name || "medicine"} details`}
      >
        <div className="flex flex-1 flex-col gap-4">
          {/* Top row: compact thumbnail beside title, status, date, and actions. */}
          <div className="flex items-start gap-3.5 sm:gap-4">
            <div className="relative shrink-0" onClick={onStopCardClick}>
              {medicine?.imageUrl ? (
                <button
                  type="button"
                  onClick={() => onView(medicine)}
                  className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] sm:h-24 sm:w-24"
                  aria-label={`View ${medicine.name} image`}
                >
                  <img
                    src={medicine.imageUrl}
                    alt={medicine.name || "Medicine"}
                    className="h-full w-full object-cover"
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onView(medicine)}
                  className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-muted)] sm:h-24 sm:w-24"
                  aria-label={`View ${medicine.name} details`}
                >
                  <ImageOff size={18} />
                  <span className="text-[11px]">No image</span>
                </button>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Pill
                      size={15}
                      className="shrink-0 text-[var(--color-primary)]"
                    />

                    <h3 className="truncate text-base font-semibold text-[var(--color-heading)]">
                      {medicine?.name || "Unnamed medicine"}
                    </h3>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[var(--color-surface-muted)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-secondary)]">
                      {getMedicineTypeLabel(medicine?.type)}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        isActive
                          ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                          : "bg-[var(--color-surface-muted)] text-[var(--color-muted)]"
                      }`}
                    >
                      {isActive ? "Currently taking" : "Past medicine"}
                    </span>
                  </div>
                </div>

                {/* Quick edit and delete actions (revealed on hover on desktop). */}
                <div
                  className="flex shrink-0 items-center gap-0.5 transition-opacity duration-150 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"
                  onClick={onStopCardClick}
                >
                  <button
                    type="button"
                    onClick={onEdit}
                    className="rounded-lg p-1.5 text-[var(--color-muted)] transition hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]"
                    aria-label={`Edit ${medicine.name}`}
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={onDelete}
                    className="rounded-lg p-1.5 text-[var(--color-muted)] transition hover:bg-[var(--color-danger-soft)] hover:text-[var(--color-danger)]"
                    aria-label={`Delete ${medicine.name}`}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Treatment start and completion dates. */}
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--color-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={13} />
                  Started {formatDate(medicine?.startDate)}
                </span>

                {!isActive && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={13} />
                    Ended {formatDate(medicine?.endDate)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Dosage schedule when strip-based dosage is applicable. */}
          {isStripMedicine && (
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
              <div className="mb-2 flex items-center gap-1.5">
                <Clock3 size={14} className="text-[var(--color-primary)]" />

                <span className="text-xs font-semibold text-[var(--color-secondary)]">
                  Dosage schedule
                </span>
              </div>

              {dosage.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {dosage.map((item) => (
                    <div
                      key={item.time}
                      className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5"
                    >
                      <p className="text-xs font-medium text-[var(--color-heading)]">
                        {formatDosageTime(item.time)}
                      </p>

                      <p className="mt-0.5 text-[11px] text-[var(--color-muted)]">
                        {item.quantity}{" "}
                        {Number(item.quantity) === 1 ? "piece" : "pieces"}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[var(--color-muted)]">
                  No dosage schedule recorded.
                </p>
              )}
            </div>
          )}

          {/* Monthly cost and usage footer aligned at card bottom. */}
          <div className="mt-auto flex flex-wrap gap-5 border-t border-[var(--color-border)] pt-3.5">
            <div className="flex items-center gap-2">
              <CircleDollarSign
                size={15}
                className="text-[var(--color-primary)]"
              />

              <div>
                <p className="text-[11px] text-[var(--color-muted)]">
                  Monthly cost
                </p>

                <p className="text-sm font-semibold text-[var(--color-heading)]">
                  {formatMedicinePrice(monthlyCost)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Pill size={15} className="text-[var(--color-accent)]" />

              <div>
                <p className="text-[11px] text-[var(--color-muted)]">
                  Monthly usage
                </p>

                <p className="text-sm font-semibold text-[var(--color-heading)]">
                  {monthlyPieces}{" "}
                  {isStripMedicine
                    ? monthlyPieces === 1
                      ? "piece"
                      : "pieces"
                    : monthlyPieces === 1
                      ? "unit"
                      : "units"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </InteractiveCard>
  );
}
