// client/src/utils/health/healthValidation.js

// Provides client-side normalization and validation for health metric forms.
// Mirrors server health.schema.js bounds so users receive immediate feedback.

import { LIMITS } from "../../constants/validationLimits";

const ALLOWED_GLUCOSE_TIMINGS = new Set(["fasting", "postMeal", "random"]);
const { health: HEALTH_LIMITS } = LIMITS;

function parseBoundedNumber(rawValue, label, min, max, unit) {
  const trimmed = String(rawValue ?? "").trim();

  if (!trimmed) {
    return { value: null, error: `${label} is required.` };
  }

  const parsed = Number(trimmed);

  if (!Number.isFinite(parsed)) {
    return { value: null, error: `${label} must be a valid number.` };
  }

  if (parsed < min) {
    return { value: null, error: `${label} must be at least ${min} ${unit}.` };
  }

  if (parsed > max) {
    return { value: null, error: `${label} cannot exceed ${max} ${unit}.` };
  }

  return { value: parsed, error: "" };
}

// Validates systolic and diastolic blood pressure inputs.
export function validateBloodPressureForm({ high, low }) {
  const errors = {};

  const highResult = parseBoundedNumber(
    high,
    "Systolic pressure",
    HEALTH_LIMITS.systolic.min,
    HEALTH_LIMITS.systolic.max,
    "mmHg",
  );
  const lowResult = parseBoundedNumber(
    low,
    "Diastolic pressure",
    HEALTH_LIMITS.diastolic.min,
    HEALTH_LIMITS.diastolic.max,
    "mmHg",
  );

  if (highResult.error) errors.high = highResult.error;
  if (lowResult.error) errors.low = lowResult.error;

  if (
    !errors.high &&
    !errors.low &&
    highResult.value <= lowResult.value
  ) {
    errors.high = "Systolic pressure must be greater than diastolic pressure.";
  }

  return {
    values: {
      type: "bp",
      High: highResult.value,
      Low: lowResult.value,
    },
    errors,
  };
}

// Validates blood glucose, timing, and measurement date inputs.
export function validateBloodSugarForm({ glucose, glucoseTiming, recordedAt }) {
  const errors = {};

  const glucoseResult = parseBoundedNumber(
    glucose,
    "Blood glucose",
    HEALTH_LIMITS.glucose.min,
    HEALTH_LIMITS.glucose.max,
    "mmol/L",
  );

  if (glucoseResult.error) {
    errors.glucose = glucoseResult.error;
  }

  const timing = String(glucoseTiming || "").trim();

  if (!ALLOWED_GLUCOSE_TIMINGS.has(timing)) {
    errors.glucoseTiming = "Please select a valid glucose measurement timing.";
  }

  const dateValue = String(recordedAt || "").trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    errors.recordedAt = "Please select a valid measurement date.";
  }

  return {
    values: {
      type: "diabetes",
      glucose: glucoseResult.value,
      glucoseTiming: timing,
      recordedAt: dateValue,
    },
    errors,
  };
}

// Validates profile height presence and weight input for BMI tracking.
export function validateBMIForm({ weight, heightCm }) {
  const errors = {};

  if (!heightCm) {
    errors.height = "Please set your height in your profile first.";
  }

  const weightResult = parseBoundedNumber(
    weight,
    "Weight",
    HEALTH_LIMITS.weight.min,
    HEALTH_LIMITS.weight.max,
    "kg",
  );

  if (weightResult.error) {
    errors.weight = weightResult.error;
  }

  return {
    values: {
      type: "weight",
      weight: weightResult.value,
    },
    errors,
  };
}
