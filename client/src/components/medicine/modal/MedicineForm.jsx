// client/src/components/medicine/modal/MedicineForm.jsx

// Renders the redesigned medicine creation and editing form with sticky header/footer.
// Delegates form state, validation, image handling, and submission to useMedicineForm.

import { Pill, X } from "lucide-react";

import MedicineBasicInfo from "../MedicineBasicInfo";
import MedicinePricing from "../MedicinePricing";
import MedicineTreatment from "../MedicineTreatment";

import useMedicineForm from "../../../hooks/medicine-form/useMedicineForm";

export default function MedicineForm({
  onSave,
  editing,
  onCancel,
  loading = false,
}) {
  const {
    name,
    setName,
    type,
    handleTypeChange,
    dosage,
    toggleDosageTime,
    updateDosageQuantity,
    pricePerStrip,
    setPricePerStrip,
    piecesPerStrip,
    setPiecesPerStrip,
    pricePerUnit,
    setPricePerUnit,
    unitsPerMonth,
    setUnitsPerMonth,
    imageUrl,
    imagePreview,
    handleImageChange,
    removeImage,
    startMonth,
    setStartMonth,
    startYear,
    setStartYear,
    endMonth,
    setEndMonth,
    endYear,
    setEndYear,
    isActive,
    setIsActive,
    yearOptions,
    pricingType,
    error,
    handleSubmit,
  } = useMedicineForm({
    onSave,
    editing,
  });

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      {/* Sticky header with gradient icon badge and close button. */}
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-xs">
            <Pill size={18} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[var(--color-heading)]">
              {editing ? "Edit Medicine" : "Add Medicine"}
            </h2>

            <p className="text-xs text-[var(--color-muted)] sm:text-sm">
              {editing
                ? "Update your medicine schedule, pricing, or treatment dates."
                : "Add a medicine to your personal treatment list."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-heading)]"
          aria-label="Cancel editing"
        >
          <X size={20} />
        </button>
      </div>

      {/* Scrollable form sections. */}
      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
        <MedicineBasicInfo
          name={name}
          setName={setName}
          type={type}
          onTypeChange={handleTypeChange}
          dosage={dosage}
          onToggleDosageTime={toggleDosageTime}
          onUpdateDosageQuantity={updateDosageQuantity}
          imageUrl={imageUrl}
          imagePreview={imagePreview}
          onImageChange={handleImageChange}
          onRemoveImage={removeImage}
        />

        <div className="h-px bg-[var(--color-border)]" />

        <MedicinePricing
          pricingType={pricingType}
          pricePerStrip={pricePerStrip}
          setPricePerStrip={setPricePerStrip}
          piecesPerStrip={piecesPerStrip}
          setPiecesPerStrip={setPiecesPerStrip}
          pricePerUnit={pricePerUnit}
          setPricePerUnit={setPricePerUnit}
          unitsPerMonth={unitsPerMonth}
          setUnitsPerMonth={setUnitsPerMonth}
          dosage={dosage}
        />

        <div className="h-px bg-[var(--color-border)]" />

        <MedicineTreatment
          startMonth={startMonth}
          setStartMonth={setStartMonth}
          startYear={startYear}
          setStartYear={setStartYear}
          endMonth={endMonth}
          setEndMonth={setEndMonth}
          endYear={endYear}
          setEndYear={setEndYear}
          isActive={isActive}
          setIsActive={setIsActive}
          yearOptions={yearOptions}
        />

        {error && (
          <div className="rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-4 py-3 text-sm text-[var(--color-danger)]">
            {error}
          </div>
        )}
      </div>

      {/* Sticky footer with Cancel and gradient Save CTA. */}
      <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)] disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Saving..." : editing ? "Update Medicine" : "Add Medicine"}
        </button>
      </div>
    </form>
  );
}
