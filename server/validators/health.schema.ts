// server/validators/health.schema.ts

// Validates blood pressure, blood sugar, and weight health log payloads.
// Enforces realistic clinical bounds and calendar-valid measurement dates.

import { z } from "zod";

import { optionalText } from "./common.js";

// Coerces numeric form strings into finite numbers while rejecting blank values.
const requiredNumber = <T extends z.ZodTypeAny>(_label: string, schema: T) =>
  z.preprocess((value) => {
    if (typeof value === "string") {
      const trimmed = value.trim();
      return trimmed === "" ? undefined : Number(trimmed);
    }

    return value;
  }, schema);

// Validates YYYY-MM-DD calendar dates without permitting future dates.
const recordedDateSchema = z
  .string({ message: "Blood sugar measurement date is required." })
  .trim()
  .min(1, { message: "Blood sugar measurement date is required." })
  .regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: "Invalid blood sugar measurement date.",
  })
  .refine(
    (value) => {
      const [year, month, day] = value.split("-").map(Number);
      const parsed = new Date(Date.UTC(year, month - 1, day));

      if (
        Number.isNaN(parsed.getTime()) ||
        parsed.getUTCFullYear() !== year ||
        parsed.getUTCMonth() + 1 !== month ||
        parsed.getUTCDate() !== day
      ) {
        return false;
      }

      const todayUtc = new Date();
      todayUtc.setUTCHours(23, 59, 59, 999);

      return parsed.getTime() <= todayUtc.getTime();
    },
    { message: "Invalid blood sugar measurement date." },
  );

const bpLogSchema = z.strictObject({
  type: z.literal("bp"),
  High: requiredNumber(
    "Systolic pressure",
    z
      .number({ message: "Systolic pressure must be a valid number." })
      .finite({ message: "Systolic pressure must be a valid number." })
      .min(20, { message: "Systolic pressure must be at least 20 mmHg." })
      .max(350, { message: "Systolic pressure cannot exceed 350 mmHg." }),
  ),
  Low: requiredNumber(
    "Diastolic pressure",
    z
      .number({ message: "Diastolic pressure must be a valid number." })
      .finite({ message: "Diastolic pressure must be a valid number." })
      .min(10, { message: "Diastolic pressure must be at least 10 mmHg." })
      .max(250, { message: "Diastolic pressure cannot exceed 250 mmHg." }),
  ),
  note: optionalText(500, "Note cannot exceed 500 characters.").optional(),
});

const diabetesLogSchema = z.strictObject({
  type: z.literal("diabetes"),
  glucose: requiredNumber(
    "Blood glucose",
    z
      .number({ message: "Blood glucose must be a valid number." })
      .finite({ message: "Blood glucose must be a valid number." })
      .min(0.5, { message: "Blood glucose must be at least 0.5 mmol/L." })
      .max(60, { message: "Blood glucose cannot exceed 60 mmol/L." }),
  ),
  glucoseTiming: z.enum(["fasting", "postMeal", "random"], {
    message: "Please select a valid glucose measurement timing.",
  }),
  recordedAt: recordedDateSchema,
  note: optionalText(500, "Note cannot exceed 500 characters.").optional(),
});

const weightLogSchema = z.strictObject({
  type: z.literal("weight"),
  weight: requiredNumber(
    "Weight",
    z
      .number({ message: "Weight must be a valid number." })
      .finite({ message: "Weight must be a valid number." })
      .min(1, { message: "Weight must be at least 1 kg." })
      .max(500, { message: "Weight cannot exceed 500 kg." }),
  ),
  note: optionalText(500, "Note cannot exceed 500 characters.").optional(),
});

export const healthLogSchema = z
  .discriminatedUnion("type", [bpLogSchema, diabetesLogSchema, weightLogSchema], {
    message: "Health log type must be bp, diabetes, or weight.",
  })
  .superRefine((data, context) => {
    if (data.type === "bp" && data.High <= data.Low) {
      context.addIssue({
        code: "custom",
        path: ["High"],
        message: "Systolic pressure must be greater than diastolic pressure.",
      });
    }
  });

export type BpLogInput = z.infer<typeof bpLogSchema>;
export type DiabetesLogInput = z.infer<typeof diabetesLogSchema>;
export type WeightLogInput = z.infer<typeof weightLogSchema>;
export type HealthLogInput = z.infer<typeof healthLogSchema>;
