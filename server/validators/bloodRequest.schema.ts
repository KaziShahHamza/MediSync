// server/validators/bloodRequest.schema.ts

// Defines request schemas for blood request creation and updates.
// District and upazila must come from the server copy of the Bangladesh location list.

import { z } from "zod";

import { BLOOD_GROUPS } from "../utils/blood/bloodRequestHelpers.js";
import { isValidDistrict, isValidUpazila } from "../constants/locations.js";
import { requiredPhoneSchema, requiredText } from "./common.js";

const integerField = (min: number, max: number, message: string) =>
  z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() !== "" ? Number(value) : value,
    z
      .number({ error: message })
      .int({ message })
      .min(min, { message })
      .max(max, { message }),
  );

const optionalText = (max: number, message: string) =>
  z.preprocess(
    (value) => (value === null || value === undefined ? "" : value),
    z.string().trim().max(max, { message }),
  );

const requiredRequestText = (
  max: number,
  requiredMessage: string,
  maxMessage: string,
) =>
  z.preprocess(
    (value) => (value === null || value === undefined ? "" : value),
    requiredText(max, requiredMessage, maxMessage),
  );

const phoneSchema = requiredPhoneSchema("Contact phone is required.");

const transportFields = {
  deviceId: z
    .string()
    .trim()
    .max(100, { message: "Invalid device identifier." })
    .optional()
    .default(""),
  managementToken: z
    .string()
    .trim()
    .max(256, { message: "Invalid management token." })
    .optional()
    .default(""),
};

const bloodRequestFields = {
  bloodGroup: requiredRequestText(
    10,
    "Blood group is required.",
    "Please select a valid blood group.",
  ).refine((value) => !value || BLOOD_GROUPS.includes(value), {
    message: "Please select a valid blood group.",
  }),
  bagsNeeded: integerField(1, 20, "Number of bags must be between 1 and 20."),
  neededWithinDays: z.preprocess(
    (value) => (value === "" || value === null || value === undefined ? 7 : value),
    integerField(1, 7, "Please select a valid timeframe between 1 and 7 days."),
  ),
  compensationOffered: z.preprocess(
    (value) => (value === "" || value === null || value === undefined ? false : value),
    z.boolean({
      error: "Please specify whether you will provide travel cost or honorarium.",
    }),
  ),
  district: requiredRequestText(
    100,
    "District is required.",
    "District is too long.",
  ),
  upazila: requiredRequestText(
    100,
    "Upazila is required.",
    "Upazila is too long.",
  ),
  hospitalName: optionalText(200, "Hospital name is too long."),
  hospitalAddress: optionalText(500, "Hospital address is too long."),
  contactPhone: phoneSchema,
  requesterName: optionalText(100, "Requester name is too long."),
  notes: optionalText(1000, "Notes are too long."),
};

// Rejects locations that are not in the dropdown list (e.g. crafted API requests).
export const bloodRequestSchema = z
  .strictObject({
    ...bloodRequestFields,
    ...transportFields,
  })
  .superRefine((data, context) => {
    if (!isValidDistrict(data.district)) {
      context.addIssue({
        code: "custom",
        path: ["district"],
        message: "Please select a valid district.",
      });
      return;
    }

    if (!isValidUpazila(data.district, data.upazila)) {
      context.addIssue({
        code: "custom",
        path: ["upazila"],
        message: "Please select a valid upazila for the chosen district.",
      });
    }
  });

export type BloodRequestInput = z.infer<typeof bloodRequestSchema>;
