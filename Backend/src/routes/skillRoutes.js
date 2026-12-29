import { Router } from "express";
import {
  listSkills,
  upsertSkillCategory,
  updateSkillCategory,
  deleteSkillCategory,
} from "../controllers/skillController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/", listSkills);
router.post("/", requireAdmin, upsertSkillCategory);
router.put("/:id", requireAdmin, updateSkillCategory);
router.delete("/:id", requireAdmin, deleteSkillCategory);

export default router;

