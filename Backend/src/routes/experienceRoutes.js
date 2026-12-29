import { Router } from "express";
import {
  listExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from "../controllers/experienceController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/", listExperiences);
router.post("/", requireAdmin, createExperience);
router.put("/:id", requireAdmin, updateExperience);
router.delete("/:id", requireAdmin, deleteExperience);

export default router;

