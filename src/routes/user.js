import { Router } from "express";
import auth from "../middleware/auth.middleware.js";
import role from "../middleware/role.middleware.js";
import { getMyProfile, updateProfile, getMyApplications } from "../controllers/user.js";

const router = Router();

/**
 * USER / STUDENT ROUTES
 */

// Get logged-in user profile
router.get("/me", auth, getMyProfile);

// Update student profile
router.put("/me", auth, role(["STUDENT"]), updateProfile);

// Get logged-in student's applications
router.get("/my-applications", auth, role(["STUDENT"]), getMyApplications);

export default router;
