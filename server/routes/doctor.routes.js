// server/routes/doctor.routes.js

// Defines authenticated routes for doctor management.

import express from "express";

import auth from "../middlewares/auth.js";
import validate, { validateObjectIdParam } from "../middlewares/validate.js";
import { doctorSchema } from "../validators/doctor.schema.js";

import {
  getDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor,
} from "../controllers/doctorController.js";

const router = express.Router();

// Reject malformed :id params with 400 before controllers run.
router.param("id", validateObjectIdParam);

// Retrieve all doctors for the authenticated user.
router.get("/", auth, getDoctors);

// Create a new doctor for the authenticated user.
router.post("/", auth, validate(doctorSchema), createDoctor);

// Update an existing doctor owned by the authenticated user.
router.put("/:id", auth, validate(doctorSchema), updateDoctor);

// Delete an existing doctor owned by the authenticated user.
router.delete("/:id", auth, deleteDoctor);

export default router;
