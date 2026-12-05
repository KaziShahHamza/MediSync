// server/validators/common.js

// Provides reusable Zod validation rules shared across API schemas.
// Includes bounded number builders and Bangladeshi phone normalization/validation.

import { z } from "zod";

import { BD_PHONE_REGEX } from "../constants/validationLimits.js";

export const optionalText = (max, message = `Maximum ${max} characters.`) =>
  z.string().trim().max(max, { message });

export const requiredText = (
  max,
  requiredMessage = "This field is required.",
  maxMessage = `Maximum ${max} characters.`,
) =>
  z
    .string()
    .trim()
    .min(1, { message: requiredMessage })
    .max(max, { message: maxMessage });

export const emailSchema = z
  .string()
  .trim()
  .max(254, { message: "Email address is too long." })
  .refine((value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
    message: "Please provide a valid email address.",
  });

// Normalizes spaces, dashes, and +880/880 prefixes so "+880 1711-000101" becomes "01711000101".
export function normalizeBdPhone(value) {
  if (typeof value !== "string") {
    return value;
  }

  return value.trim().replace(/[\s-]/g, "").replace(/^\+?880(?=1)/, "0");
}

// Optional Bangladeshi mobile number: empty string allowed, otherwise 01[3-9]XXXXXXXX.
export const phoneSchema = z.preprocess(
  (value) => (value === null || value === undefined ? "" : normalizeBdPhone(value)),
  z.string().refine((value) => !value || BD_PHONE_REGEX.test(value), {
    message: "Enter a valid 11-digit mobile number (01XXXXXXXXX).",
  }),
);

// Required Bangladeshi mobile number with a custom "required" message.
export const requiredPhoneSchema = (requiredMessage = "Phone number is required.") =>
  z.preprocess(
    (value) => (value === null || value === undefined ? "" : normalizeBdPhone(value)),
    z
      .string()
      .min(1, { message: requiredMessage })
      // Skip the format message when empty so only the "required" error shows.
      .refine((value) => !value || BD_PHONE_REGEX.test(value), {
        message: "Enter a valid 11-digit mobile number (01XXXXXXXXX).",
      }),
  );

// Converts numeric form strings to numbers; blank strings become undefined (treated as missing).
function toNumber(value) {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed === "" ? undefined : Number(trimmed);
  }

  return value;
}

// Builds a finite, bounded number schema with consistent messages for every form.
// Rejects NaN, Infinity, values outside [min, max], and excess decimal places.
export function boundedNumber({ label, min, max, int = false, decimals = 2, unit = "" }) {
  const suffix = unit ? ` ${unit}` : "";
  let schema = z.number({ message: `${label} must be a valid number.` }).finite({
    message: `${label} must be a valid number.`,
  });

  if (int) {
    schema = schema.int({ message: `${label} must be a whole number.` });
  }

  schema = schema
    .min(min, { message: `${label} must be at least ${min}${suffix}.` })
    .max(max, { message: `${label} cannot exceed ${max}${suffix}.` });

  if (!int) {
    // Round-trip check avoids float noise (e.g. 0.1 * 100) while capping decimals.
    schema = schema.refine((n) => Number(n.toFixed(decimals)) === n, {
      message: `${label} can have at most ${decimals} decimal places.`,
    });
  }

  return z.preprocess(toNumber, schema);
}

// Same as boundedNumber but accepts null/blank as "not provided".
export function nullableBoundedNumber(options) {
  return z.preprocess(
    (value) => (value === "" || value === undefined ? null : value),
    boundedNumber(options).nullable(),
  );
}

export function isValidDate(value) {
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}

export function isFutureDate(value) {
  return new Date(value).getTime() > Date.now();
}
