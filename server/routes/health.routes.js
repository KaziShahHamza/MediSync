// server/routes/health.routes.js

// Defines authenticated health log endpoints.
// Delegates request handling to the health controller.

import express from "express";

import auth from "../middlewares/auth.js";
import validate, { validateObjectIdParam } from "../middlewares/validate.js";
import { healthLogSchema } from "../validators/health.schema.js";
import {
  createHealthLog,
  getHealthLogs,
  deleteHealthLog,
} from "../controllers/healthController.js";

const router = express.Router();

// Reject malformed :id params with 400 before controllers run.
router.param("id", validateObjectIdParam);

// Register health log routes.
router.post("/", auth, validate(healthLogSchema), createHealthLog);
router.get("/", auth, getHealthLogs);
router.delete("/:id", auth, deleteHealthLog);

// Export the configured router.
export default router;
