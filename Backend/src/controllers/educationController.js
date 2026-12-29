import { z } from "zod";
import { Education } from "../models/Education.js";

const educationSchema = z.object({
  degree: z.string().min(2).max(160),
  field: z.string().max(120).optional().default(""),
  institution: z.string().min(2).max(200),
  boardOrUniversity: z.string().max(160).optional().default(""),
  location: z.string().max(120).optional().default(""),
  startYear: z.string().min(2).max(30),
  endYear: z.string().min(2).max(30),
  scoreLabel: z.string().max(60).optional().default(""),
  status: z.enum(["Pursuing", "Completed"]).default("Completed"),
  details: z.array(z.string().min(1)).default([]),
  order: z.number().int().min(0).max(999).optional().default(0),
});

export async function listEducation(req, res, next) {
  try {
    const items = await Education.find().sort({ order: 1, createdAt: -1 }).lean();
    return res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    return next(err);
  }
}

export async function createEducation(req, res, next) {
  try {
    const parsed = educationSchema.parse(req.body);
    const created = await Education.create(parsed);
    return res.status(201).json({ success: true, message: "Education added.", data: created });
  } catch (err) {
    return next(err);
  }
}

export async function updateEducation(req, res, next) {
  try {
    const parsed = educationSchema.partial().parse(req.body);
    const updated = await Education.findByIdAndUpdate(
      req.params.id,
      { $set: parsed },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: "Education record not found." });
    }
    return res.json({ success: true, message: "Education updated.", data: updated });
  } catch (err) {
    return next(err);
  }
}

export async function deleteEducation(req, res, next) {
  try {
    const deleted = await Education.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Education record not found." });
    }
    return res.json({ success: true, message: "Education deleted.", data: { id: deleted._id } });
  } catch (err) {
    return next(err);
  }
}

