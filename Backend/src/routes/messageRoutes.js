import { Router } from "express";
import {
  createMessage,
  listMessages,
  updateMessageStatus,
  deleteMessage,
} from "../controllers/messageController.js";
import { requireAdmin } from "../middleware/auth.js";
import { createRateLimiter } from "../middleware/rateLimit.js";

const router = Router();

const contactLimiter = createRateLimiter({
  windowMs: 60_000,
  max: 8,
  message: "Too many messages submitted. Please wait a minute and try again.",
});

router.post("/", contactLimiter, createMessage);
router.get("/", requireAdmin, listMessages);
router.patch("/:id/status", requireAdmin, updateMessageStatus);
router.delete("/:id", requireAdmin, deleteMessage);

export default router;

