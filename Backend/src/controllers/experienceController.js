import { z } from "zod";
import { Experience } from "../models/Experience.js";

const experienceSchema = z.object({
  company: z.string().min(2).max(160),
  role: z.string().min(2).max(120),
  employmentType: z.string().max(60).optional().default("Full-time"),
  location: z.string().max(120).optional().default("India"),
  startDate: z.string().min(2).max(40),
  endDate: z.string().min(2).max(40),
  duration: z.string().min(2).max(40),
  highlights: z.array(z.string().min(1)).min(1),
  techStack: z.array(z.string().min(1)).default([]),
  order: z.number().int().min(0).max(999).optional().default(0),
});

export async function listExperiences(req, res, next) {
  try {
    const items = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
    return res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    return next(err);
  }
}

export async function createExperience(req, res, next) {
  try {
    const parsed = experienceSchema.parse(req.body);
    const created = await Experience.create(parsed);
    return res.status(201).json({ success: true, message: "Experience added.", data: created });
  } catch (err) {
    return next(err);
  }
}

export async function updateExperience(req, res, next) {
  try {
    const parsed = experienceSchema.partial().parse(req.body);
    const updated = await Experience.findByIdAndUpdate(
      req.params.id,
      { $set: parsed },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: "Experience not found." });
    }
    return res.json({ success: true, message: "Experience updated.", data: updated });
  } catch (err) {
    return next(err);
  }
}

export async function deleteExperience(req, res, next) {
  try {
    const deleted = await Experience.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Experience not found." });
    }
    return res.json({ success: true, message: "Experience deleted.", data: { id: deleted._id } });
  } catch (err) {
    return next(err);
  }
}

