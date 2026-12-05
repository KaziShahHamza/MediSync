// server/validators/medicalRecord.schema.ts

// Validates prescription and medical report creation payloads.
// Enforces title bounds and strict HTTPS Cloudinary image upload URLs.

import { z } from "zod";

import { requiredText } from "./common.js";
import { isValidCloudinaryImageUrl } from "../utils/cloudinaryImageFetch.js";

export const medicalRecordSchema = z.strictObject({
  title: requiredText(
    120,
    "Document title is required.",
    "Document title cannot exceed 120 characters.",
  ),
  imageUrl: z
    .string({ message: "Document image URL is required." })
    .trim()
    .min(1, { message: "Document image URL is required." })
    .max(2048, { message: "Document image URL is too long." })
    .refine((value) => isValidCloudinaryImageUrl(value), {
      message: "Medical document images must be hosted on HTTPS Cloudinary.",
    }),
});

export type MedicalRecordInput = z.infer<typeof medicalRecordSchema>;
