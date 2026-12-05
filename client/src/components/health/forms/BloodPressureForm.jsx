// client/src/components/health/forms/BloodPressureForm.jsx

// Provides a form for recording systolic and diastolic blood pressure.
// Handles validation, saving state, and potentially critical readings.

import { useState } from "react";
import { HeartPulse, Loader2, Save } from "lucide-react";

import NumberInput from "../../common/NumberInput";
import { LIMITS } from "../../../constants/validationLimits";
import { getApiFieldErrors } from "../../../utils/apiFieldErrors";
import { validateBloodPressureForm } from "../../../utils/health/healthValidation";

const CRITICAL_SYSTOLIC = 180;
const CRITICAL_DIASTOLIC = 120;

export default function BloodPressureForm({ onAdd }) {
  const [high, setHigh] = useState("");
  const [low, setLow] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Detect readings that may require emergency notification handling.
  const isCritical =
    Number(high) > CRITICAL_SYSTOLIC || Number(low) > CRITICAL_DIASTOLIC;

  // Validate and submit the blood pressure record.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSaving) return;

    const { values, errors: validationErrors } = validateBloodPressureForm({
      high,
      low,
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

      setHigh("");
      setLow("");
    } catch (error) {
      console.error("Failed to save blood pressure:", error);
      const fieldErrors = getApiFieldErrors(error, { High: "high", Low: "low" });
      if (Object.keys(fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...fieldErrors }));
      } else {
        setSubmitError(error?.message || "Failed to save blood pressure.");
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Keep the submit button state synchronized with the save operation.
  const submitLabel = isSaving
    ? isCritical
      ? "Emailing emergency contacts..."
      : "Saving blood pressure..."
    : "Save Blood Pressure";

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-surface space-y-5 rounded-2xl p-4 transition-all duration-150"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-danger-soft)] text-[var(--color-danger)]">
          <HeartPulse size={20} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-[var(--color-heading)]">
            Log Blood Pressure
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Normal range: below 120 / 80 mmHg
          </p>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[var(--color-secondary)]">
          Systolic Pressure (High)
        </label>

        <NumberInput
          max={LIMITS.health.systolic.max}
          decimals={LIMITS.health.systolic.decimals}
          className="input !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          placeholder="Example: 120"
          value={high}
          onChange={(value) => {
            setHigh(value);
            setErrors((prev) => ({ ...prev, high: "" }));
            setSubmitError("");
          }}
        />
        {errors.high && (
          <p className="mt-1.5 text-xs font-medium text-[var(--color-danger)]">
            {errors.high}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[var(--color-secondary)]">
          Diastolic Pressure (Low)
        </label>

        <NumberInput
          max={LIMITS.health.diastolic.max}
          decimals={LIMITS.health.diastolic.decimals}
          className="input !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          placeholder="Example: 80"
          value={low}
          onChange={(value) => {
            setLow(value);
            setErrors((prev) => ({ ...prev, low: "" }));
            setSubmitError("");
          }}
        />
        {errors.low && (
          <p className="mt-1.5 text-xs font-medium text-[var(--color-danger)]">
            {errors.low}
          </p>
        )}
      </div>

      {submitError && (
        <p className="rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3 py-2 text-xs font-medium text-[var(--color-danger)]">
          {submitError}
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
