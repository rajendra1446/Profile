import { Router } from "express";
import {
  getHealth,
  getPortfolio,
  getProfile,
  updateProfile,
  getAdminStats,
} from "../controllers/portfolioController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/health", getHealth);
router.get("/portfolio", getPortfolio);
router.get("/profile", getProfile);
router.put("/profile", requireAdmin, updateProfile);
router.get("/admin/stats", requireAdmin, getAdminStats);

export default router;

