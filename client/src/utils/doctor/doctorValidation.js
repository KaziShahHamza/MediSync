// client/src/utils/doctor/doctorValidation.js

// Validates cleaned doctor form payloads before submitting to the server.
// Mirrors server doctor.schema.js limits for immediate inline feedback.

import { BD_PHONE_REGEX, LIMITS } from "../../constants/validationLimits";

const CURRENT_YEAR = new Date().getFullYear();

function normalizeBdPhone(value) {
  return String(value || "")
    .trim()
    .replace(/[\s-]/g, "")
    .replace(/^\+?880(?=1)/, "0");
}

export function validateDoctorForm(cleanedForm) {
  const name = String(cleanedForm?.name || "").trim();

  if (!name) {
    return "Doctor name is required.";
  }

  if (name.length > 120) {
    return "Doctor name cannot exceed 120 characters.";
  }

  if (String(cleanedForm?.bmdcRegNo || "").trim().length > 50) {
    return "BMDC registration number cannot exceed 50 characters.";
  }

  if (cleanedForm?.lastVisit !== null && cleanedForm?.lastVisit !== undefined) {
    const year = Number(cleanedForm.lastVisit);

    if (!Number.isInteger(year) || year < 1950 || year > CURRENT_YEAR + 1) {
      return "Please select a valid last visit year.";
    }
  }

  const chambers = Array.isArray(cleanedForm?.chambers)
    ? cleanedForm.chambers
    : [];

  if (chambers.length > 10) {
    return "A maximum of 10 chambers is allowed.";
  }

  for (const [index, chamber] of chambers.entries()) {
    const phone = normalizeBdPhone(chamber?.phone);

    if (phone && !BD_PHONE_REGEX.test(phone)) {
      return `Chamber ${index + 1}: enter a valid 11-digit mobile number (01XXXXXXXXX).`;
    }

    if (chamber.visitFee !== null && chamber.visitFee !== undefined) {
      const fee = Number(chamber.visitFee);
      const { min, max } = LIMITS.doctor.visitFee;

      if (!Number.isFinite(fee) || fee < min || fee > max) {
        return `Chamber ${index + 1} visit fee must be between ${min} and ${max} taka.`;
      }
    }
  }

  return "";
}
