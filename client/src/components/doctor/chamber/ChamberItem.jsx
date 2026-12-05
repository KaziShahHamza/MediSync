// client/src/components/doctor/chamber/ChamberItem.jsx

// Renders the fields and controls for one doctor chamber in Light/Dark mode.
// Handles hospital, contact, fee, visiting-day, and visiting-time inputs.

import { Trash2 } from "lucide-react";

import NumberInput from "../../common/NumberInput";
import PhoneInput from "../../common/PhoneInput";
import { LIMITS } from "../../../constants/validationLimits";
import {
  chamberHospitals,
  getChamberHospitalValue,
} from "../../../utils/doctor/doctorFormUtils";
import { getSelectedChamberHospital } from "../../../utils/doctor/doctorFunctions";
import { TimeSelect, PeriodSelect } from "../DoctorFormFields";

// Renders a reusable labeled input inside a chamber card.
function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-[var(--color-secondary)]">
        {label}
      </label>

      <input
        type={type}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="input"
      />
    </div>
  );
}

export default function ChamberItem({
  chamber,
  index,
  total,
  days,
  onChange,
  onHospitalChange,
  onTimeChange,
  onRemove,
}) {
  const selectedHospital = getSelectedChamberHospital(chamber);

  return (
    <div className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-heading)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-xs font-bold text-[var(--color-primary)]">
            {index + 1}
          </span>
          Chamber {index + 1}
        </span>

        {total > 1 && (
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="rounded-lg p-1.5 text-[var(--color-muted)] transition hover:bg-[var(--color-danger-soft)] hover:text-[var(--color-danger)]"
            aria-label={`Remove chamber ${index + 1}`}
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--color-secondary)]">
            Chamber / Hospital
          </label>

          <select
            value={
              selectedHospital ? getChamberHospitalValue(selectedHospital) : ""
            }
            onChange={(event) => onHospitalChange(index, event.target.value)}
            className="input"
          >
            <option value="">Select chamber / hospital</option>

            {chamberHospitals.map((hospital) => (
              <option
                key={hospital.key}
                value={getChamberHospitalValue(hospital)}
              >
                {hospital.name} — {hospital.district}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--color-secondary)]">
              Phone
            </label>

            <PhoneInput
              value={chamber.phone ?? ""}
              onChange={(value) => onChange(index, "phone", value)}
              className="input"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--color-secondary)]">
              Visit Fee
            </label>

            <NumberInput
              max={LIMITS.doctor.visitFee.max}
              decimals={LIMITS.doctor.visitFee.decimals}
              value={chamber.visitFee}
              onChange={(value) => onChange(index, "visitFee", value)}
              placeholder="e.g. 1000"
              className="input"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--color-secondary)]">
            Address
          </label>

          <textarea
            value={chamber.address}
            onChange={(event) => onChange(index, "address", event.target.value)}
            rows={3}
            placeholder="Full chamber address"
            className="input resize-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--color-secondary)]">
            Visiting Days
          </label>

          <div className="grid grid-cols-2 gap-2">
            {days.map((day) => {
              const checked = chamber.visitingDays.includes(day);

              return (
                <label
                  key={day}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                    checked
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-secondary)] hover:border-[var(--color-border-strong)]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => {
                      const nextDays = event.target.checked
                        ? [...chamber.visitingDays, day]
                        : chamber.visitingDays.filter((item) => item !== day);

                      onChange(index, "visitingDays", nextDays);
                    }}
                    className="accent-[var(--color-primary)]"
                  />

                  <span className="truncate">{day}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--color-secondary)]">
            Visiting Time
          </label>

          <div className="grid grid-cols-2 gap-2">
            <TimeSelect
              value={chamber.visitingTime?.startHour || "6"}
              onChange={(event) =>
                onTimeChange(index, "startHour", event.target.value)
              }
            />

            <PeriodSelect
              value={chamber.visitingTime?.startPeriod || "PM"}
              onChange={(event) =>
                onTimeChange(index, "startPeriod", event.target.value)
              }
            />

            <TimeSelect
              value={chamber.visitingTime?.endHour || "9"}
              onChange={(event) =>
                onTimeChange(index, "endHour", event.target.value)
              }
            />

            <PeriodSelect
              value={chamber.visitingTime?.endPeriod || "PM"}
              onChange={(event) =>
                onTimeChange(index, "endPeriod", event.target.value)
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
