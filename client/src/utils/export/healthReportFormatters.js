// client/src/utils/export/healthReportFormatters.js

// Provides pure formatting helpers for the 1-page A4 clinical health report.
// Keeps dates, age, height, and dosage patterns concise for physician review.

// Formats an ISO or Date value as "04 Dec 2026".
export function formatReportDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Formats an ISO or Date value as "Dec 2026" (month and year only).
export function formatMonthYear(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
}

// Calculates age in whole years from date of birth.
export function calculateAge(dob) {
  if (!dob) return null;
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 ? age : null;
}

// Formats feet/inches height into clinical notation like 5' 8".
export function formatHeight(height) {
  if (!height || (height.feet == null && height.inches == null)) {
    return "Not recorded";
  }
  const feet = height.feet ?? 0;
  const inches = height.inches ?? 0;
  return `${feet}' ${inches}"`;
}

// Converts dosage array into clinical M-N-Nt shorthand (e.g., "1 - 0 - 1").
export function formatDosagePattern(dosage) {
  if (!Array.isArray(dosage) || dosage.length === 0) {
    return "As directed";
  }

  const slots = { morning: 0, noon: 0, night: 0 };
  for (const item of dosage) {
    if (item?.time && Object.prototype.hasOwnProperty.call(slots, item.time)) {
      slots[item.time] = Number(item.quantity) || 0;
    }
  }

  return `${slots.morning} - ${slots.noon} - ${slots.night}`;
}

// Capitalizes medicine type for table display.
export function formatMedicineType(type) {
  if (!type) return "Other";
  return type.charAt(0).toUpperCase() + type.slice(1);
}
