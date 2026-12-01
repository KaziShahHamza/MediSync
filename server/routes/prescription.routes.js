// server/routes/prescription.routes.js

// Defines authenticated routes for prescription management and AI OCR analysis.
// Enforces AI generation rate limits on prescription summarization requests.

import express from "express";

import auth from "../middlewares/auth.js";
import { aiGenerationLimiter } from "../middlewares/rateLimiters.js";

import {
  getPrescriptions,
  createPrescription,
  analyzePrescription,
  deletePrescription,
} from "../controllers/prescriptionController.js";

const router = express.Router();

// Register prescription collection routes.
router.get("/", auth, getPrescriptions);
router.post("/", auth, createPrescription);

// Register prescription analysis and deletion routes.
router.post("/:id/analyze", auth, aiGenerationLimiter, analyzePrescription);
router.delete("/:id", auth, deletePrescription);

export default router;
