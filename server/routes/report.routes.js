// server/routes/report.routes.js

// Defines authenticated routes for medical report management and AI OCR analysis.
// Enforces AI generation rate limits on report summarization requests.

import express from "express";

import auth from "../middlewares/auth.js";
import validate from "../middlewares/validate.js";
import { aiGenerationLimiter } from "../middlewares/rateLimiters.js";
import {
  guestAiQuotaGuard,
  guestUploadQuotaGuard,
} from "../middlewares/guestQuotaGuard.js";
import { medicalRecordSchema } from "../validators/medicalRecord.schema.js";

import {
  getReports,
  createReport,
  analyzeReport,
  deleteReport,
} from "../controllers/reportController.js";

const router = express.Router();

// Register report collection routes.
router.get("/", auth, getReports);
router.post(
  "/",
  auth,
  validate(medicalRecordSchema),
  guestUploadQuotaGuard,
  createReport,
);

// Register report analysis and deletion routes.
router.post(
  "/:id/analyze",
  auth,
  aiGenerationLimiter,
  guestAiQuotaGuard,
  analyzeReport,
);
router.delete("/:id", auth, deleteReport);

export default router;
