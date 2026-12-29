import { z } from "zod";
import { Skill } from "../models/Skill.js";

const skillCategorySchema = z.object({
  category: z.string().min(2).max(80),
  items: z
    .array(
      z.object({
        name: z.string().min(1).max(60),
        level: z.enum(["Core", "Proficient", "Working"]).default("Proficient"),
      })
    )
    .min(1),
  order: z.number().int().min(0).max(999).optional().default(0),
});

export async function listSkills(req, res, next) {
  try {
    const items = await Skill.find().sort({ order: 1, category: 1 }).lean();
    return res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    return next(err);
  }
}

export async function upsertSkillCategory(req, res, next) {
  try {
    const parsed = skillCategorySchema.parse(req.body);
    const skill = await Skill.findOneAndUpdate(
      { category: parsed.category },
      { $set: parsed },
      { new: true, upsert: true, runValidators: true }
    );
    return res.status(201).json({ success: true, message: "Skill category saved.", data: skill });
  } catch (err) {
    return next(err);
  }
}

export async function updateSkillCategory(req, res, next) {
  try {
    const parsed = skillCategorySchema.partial().parse(req.body);
    const updated = await Skill.findByIdAndUpdate(
      req.params.id,
      { $set: parsed },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: "Skill category not found." });
    }
    return res.json({ success: true, message: "Skill category updated.", data: updated });
  } catch (err) {
    return next(err);
  }
}

export async function deleteSkillCategory(req, res, next) {
  try {
    const deleted = await Skill.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Skill category not found." });
    }
    return res.json({ success: true, message: "Skill category deleted.", data: { id: deleted._id } });
  } catch (err) {
    return next(err);
  }
}

