// server/validators/doctor.schema.ts

// Validates doctor create and update payloads before controller and service logic.
// Enforces field lengths, numeric bounds, visiting hours, and chamber structure.
// Visiting days must be real weekdays and phones must be valid BD mobile numbers.

import { z } from "zod";

import { LIMITS, WEEK_DAYS } from "../constants/validationLimits.js";
import { emailSchema, optionalText, phoneSchema, requiredText } from "./common.js";

const CURRENT_YEAR = new Date().getFullYear();

const optionalNumber = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess(
    (value) => {
      if (value === "" || value === undefined || value === null) {
        return null;
      }

      return typeof value === "string" ? Number(value.trim()) : value;
    },
    schema.nullable(),
  );

const visitingTimeSchema = z.strictObject({
  startHour: optionalNumber(
    z
      .number({ message: "Visiting start hour must be a number." })
      .int()
      .min(1, { message: "Start hour must be between 1 and 12." })
      .max(12, { message: "Start hour must be between 1 and 12." }),
  ).default(null),
  startPeriod: z.enum(["AM", "PM"]).nullable().default(null),
  endHour: optionalNumber(
    z
      .number({ message: "Visiting end hour must be a number." })
      .int()
      .min(1, { message: "End hour must be between 1 and 12." })
      .max(12, { message: "End hour must be between 1 and 12." }),
  ).default(null),
  endPeriod: z.enum(["AM", "PM"]).nullable().default(null),
});

const chamberSchema = z.strictObject({
  name: optionalText(150, "Chamber name cannot exceed 150 characters.").default(""),
  district: optionalText(100, "District cannot exceed 100 characters.").default(""),
  address: optionalText(300, "Chamber address cannot exceed 300 characters.").default(""),
  phone: phoneSchema.default(""),
  serialNumber: optionalText(30, "Serial number cannot exceed 30 characters.").default(""),
  visitFee: optionalNumber(
    z
      .number({ message: "Visit fee must be a valid number." })
      .finite()
      .min(LIMITS.doctor.visitFee.min, { message: "Visit fee cannot be negative." })
      .max(LIMITS.doctor.visitFee.max, {
        message: `Visit fee cannot exceed ${LIMITS.doctor.visitFee.max} taka.`,
      }),
  ).default(null),
  visitingDays: z
    .array(
      z.enum(WEEK_DAYS as [string, ...string[]], {
        message: "Please select a valid visiting day.",
      }),
    )
    .max(7, { message: "A maximum of 7 visiting days is allowed." })
    .refine((days) => new Set(days).size === days.length, {
      message: "Each visiting day can only be selected once.",
    })
    .default([]),
  visitingTime: visitingTimeSchema.optional(),
});

export const doctorSchema = z.strictObject({
  name: requiredText(
    120,
    "Doctor name is required.",
    "Doctor name cannot exceed 120 characters.",
  ),
  bmdcRegNo: optionalText(50, "BMDC registration number is too long.").default(""),
  degrees: z
    .array(z.string().trim().min(1).max(60))
    .max(20, { message: "Too many degrees listed." })
    .default([]),
  specialities: z
    .array(z.string().trim().min(1).max(80))
    .max(20, { message: "Too many specialities listed." })
    .default([]),
  designation: optionalText(120, "Designation cannot exceed 120 characters.").default(""),
  primaryHospital: optionalText(200, "Primary hospital cannot exceed 200 characters.").default(""),
  lastVisit: optionalNumber(
    z
      .number({ message: "Last visit year must be a number." })
      .int({ message: "Last visit year must be a whole number." })
      .min(1950, { message: "Last visit year is too early." })
      .max(CURRENT_YEAR + 1, { message: "Last visit year cannot be in the future." }),
  ).default(null),
  chambers: z
    .array(chamberSchema)
    .max(10, { message: "A maximum of 10 chambers is allowed." })
    .default([]),
  contactInfo: z
    .strictObject({
      phones: z.array(phoneSchema).max(5).default([]),
      emails: z.array(emailSchema).max(5).default([]),
      website: optionalText(254).optional(),
      facebook: optionalText(254).optional(),
      linkedin: optionalText(254).optional(),
    })
    .optional(),
  notes: optionalText(1000, "Notes cannot exceed 1000 characters.").default(""),
});

export type VisitingTimeInput = z.infer<typeof visitingTimeSchema>;
export type ChamberInput = z.infer<typeof chamberSchema>;
export type DoctorInput = z.infer<typeof doctorSchema>;
