// client/src/components/medicine/MedicineMonthlyCost.jsx

// Displays the estimated monthly medicine cost and active/completed counts.
// Uses a restrained Royal Blue to Sky Blue accent card with dark-mode support.

import { CheckCircle2, CircleDollarSign, Pill, TrendingUp } from "lucide-react";

import {
  getTotalMonthlyMedicineCost,
  formatMedicinePrice,
} from "../../utils/medicine/medicineCalculations";

export default function MedicineMonthlyCost({ medicines = [] }) {
  // Separates active and completed counts for the summary strip.
  const activeMedicines = medicines.filter(
    (medicine) => medicine?.isActive !== false,
  );
  const completedCount = medicines.length - activeMedicines.length;

  // Calculates the aggregate monthly cost for the medicine collection.
  const totalMonthlyCost = getTotalMonthlyMedicineCost(medicines);

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {/* Primary monthly cost highlight with restrained frosted brand gradient. */}
      <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 p-5 text-white shadow-[0_8px_24px_rgba(37,99,235,0.24),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.35)] md:col-span-2">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
              <CircleDollarSign className="h-6 w-6 text-white" />
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-sky-100">
                Estimated Monthly Cost
              </p>

              <p className="mt-1 text-3xl font-bold tracking-tight">
                {formatMedicinePrice(totalMonthlyCost)}
              </p>

              <p className="mt-1 text-xs text-sky-100/90">
                Calculated from your active medicines over a 30-day cycle.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl bg-white/15 px-3 py-2 text-xs font-medium text-white sm:self-center">
            <TrendingUp className="h-4 w-4" />
            <span>
              {activeMedicines.length} active{" "}
              {activeMedicines.length === 1 ? "medicine" : "medicines"}
            </span>
          </div>
        </div>
      </div>

      {/* Compact treatment status breakdown card. */}
      <div className="glass-surface flex flex-col justify-center gap-3 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-sm text-[var(--color-secondary)]">
            <Pill size={16} className="text-[var(--color-primary)]" />
            Currently taking
          </span>

          <span className="rounded-full bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-sm font-semibold text-[var(--color-primary)]">
            {activeMedicines.length}
          </span>
        </div>

        <div className="h-px bg-[var(--color-border)]" />

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-sm text-[var(--color-secondary)]">
            <CheckCircle2 size={16} className="text-[var(--color-success)]" />
            Past medicines
          </span>

          <span className="rounded-full bg-[var(--color-surface-muted)] px-2.5 py-0.5 text-sm font-semibold text-[var(--color-secondary)]">
            {completedCount}
          </span>
        </div>
      </div>
    </section>
  );
}
