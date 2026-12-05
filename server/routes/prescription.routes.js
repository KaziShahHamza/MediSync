// server/routes/prescription.routes.js

// Defines authenticated routes for prescription management and AI OCR analysis.
// Enforces AI generation rate limits on prescription summarization requests.

import express from "express";

import auth from "../middlewares/auth.js";
import validate, { validateObjectIdParam } from "../middlewares/validate.js";
import { aiLanguageSchema } from "../validators/ai.schema.js";
import { aiGenerationLimiter } from "../middlewares/rateLimiters.js";
import {
  guestAiQuotaGuard,
  guestUploadQuotaGuard,
} from "../middlewares/guestQuotaGuard.js";
import { medicalRecordSchema } from "../validators/medicalRecord.schema.js";

import {
  getPrescriptions,
  createPrescription,
  analyzePrescription,
  deletePrescription,
} from "../controllers/prescriptionController.js";

const router = express.Router();

// Reject malformed :id params with 400 before controllers run.
router.param("id", validateObjectIdParam);

// Register prescription collection routes.
router.get("/", auth, getPrescriptions);
router.post(
  "/",
  auth,
  validate(medicalRecordSchema),
  guestUploadQuotaGuard,
  createPrescription,
);

// Register prescription analysis and deletion routes.
router.post(
  "/:id/analyze",
  auth,
  aiGenerationLimiter,
  validate(aiLanguageSchema),
  guestAiQuotaGuard,
  analyzePrescription,
);
router.delete("/:id", auth, deletePrescription);

export default router;
