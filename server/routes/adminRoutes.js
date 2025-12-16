import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
  getAllUsers,
  updateUserRole,
  getAdminStats,
} from "../controllers/adminController.js";

const router = express.Router();

router.get(
  "/users",
  authMiddleware,
  roleMiddleware(["admin"]),
  getAllUsers
);

router.put(
  "/users/:id/role",
  authMiddleware,
  roleMiddleware(["admin"]),
  updateUserRole
);

router.get(
  "/stats",
  authMiddleware,
  roleMiddleware(["admin"]),
  getAdminStats
);

export default router;
