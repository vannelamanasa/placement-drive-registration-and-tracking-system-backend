import express from "express";
const router = express.Router();

import auth from "../middleware/auth.middleware.js";
import role from "../middleware/role.middleware.js";

import { getAllStudents } from "../controllers/auth.js";
import { updateApplicationStatus } from "../controllers/drive.js";

/**
 * ADMIN ROUTES
 */

// Get all students
router.get(
  "/students",
  auth,
  role(["ADMIN"]),
  getAllStudents
);

// Update application status (Shortlisted / Selected / Rejected)
router.put(
  "/applications/:applicationId/status",
  auth,
  role(["ADMIN"]),
  updateApplicationStatus
);

export default router;
