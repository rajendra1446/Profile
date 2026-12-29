import { z } from "zod";
import { Project } from "../models/Project.js";

const projectSchema = z.object({
  title: z.string().min(2).max(120),
  slug: z
    .string()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only.")
    .optional(),
  subtitle: z.string().min(2).max(160),
  category: z.enum(["Full Stack", "Frontend", "Backend", "Data Science"]).default("Full Stack"),
  status: z.enum(["Live", "Completed", "In Progress"]).default("Completed"),
  featured: z.boolean().default(false),
  badge: z.string().max(80).optional().default(""),
  summary: z.string().min(10).max(1200),
  highlights: z.array(z.string().min(1)).default([]),
  architectureNotes: z.array(z.string().min(1)).default([]),
  techStack: z.array(z.string().min(1)).min(1),
  liveUrl: z.string().max(400).optional().default(""),
  repoUrl: z.string().max(400).optional().default(""),
  year: z.string().max(20).optional().default("2026"),
  order: z.number().int().min(0).max(999).optional().default(0),
});

function toSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function listProjects(req, res, next) {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") {
      filter.category = String(req.query.category);
    }
    if (req.query.featured === "true") {
      filter.featured = true;
    }

    const projects = await Project.find(filter)
      .sort({ featured: -1, order: 1, createdAt: -1 })
      .lean();

    return res.json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getProjectBySlug(req, res, next) {
  try {
    const { slug } = req.params;
    const project = await Project.findOneAndUpdate(
      { slug: slug.toLowerCase() },
      { $inc: { views: 1 } },
      { new: true }
    ).lean();

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }

    return res.json({ success: true, data: project });
  } catch (err) {
    return next(err);
  }
}

export async function createProject(req, res, next) {
  try {
    const parsed = projectSchema.parse(req.body);
    const slug = parsed.slug || toSlug(parsed.title);

    const project = await Project.create({ ...parsed, slug });
    return res.status(201).json({
      success: true,
      message: "Project created successfully.",
      data: project,
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateProject(req, res, next) {
  try {
    const parsed = projectSchema.partial().parse(req.body);
    if (parsed.title && !parsed.slug) {
      parsed.slug = toSlug(parsed.title);
    }

    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: parsed },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }

    return res.json({
      success: true,
      message: "Project updated successfully.",
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }
    return res.json({
      success: true,
      message: "Project deleted successfully.",
      data: { id: deleted._id },
    });
  } catch (err) {
    return next(err);
  }
}

