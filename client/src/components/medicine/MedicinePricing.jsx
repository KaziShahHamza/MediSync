// client/src/components/medicine/MedicinePricing.jsx

// Handles strip-based and unit-based medicine pricing inputs in Light/Dark mode.
// Provides live usage, price-per-piece, and monthly cost previews.

import { CircleDollarSign } from "lucide-react";

import {
  getDailyMedicinePieces,
  getMonthlyMedicinePieces,
  getPricePerPiece,
  getMedicineMonthlyCost,
  formatMedicinePrice,
} from "../../utils/medicine/medicineCalculations";

export default function MedicinePricing({
  pricingType,
  pricePerStrip,
  setPricePerStrip,
  piecesPerStrip,
  setPiecesPerStrip,
  pricePerUnit,
  setPricePerUnit,
  unitsPerMonth,
  setUnitsPerMonth,
  dosage,
}) {
  const isStrip = pricingType === "strip";
  const dailyPieces = getDailyMedicinePieces(dosage);
  const monthlyPieces = getMonthlyMedicinePieces(dosage);
  const pricePerPiece = getPricePerPiece(pricePerStrip, piecesPerStrip);

  const previewMedicine = {
    pricingType,
    dosage,
    pricePerStrip,
    piecesPerStrip,
    pricePerUnit,
    unitsPerMonth,
  };

  const monthlyCost = getMedicineMonthlyCost(previewMedicine);

  if (isStrip) {
    return (
      <section className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--color-heading)]">
            Pricing
          </h3>

          <p className="mt-0.5 text-xs text-[var(--color-muted)]">
            Enter the strip price and number of pieces in one strip.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pricePerStrip"
              className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
            >
              Price per strip (৳)
            </label>

            <input
              id="pricePerStrip"
              type="number"
              min="0"
              step="0.01"
              value={pricePerStrip}
              onChange={(event) => setPricePerStrip(event.target.value)}
              placeholder="e.g. 50"
              className="input w-full"
            />
          </div>

          <div>
            <label
              htmlFor="piecesPerStrip"
              className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
            >
              Pieces per strip
            </label>

            <input
              id="piecesPerStrip"
              type="number"
              min="1"
              step="1"
              value={piecesPerStrip}
              onChange={(event) => setPiecesPerStrip(event.target.value)}
              placeholder="e.g. 10"
              className="input w-full"
            />
          </div>
        </div>

        <div className="rounded-xl border border-[var(--color-border-accent)] bg-[var(--color-primary-soft)] p-4">
          <div className="mb-3 flex items-center gap-2">
            <CircleDollarSign
              size={17}
              className="text-[var(--color-primary)]"
            />

            <h4 className="text-sm font-semibold text-[var(--color-heading)]">
              Estimated monthly cost
            </h4>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[var(--color-muted)]">Daily usage</p>

              <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                {dailyPieces} pieces
              </p>
            </div>

            <div>
              <p className="text-xs text-[var(--color-muted)]">Monthly usage</p>

              <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                {monthlyPieces} pieces
              </p>
            </div>

            <div>
              <p className="text-xs text-[var(--color-muted)]">
                Price per piece
              </p>

              <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
                {formatMedicinePrice(pricePerPiece)}
              </p>
            </div>
          </div>

          <div className="mt-4 border-t border-[var(--color-border)] pt-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--color-secondary)]">
                Estimated monthly cost
              </span>

              <span className="text-lg font-bold text-[var(--color-primary)]">
                {formatMedicinePrice(monthlyCost)}
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-[var(--color-heading)]">
          Pricing
        </h3>

        <p className="mt-0.5 text-xs text-[var(--color-muted)]">
          Enter the price per unit and estimated monthly usage.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pricePerUnit"
            className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
          >
            Price per unit (৳)
          </label>

          <input
            id="pricePerUnit"
            type="number"
            min="0"
            step="0.01"
            value={pricePerUnit}
            onChange={(event) => setPricePerUnit(event.target.value)}
            placeholder="e.g. 120"
            className="input w-full"
          />
        </div>

        <div>
          <label
            htmlFor="unitsPerMonth"
            className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
          >
            Units per month
          </label>

          <input
            id="unitsPerMonth"
            type="number"
            min="1"
            step="1"
            value={unitsPerMonth}
            onChange={(event) => setUnitsPerMonth(event.target.value)}
            placeholder="e.g. 2"
            className="input w-full"
          />
        </div>
      </div>

      <div className="rounded-xl border border-[var(--color-border-accent)] bg-[var(--color-primary-soft)] p-4">
        <div className="mb-3 flex items-center gap-2">
          <CircleDollarSign
            size={17}
            className="text-[var(--color-primary)]"
          />

          <h4 className="text-sm font-semibold text-[var(--color-heading)]">
            Estimated monthly cost
          </h4>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-[var(--color-muted)]">Monthly usage</p>

            <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
              {Number(unitsPerMonth) > 0 ? Number(unitsPerMonth) : 0} units
            </p>
          </div>

          <div>
            <p className="text-xs text-[var(--color-muted)]">Price per unit</p>

            <p className="mt-1 text-sm font-semibold text-[var(--color-heading)]">
              {formatMedicinePrice(Number(pricePerUnit) > 0 ? pricePerUnit : 0)}
            </p>
          </div>
        </div>

        <div className="mt-4 border-t border-[var(--color-border)] pt-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--color-secondary)]">
              Estimated monthly cost
            </span>

            <span className="text-lg font-bold text-[var(--color-primary)]">
              {formatMedicinePrice(monthlyCost)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
