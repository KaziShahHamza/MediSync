// server/validators/lifestyle.schema.js

// Validates lifestyle assessment submissions against configured scoring rules.
// Ensures all required questions are answered with valid, non-duplicate options.

import { z } from "zod";

import { SCORING_RULES } from "../utils/lifestyleScoringRules.js";

// Builds per-question Zod schemas directly from SCORING_RULES.
function buildAnswersShape() {
  const shape = {};

  for (const [questionId, rule] of Object.entries(SCORING_RULES)) {
    const allowedOptions = Object.keys(rule.options);

    if (rule.type === "multi") {
      shape[questionId] = z
        .array(
          z.enum(allowedOptions, {
            message: `Invalid answer for ${questionId}.`,
          }),
          { message: `${questionId} must contain an array of answers.` },
        )
        .min(1, { message: `Please answer ${questionId}.` })
        .max(rule.maxSelections, {
          message: `${questionId} allows a maximum of ${rule.maxSelections} selections.`,
        })
        .refine((items) => new Set(items).size === items.length, {
          message: `${questionId} contains duplicate answers.`,
        });
    } else {
      shape[questionId] = z.enum(allowedOptions, {
        message: `Please select a valid answer for ${questionId}.`,
      });
    }
  }

  return shape;
}

export const lifestyleAssessmentSchema = z.strictObject({
  answers: z.strictObject(buildAnswersShape(), {
    message: "Lifestyle answers must be a valid object.",
  }),
});
