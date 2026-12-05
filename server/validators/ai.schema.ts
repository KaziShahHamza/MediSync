// server/validators/ai.schema.ts

// Validates request bodies for AI summary, chat creation, and medical document analysis.
// Only the supported response languages are accepted; unknown keys are rejected.

import { z } from "zod";

export const AI_LANGUAGES = ["en", "bn"] as const;

export type AiLanguage = (typeof AI_LANGUAGES)[number];

// Body for endpoints that accept an optional response language.
export const aiLanguageSchema = z.strictObject({
  language: z
    .enum(AI_LANGUAGES, { message: "Language must be English or Bangla." })
    .optional(),
});

// Body for endpoints that take no input (e.g. creating an empty chat).
export const emptyBodySchema = z.strictObject({});

export type AiLanguageInput = z.infer<typeof aiLanguageSchema>;
export type EmptyBodyInput = z.infer<typeof emptyBodySchema>;
