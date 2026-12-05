// server/routes/medicine.routes.js

// Defines authenticated routes for medicine CRUD operations.
// Delegates request handling to dedicated medicine controllers.

import express from "express";

import auth from "../middlewares/auth.js";
import validate, { validateObjectIdParam } from "../middlewares/validate.js";
import { createGuestUploadQuotaGuard } from "../middlewares/guestQuotaGuard.js";
import {
  createMedicineSchema,
  updateMedicineSchema,
} from "../validators/medicine.schema.js";

import {
  getMedicines,
  createMedicineController,
} from "../controllers/medicine/medicineController.js";

import {
  updateMedicine,
  deleteMedicineController,
} from "../controllers/medicine/medicineManagementController.js";

const router = express.Router();

// Reject malformed :id params with 400 before controllers run.
router.param("id", validateObjectIdParam);
const medicineImageQuotaGuard = createGuestUploadQuotaGuard({
  onlyWhenBodyField: "imageUrl",
});

// Fetches the authenticated user's medicines.
router.get("/", auth, getMedicines);

// Creates a new medicine for the authenticated user.
router.post(
  "/",
  auth,
  validate(createMedicineSchema),
  medicineImageQuotaGuard,
  createMedicineController,
);

// Updates an existing medicine owned by the authenticated user.
router.put(
  "/:id",
  auth,
  validate(updateMedicineSchema),
  medicineImageQuotaGuard,
  updateMedicine,
);

// Deletes an existing medicine owned by the authenticated user.
router.delete("/:id", auth, deleteMedicineController);

export default router;
