// client/src/components/health/forms/BMIForm.jsx

// Provides a BMI calculation and weight recording form.
// Uses profile height as the permanent height source for BMI calculations.

import { useMemo, useState } from "react";
import { Scale, Save, Ruler, Weight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BMIResult from "../BMIResult";
import { useProfile } from "../../../context/ProfileContext";
import NumberInput from "../../common/NumberInput";
import { LIMITS } from "../../../constants/validationLimits";
import { getApiFieldErrors } from "../../../utils/apiFieldErrors";
import { validateBMIForm } from "../../../utils/health/healthValidation";

export default function BMIForm({ onAdd }) {
  const { profile } = useProfile();

  const [weight, setWeight] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const navigate = useNavigate();

  // Convert the profile height from feet and inches into centimeters.
  const heightCm = useMemo(() => {
    const feet = Number(profile?.height?.feet) || 0;
    const inches = Number(profile?.height?.inches) || 0;

    if (!feet && !inches) return null;

    const totalInches = feet * 12 + inches;

    return totalInches * 2.54;
  }, [profile]);

  // Calculate the current BMI from saved height and entered weight.
  const bmi = useMemo(() => {
    if (!heightCm || !weight) return null;

    const heightMeters = heightCm / 100;

    return (Number(weight) / (heightMeters * heightMeters)).toFixed(1);
  }, [heightCm, weight]);

  // Save the current weight as a health log after validation.
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { values, errors: validationErrors } = validateBMIForm({
      weight,
      heightCm,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError("");
      return;
    }

    setErrors({});
    setSubmitError("");

    try {
      await onAdd(values);
      setWeight("");
    } catch (error) {
      const fieldErrors = getApiFieldErrors(error);
      if (Object.keys(fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...fieldErrors }));
      } else {
        setSubmitError(error?.message || "Failed to save BMI.");
      }
    }
  };

  // Build a readable representation of the saved profile height.
  const heightDisplay =
    profile?.height?.feet || profile?.height?.inches
      ? `${profile.height.feet || 0} ft ${profile.height.inches || 0} in`
      : "Height not set";

  // Navigate to the profile page for height management.
  const handleHeightNavigation = (path) => {
    window.scrollTo(0, 0);
    navigate(path);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-surface space-y-5 rounded-2xl p-4 transition-all duration-150"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <Scale size={20} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-[var(--color-heading)]">
            BMI Calculator
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Uses your saved profile height
          </p>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[var(--color-secondary)]">
          Height
        </label>

        <div className="glass-surface flex items-center gap-3 rounded-xl px-4 py-3">
          <Ruler size={18} className="shrink-0 text-[var(--color-muted)]" />

          {heightCm ? (
            <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-[var(--color-heading)]">
                  {heightDisplay}
                </p>

                <p className="text-xs text-[var(--color-muted)]">
                  Retrieved from your profile
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleHeightNavigation("/settings")}
                className="shrink-0 text-xs font-semibold text-[var(--color-primary)] hover:underline"
              >
                Change?
              </button>
            </div>
          ) : (
            <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
              <p className="text-sm font-medium text-[var(--color-danger)]">
                Height not set
              </p>

              <button
                type="button"
                onClick={() => handleHeightNavigation("/profile")}
                className="shrink-0 text-xs font-semibold text-[var(--color-primary)] hover:underline"
              >
                Set height
              </button>
            </div>
          )}
        </div>

        {!heightCm && (
          <p className="mt-2 text-xs text-[var(--color-danger)]">
            Please set your height in your profile first.
          </p>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[var(--color-secondary)]">
          Weight
        </label>

        <div className="relative">
          <Weight
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]"
          />

          <NumberInput
            max={LIMITS.health.weight.max}
            decimals={LIMITS.health.weight.decimals}
            className="input !pl-10 !bg-white/55 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:!bg-slate-900/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            placeholder="Weight in kg"
            value={weight}
            onChange={(value) => {
              setWeight(value);
              setErrors((prev) => ({ ...prev, weight: "" }));
              setSubmitError("");
            }}
          />
        </div>
        {errors.weight && (
          <p className="mt-1.5 text-xs font-medium text-[var(--color-danger)]">
            {errors.weight}
          </p>
        )}
      </div>

      <BMIResult bmi={bmi} />

      {submitError && (
        <p className="rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] px-3 py-2 text-xs font-medium text-[var(--color-danger)]">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-gradient-to-r from-[#2563EB]/85 to-[#0EA5E9]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_2px_rgba(15,23,42,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/45 hover:from-[#1D4ED8]/95 hover:to-[#0284C7]/95 hover:shadow-[0_10px_24px_rgba(37,99,235,0.38),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save size={18} />
        Save BMI
      </button>
    </form>
  );
}
