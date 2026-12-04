// client/src/components/medicine/modal/MedicineImageModalContent.jsx

// Renders the animated, dark-mode-aware medicine details modal.
// Displays treatment, dosage, pricing, status, and zoomable medicine image.

import {
  CalendarDays,
  CircleDollarSign,
  Clock3,
  Package,
  Pencil,
  Pill,
  Trash2,
  X,
} from "lucide-react";

import { AnimatedModal } from "../../motion/MotionPrimitives";
import MedicineImageViewer from "../MedicineImageViewer";

import { formatMedicinePrice } from "../../../utils/medicine/medicineCalculations";
import {
  formatDateLong,
  formatDosageTime,
  getMedicineTypeLabel,
} from "../../../utils/medicine/medicineHelpers";

export default function MedicineImageModalContent({
  medicine,
  isStripMedicine,
  dosage,
  monthlyPieces,
  pricePerPiece,
  monthlyCost,
  isActive,
  zoom,
  onClose,
  onEdit,
  onDelete,
  onZoomIn,
  onZoomOut,
}) {
  // Close the details modal before opening the edit form.
  function handleEdit() {
    if (!medicine || !onEdit) {
      return;
    }

    onClose();
    onEdit(medicine);
  }

  // Close the details modal before opening the delete confirmation dialog.
  function handleDelete() {
    if (!medicine?._id || !onDelete) {
      return;
    }

    onClose();
    onDelete(medicine._id);
  }
  return (
    <AnimatedModal
      open={Boolean(medicine)}
      onBackdropClick={onClose}
      ariaLabel={medicine ? `${medicine.name} details` : "Medicine details"}
      panelClassName="glass-modal-panel flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
    >
      {medicine && (
        <>
          {/* Modal header with gradient pill badge, medicine identity, and close button. */}
          <div className="flex shrink-0 items-center justify-between border-b border-[var(--color-border)] bg-transparent px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-xs">
                <Pill size={18} />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-base font-semibold text-[var(--color-heading)] sm:text-lg">
                    {medicine.name || "Medicine details"}
                  </h2>

                  <span className="rounded-full bg-[var(--color-surface-muted)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-secondary)]">
                    {getMedicineTypeLabel(medicine.type)}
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

                <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                  Detailed medicine information and cost breakdown
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="ml-4 shrink-0 rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)]"
              aria-label="Close medicine details"
            >
              <X size={20} />
            </button>
          </div>

          {/* Two-column body: image viewer + structured clinical/pricing details. */}
          <div className="grid min-h-0 overflow-y-auto lg:grid-cols-2">
            <div className="p-5">
              <MedicineImageViewer
                imageUrl={medicine.imageUrl}
                medicineName={medicine.name}
                zoom={zoom}
                onZoomIn={onZoomIn}
                onZoomOut={onZoomOut}
              />
            </div>

            <div className="space-y-5 border-t border-[var(--color-border)] p-5 lg:border-t-0 lg:border-l">
              {/* Treatment period summary. */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <CalendarDays
                    size={16}
                    className="text-[var(--color-primary)]"
                  />

                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    Treatment period
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                    <p className="text-xs text-[var(--color-muted)]">Started</p>

                    <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                      {formatDateLong(medicine.startDate)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                    <p className="text-xs text-[var(--color-muted)]">Status</p>

                    <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                      {isActive ? "Currently taking" : "Past medicine"}
                    </p>
                  </div>

                  {!isActive && (
                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3 sm:col-span-2">
                      <p className="text-xs text-[var(--color-muted)]">Ended</p>

                      <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                        {formatDateLong(medicine.endDate)}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Dosage schedule for strip-based medicines. */}
              {isStripMedicine && (
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Clock3
                      size={16}
                      className="text-[var(--color-primary)]"
                    />

                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                      Dosage schedule
                    </h3>
                  </div>

                  {dosage.length > 0 ? (
                    <div className="space-y-2">
                      {dosage.map((item) => (
                        <div
                          key={item.time}
                          className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-2.5"
                        >
                          <span className="text-sm font-medium text-[var(--color-heading)]">
                            {formatDosageTime(item.time)}
                          </span>

                          <span className="text-sm text-[var(--color-secondary)]">
                            {item.quantity}{" "}
                            {Number(item.quantity) === 1 ? "piece" : "pieces"}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3.5 py-3 text-sm text-[var(--color-muted)]">
                      No dosage schedule recorded.
                    </p>
                  )}
                </div>
              )}

              {/* Pricing and monthly estimate breakdown. */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <CircleDollarSign
                    size={16}
                    className="text-[var(--color-primary)]"
                  />

                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    Pricing
                  </h3>
                </div>

                {isStripMedicine ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                      <p className="text-xs text-[var(--color-muted)]">
                        Price per strip
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                        {formatMedicinePrice(medicine.pricePerStrip)}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                      <p className="text-xs text-[var(--color-muted)]">
                        Pieces per strip
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[var(--color-heading)]">
                        <Package size={14} className="text-[var(--color-primary)]" />
                        {medicine.piecesPerStrip || 0}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                      <p className="text-xs text-[var(--color-muted)]">
                        Price per piece
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                        {formatMedicinePrice(pricePerPiece)}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                      <p className="text-xs text-[var(--color-muted)]">
                        Monthly usage
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                        {monthlyPieces}{" "}
                        {monthlyPieces === 1 ? "piece" : "pieces"}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                      <p className="text-xs text-[var(--color-muted)]">
                        Price per unit
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                        {formatMedicinePrice(medicine.pricePerUnit)}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
                      <p className="text-xs text-[var(--color-muted)]">
                        Units per month
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                        {monthlyPieces} {monthlyPieces === 1 ? "unit" : "units"}
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-3 flex items-center justify-between rounded-xl border border-[var(--color-border-accent)] bg-[var(--color-primary-soft)] px-4 py-3">
                  <span className="text-sm font-medium text-[var(--color-heading)]">
                    Estimated monthly cost
                  </span>

                  <span className="text-base font-bold text-[var(--color-primary)]">
                    {formatMedicinePrice(monthlyCost)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky frosted footer with Delete, Close, and Edit Medicine actions. */}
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
                  Edit Medicine
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </AnimatedModal>
  );
}
