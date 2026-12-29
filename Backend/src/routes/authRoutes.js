import { Router } from "express";
import { loginAdmin, getCurrentAdmin } from "../controllers/authController.js";
import { requireAdmin } from "../middleware/auth.js";
import { createRateLimiter } from "../middleware/rateLimit.js";

const router = Router();

const loginLimiter = createRateLimiter({
  windowMs: 60_000,
  max: 12,
  message: "Too many login attempts. Please wait a minute before trying again.",
});

router.post("/login", loginLimiter, loginAdmin);
router.get("/me", requireAdmin, getCurrentAdmin);

export default router;

