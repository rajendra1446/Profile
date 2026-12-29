import { Router } from "express";
import { trackVisit, listVisits } from "../controllers/visitController.js";
import { requireAdmin } from "../middleware/auth.js";
import { createRateLimiter } from "../middleware/rateLimit.js";

const router = Router();

const visitLimiter = createRateLimiter({
  windowMs: 60_000,
  max: 15,
  message: "Too many visit notifications.",
});

router.post("/", visitLimiter, trackVisit);
router.get("/", requireAdmin, listVisits);

export default router;

