// client/src/utils/medicine/medicineValidation.js

// Validates medicine form data before submission.
// Centralizes field, dosage, pricing, and treatment-date validation.

import { LIMITS } from "../../constants/validationLimits";
import {
  DOSAGE_TIME_VALUES,
  MEDICINE_TYPES,
  isStripMedicineType,
} from "../../data/medicineOptions";

const { medicine: MED_LIMITS } = LIMITS;

// Checks whether a value is a valid positive number.
function isPositiveNumber(value) {
  return Number.isFinite(Number(value)) && Number(value) > 0;
}

// Checks whether a number respects the allowed decimal precision.
function hasValidDecimals(value, decimals) {
  const numeric = Number(value);
  return Number(numeric.toFixed(decimals)) === numeric;
}

// Checks whether a value is a valid positive integer.
function isPositiveInteger(value) {
  return Number.isInteger(Number(value)) && Number(value) > 0;
}

// Checks whether a value has been provided.
function hasValue(value) {
  return value !== "" && value !== null && value !== undefined;
}

// Validates the medicine name.
export function validateMedicineName(name) {
  if (typeof name !== "string" || !name.trim()) {
    return "Medicine name is required.";
  }

  if (name.trim().length > MED_LIMITS.nameMax) {
    return `Medicine name cannot exceed ${MED_LIMITS.nameMax} characters.`;
  }

  return null;
}

// Validates the selected medicine type.
export function validateMedicineType(type) {
  if (!type || !MEDICINE_TYPES.some((option) => option.value === type)) {
    return "Medicine type is required.";
  }

  return null;
}

// Validates dosage timing and quantity entries when provided.
export function validateDosage(dosage) {
  if (!Array.isArray(dosage) || dosage.length === 0) {
    return null;
  }

  const dosageTimes = new Set();

  for (const item of dosage) {
    if (!item || !DOSAGE_TIME_VALUES.includes(item.time)) {
      return "Invalid dosage time.";
    }

    if (dosageTimes.has(item.time)) {
      return "Each dosage time can only be selected once.";
    }

    dosageTimes.add(item.time);

    if (!isPositiveInteger(item.quantity)) {
      return "Dosage quantity must be a positive integer.";
    }

    if (Number(item.quantity) > MED_LIMITS.dosageQuantity.max) {
      return `Dosage quantity cannot exceed ${MED_LIMITS.dosageQuantity.max}.`;
    }
  }

  return null;
}

// Validates strip-based pricing fields when provided.
export function validateStripPricing({ pricePerStrip, piecesPerStrip }) {
  if (hasValue(pricePerStrip)) {
    if (!isPositiveNumber(pricePerStrip)) {
      return "Price per strip must be greater than 0.";
    }

    if (Number(pricePerStrip) > MED_LIMITS.price.max) {
      return `Price per strip cannot exceed ${MED_LIMITS.price.max} taka.`;
    }

    if (!hasValidDecimals(pricePerStrip, MED_LIMITS.price.decimals)) {
      return `Price per strip can have at most ${MED_LIMITS.price.decimals} decimal places.`;
    }
  }

  if (hasValue(piecesPerStrip)) {
    if (!isPositiveInteger(piecesPerStrip)) {
      return "Pieces per strip must be a positive integer.";
    }

    if (Number(piecesPerStrip) > MED_LIMITS.piecesPerStrip.max) {
      return `Pieces per strip cannot exceed ${MED_LIMITS.piecesPerStrip.max}.`;
    }
  }

  return null;
}

// Validates unit-based pricing fields when provided.
export function validateUnitPricing({ pricePerUnit, unitsPerMonth }) {
  if (hasValue(pricePerUnit)) {
    if (!isPositiveNumber(pricePerUnit)) {
      return "Price per unit must be greater than 0.";
    }

    if (Number(pricePerUnit) > MED_LIMITS.price.max) {
      return `Price per unit cannot exceed ${MED_LIMITS.price.max} taka.`;
    }

    if (!hasValidDecimals(pricePerUnit, MED_LIMITS.price.decimals)) {
      return `Price per unit can have at most ${MED_LIMITS.price.decimals} decimal places.`;
    }
  }

  if (hasValue(unitsPerMonth)) {
    if (!isPositiveInteger(unitsPerMonth)) {
      return "Units per month must be a positive integer.";
    }

    if (Number(unitsPerMonth) > MED_LIMITS.unitsPerMonth.max) {
      return `Units needed per month cannot exceed ${MED_LIMITS.unitsPerMonth.max}.`;
    }
  }

  return null;
}

// Validates optional treatment start date (must be complete if partially filled).
export function validateStartDate({ startMonth, startYear }) {
  const hasMonth = hasValue(startMonth);
  const hasYear = hasValue(startYear);

  if (hasMonth !== hasYear) {
    return "Please select both start month and start year.";
  }

  return null;
}

// Validates optional treatment end date and chronological consistency.
export function validateEndDate({
  startMonth,
  startYear,
  endMonth,
  endYear,
  isActive,
}) {
  if (isActive) {
    return null;
  }

  const hasEndMonth = hasValue(endMonth);
  const hasEndYear = hasValue(endYear);

  if (!hasEndMonth && !hasEndYear) {
    return null;
  }

  if (hasEndMonth !== hasEndYear) {
    return "Please select both end month and end year.";
  }

  if (hasValue(startMonth) && hasValue(startYear)) {
    const startDate = new Date(Number(startYear), Number(startMonth), 1);
    const endDate = new Date(Number(endYear), Number(endMonth), 1);

    if (endDate < startDate) {
      return "Treatment end date cannot be before the start date.";
    }
  }

  return null;
}

// Runs validation across all medicine form fields in sequence.
export function validateMedicineForm({
  name,
  type,
  dosage,
  pricePerStrip,
  piecesPerStrip,
  pricePerUnit,
  unitsPerMonth,
  startMonth,
  startYear,
  endMonth,
  endYear,
  isActive,
}) {
  // Validate the required medicine identity fields.
  const nameError = validateMedicineName(name);

  if (nameError) return nameError;

  const typeError = validateMedicineType(type);

  if (typeError) return typeError;

  // Validate dosage and pricing according to the medicine pricing model.
  if (isStripMedicineType(type)) {
    const dosageError = validateDosage(dosage);

    if (dosageError) return dosageError;

    const pricingError = validateStripPricing({
      pricePerStrip,
      piecesPerStrip,
    });

    if (pricingError) return pricingError;
  } else {
    const pricingError = validateUnitPricing({
      pricePerUnit,
      unitsPerMonth,
    });

    if (pricingError) return pricingError;
  }

  // Validate the treatment start and optional end dates.
  const startDateError = validateStartDate({
    startMonth,
    startYear,
  });

  if (startDateError) return startDateError;

  const endDateError = validateEndDate({
    startMonth,
    startYear,
    endMonth,
    endYear,
    isActive,
  });

  if (endDateError) return endDateError;

  return null;
}
