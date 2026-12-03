// client/src/utils/doctor/doctorValidation.js

// Validates cleaned doctor form payloads before submitting to the server.
// Mirrors server doctor.schema.js limits for immediate inline feedback.

const CURRENT_YEAR = new Date().getFullYear();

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
    const phone = String(chamber?.phone || "").trim();

    if (phone) {
      const digitsOnly = phone.replace(/\D/g, "");
      const validFormat = /^[+]?[0-9\s-]{7,20}$/.test(phone);

      if (!validFormat || digitsOnly.length < 7 || digitsOnly.length > 15) {
        return `Chamber ${index + 1} phone number must be valid (e.g., 01XXXXXXXXX).`;
      }
    }

    if (chamber.visitFee !== null && chamber.visitFee !== undefined) {
      const fee = Number(chamber.visitFee);

      if (!Number.isFinite(fee) || fee < 0 || fee > 100000) {
        return `Chamber ${index + 1} visit fee must be between 0 and 100,000.`;
      }
    }
  }

  return "";
}
