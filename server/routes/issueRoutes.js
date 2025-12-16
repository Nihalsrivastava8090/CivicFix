import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import { getAllIssues } from "../controllers/issueController.js";
import { getAdminStats } from "../controllers/issueController.js";
import { getIssueAnalytics } from "../controllers/issueController.js";



import {
  createIssue,
  getMyIssues,
  updateIssueStatus,
} from "../controllers/issueController.js";

const router = express.Router();

// Citizen routes
router.post("/", authMiddleware, createIssue);
router.get("/my", authMiddleware, getMyIssues);

// Status update (Phase 4)
router.put("/:id/status", authMiddleware, updateIssueStatus);
// Authority route
router.get(
  "/all",
  authMiddleware,
  roleMiddleware(["authority", "admin"]),
  getAllIssues
);
// Admin analytics
router.get(
  "/admin/stats",
  authMiddleware,
  roleMiddleware(["admin"]),
  getAdminStats
);
// Analytics (Admin / Authority)
router.get(
  "/analytics",
  authMiddleware,
  roleMiddleware(["authority", "admin"]),
  getIssueAnalytics
);


export default router;
