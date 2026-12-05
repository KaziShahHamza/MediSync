// client/src/components/health/forms/BloodSugarForm.jsx

// Provides a form for recording blood glucose readings.
// Supports measurement date, timing, validation, and saving state.

import { useMemo, useState } from "react";
import { Droplets, Loader2, Save } from "lucide-react";

import NumberInput from "../../common/NumberInput";
import { LIMITS } from "../../../constants/validationLimits";
import { getApiFieldErrors } from "../../../utils/apiFieldErrors";
import { validateBloodSugarForm } from "../../../utils/health/healthValidation";

const CRITICAL_LOW_GLUCOSE = 3.0;
const CRITICAL_HIGH_GLUCOSE = 22.2;

function formatDateLabel(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function formatDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function BloodSugarForm({ onAdd }) {
  const [glucose, setGlucose] = useState("");
  const [glucoseTiming, setGlucoseTiming] = useState("fasting");
  const [isSaving, setIsSaving] = useState(false);

  // Generate the five most recent selectable measurement dates.
  const availableDates = useMemo(() => {
    const dates = [];

    for (let offset = 0; offset < 5; offset++) {
      const date = new Date();

      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - offset);

      dates.push({
        value: formatDateValue(date),
        label: formatDateLabel(date),
      });
    }

    return dates;
  }, []);

  const [recordedAt, setRecordedAt] = useState(availableDates[0]?.value || "");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  // Convert the entered glucose value into a number for critical checks.
  const numericGlucose = Number(glucose);

  const isCritical =
    glucose &&
    (numericGlucose < CRITICAL_LOW_GLUCOSE ||
      numericGlucose >= CRITICAL_HIGH_GLUCOSE);

  // Validate and submit the blood sugar record.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSaving) return;

    const { values, errors: validationErrors } = validateBloodSugarForm({
      glucose,
      glucoseTiming,
      recordedAt,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError("");
      return;
    }

    setErrors({});
    setSubmitError("");
    setIsSaving(true);

    try {
      await onAdd(values);

      setGlucose("");
    } catch (error) {
      console.error("Failed to save blood sugar:", error);
      const fieldErrors = getApiFieldErrors(error);
      if (Object.keys(fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...fieldErrors }));
      } else {
        setSubmitError(error?.message || "Failed to save blood sugar.");
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Display the appropriate action text while saving or notifying.
  const submitLabel = isSaving
    ? isCritical
      ? "Emailing emergency contacts..."
      : "Saving blood sugar..."
    : "Save Blood Sugar";

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-surface space-y-5 rounded-2xl p-4 transition-all duration-150"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
          <Droplets size={20} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-[var(--color-heading)]">
            Log Blood Sugar
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Enter blood glucose level in mmol/L
          </p>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[var(--color-secondary)]">
          Measurement Date
        </label>

        <select
          className="input !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          value={recordedAt}
          onChange={(e) => setRecordedAt(e.target.value)}
        >
          {availableDates.map((date) => (
            <option key={date.value} value={date.value}>
              {date.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[var(--color-secondary)]">
          Measurement Type
        </label>

        <select
          className="input !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          value={glucoseTiming}
          onChange={(e) => setGlucoseTiming(e.target.value)}
        >
          <option value="fasting">Fasting</option>
          <option value="random">Before Meal / Random</option>
          <option value="postMeal">2 Hours After Meal</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[var(--color-secondary)]">
          Blood Glucose
        </label>

        <NumberInput
          max={LIMITS.health.glucose.max}
          decimals={LIMITS.health.glucose.decimals}
          className="input !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          placeholder="Example: 7.4"
          value={glucose}
          onChange={(value) => {
            setGlucose(value);
            setErrors((prev) => ({ ...prev, glucose: "" }));
            setSubmitError("");
          }}
        />
        {errors.glucose && (
          <p className="mt-1.5 text-xs font-medium text-[var(--color-danger)]">
            {errors.glucose}
          </p>
        )}
      </div>

      {(errors.recordedAt || errors.glucoseTiming || submitError) && (
        <p className="rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3 py-2 text-xs font-medium text-[var(--color-danger)]">
          {errors.recordedAt || errors.glucoseTiming || submitError}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSaving}
      >
        {isSaving ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            {submitLabel}
          </>
        ) : (
          <>
            <Save size={18} />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}
