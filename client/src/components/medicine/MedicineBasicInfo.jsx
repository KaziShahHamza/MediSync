// client/src/components/medicine/MedicineBasicInfo.jsx

// Renders core medicine identity, dosage, and image fields in Light/Dark mode.
// Keeps basic medicine information separate from the main form state.

import { ImagePlus, X } from "lucide-react";

import NumberInput from "../common/NumberInput";
import { LIMITS } from "../../constants/validationLimits";
import {
  isStripMedicineType,
  DOSAGE_OPTIONS,
} from "../../data/medicineOptions";

export default function MedicineBasicInfo({
  name,
  setName,
  type,
  onTypeChange,
  dosage,
  onToggleDosageTime,
  onUpdateDosageQuantity,
  imageUrl,
  imagePreview,
  onImageChange,
  onRemoveImage,
}) {
  // Selects the preview image from the new upload or existing URL.
  const currentImage = imagePreview || imageUrl;

  return (
    <div className="space-y-6">
      {/* Displays the medicine name and type fields. */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label
            htmlFor="medicineName"
            className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
          >
            Medicine name{" "}
            <span className="text-xs font-normal text-[var(--color-muted)]">
              (required)
            </span>
          </label>

          <input
            id="medicineName"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Napa"
            className="input w-full"
            required
          />
        </div>

        <div>
          <label
            htmlFor="medicineType"
            className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
          >
            Medicine type
          </label>

          <select
            id="medicineType"
            value={type}
            onChange={(event) => onTypeChange(event.target.value)}
            className="input w-full"
          >
            <option value="tablet">Tablet</option>
            <option value="capsule">Capsule</option>
            <option value="syrup">Syrup</option>
            <option value="antibiotic">Antibiotic</option>
            <option value="injection">Injection</option>
            <option value="cream">Cream</option>
            <option value="ointment">Ointment</option>
            <option value="drops">Drops</option>
            <option value="inhaler">Inhaler</option>
            <option value="other">Other</option>
          </select>
        </div>
      </section>

      {/* Displays dosage scheduling only for strip-based medicines. */}
      {isStripMedicineType(type) && (
        <section className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-heading)]">
              Dosage schedule
            </h3>

            <p className="mt-0.5 text-xs text-[var(--color-muted)]">
              Select when you take this medicine and enter the quantity for each
              time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {DOSAGE_OPTIONS.map((option) => {
              const selected = dosage.find(
                (item) => item.time === option.value,
              );

              return (
                <div
                  key={option.value}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3 transition ${
                    selected
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface-muted)]"
                  }`}
                >
                  <label className="flex flex-1 cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={Boolean(selected)}
                      onChange={() => onToggleDosageTime(option.value)}
                      className="h-4 w-4 rounded border-[var(--color-border-strong)] accent-[var(--color-primary)]"
                    />

                    <span className="text-sm font-medium text-[var(--color-heading)]">
                      {option.label}
                    </span>
                  </label>

                  {selected && (
                    <div className="flex items-center gap-1.5">
                      <NumberInput
                        max={LIMITS.medicine.dosageQuantity.max}
                        decimals={LIMITS.medicine.dosageQuantity.decimals}
                        value={selected.quantity}
                        onChange={(value) =>
                          onUpdateDosageQuantity(option.value, value)
                        }
                        className="h-8 w-12 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-1.5 text-center text-sm font-medium text-[var(--color-text)]"
                        aria-label={`${option.label} dosage quantity`}
                      />

                      <span className="text-xs text-[var(--color-muted)]">
                        pc
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Provides medicine image upload and preview controls. */}
      <section className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-[var(--color-heading)]">
            Medicine image
          </h3>

          <p className="mt-0.5 text-xs text-[var(--color-muted)]">
            Add an optional photo of the medicine pack or strip.
          </p>
        </div>

        {currentImage ? (
          <div className="relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)]">
            <img
              src={currentImage}
              alt={name || "Medicine"}
              className="h-48 w-full object-contain"
            />

            <button
              type="button"
              onClick={onRemoveImage}
              className="absolute top-3 right-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2 text-[var(--color-muted)] shadow-sm transition hover:text-[var(--color-danger)]"
              aria-label="Remove medicine image"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-6 py-7 text-center transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]">
            <ImagePlus size={26} className="text-[var(--color-primary)]" />

            <span className="mt-2 text-sm font-medium text-[var(--color-heading)]">
              Add medicine image
            </span>

            <span className="mt-1 text-xs text-[var(--color-muted)]">
              JPG, PNG or WebP up to 5MB
            </span>

            <input
              type="file"
              accept="image/*"
              onChange={onImageChange}
              className="hidden"
            />
          </label>
        )}

        {currentImage && (
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] transition hover:bg-[var(--color-surface-muted)]">
            <ImagePlus size={15} />
            Change image
            <input
              type="file"
              accept="image/*"
              onChange={onImageChange}
              className="hidden"
            />
          </label>
        )}
      </section>
    </div>
  );
}
