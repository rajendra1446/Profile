import { z } from "zod";
import { Profile } from "../models/Profile.js";
import { Project } from "../models/Project.js";
import { Experience } from "../models/Experience.js";
import { Education } from "../models/Education.js";
import { Skill } from "../models/Skill.js";
import { Message } from "../models/Message.js";
import { Visit } from "../models/Visit.js";
import { getDBStatus } from "../config/db.js";

const updateProfileSchema = z.object({
  fullName: z.string().min(2).max(120).optional(),
  headline: z.string().min(2).max(160).optional(),
  tagline: z.string().min(2).max(320).optional(),
  summary: z.string().min(10).max(2000).optional(),
  email: z.string().email().optional(),
  phone: z.string().min(5).max(30).optional(),
  location: z.string().min(2).max(120).optional(),
  availability: z.string().max(160).optional(),
  photoUrl: z.string().max(500).optional(),
  resumeUrl: z.string().max(500).optional(),
  yearsLabel: z.string().max(40).optional(),
  socials: z
    .array(
      z.object({
        platform: z.string().min(1),
        url: z.string().min(1),
        label: z.string().optional(),
      })
    )
    .optional(),
  highlights: z
    .array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
      })
    )
    .optional(),
});

export async function getHealth(req, res) {
  const db = getDBStatus();
  res.status(db.connected ? 200 : 503).json({
    success: db.connected,
    service: "rajendra-portfolio-backend-api",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database: db,
  });
}

export async function getPortfolio(req, res, next) {
  try {
    const [profile, projects, experiences, educations, skills] = await Promise.all([
      Profile.findOne({ slug: "primary" }).lean(),
      Project.find().sort({ featured: -1, order: 1, createdAt: -1 }).lean(),
      Experience.find().sort({ order: 1, createdAt: -1 }).lean(),
      Education.find().sort({ order: 1, createdAt: -1 }).lean(),
      Skill.find().sort({ order: 1, category: 1 }).lean(),
    ]);

    return res.json({
      success: true,
      source: "mongodb",
      data: {
        profile,
        projects,
        experiences,
        educations,
        skills,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getProfile(req, res, next) {
  try {
    const profile = await Profile.findOne({ slug: "primary" }).lean();
    if (!profile) {
      return res.status(404).json({ success: false, message: "Profile not seeded yet." });
    }
    return res.json({ success: true, data: profile });
  } catch (err) {
    return next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const payload = updateProfileSchema.parse(req.body);
    const updated = await Profile.findOneAndUpdate(
      { slug: "primary" },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );
    return res.json({
      success: true,
      message: "Profile updated successfully.",
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getAdminStats(req, res, next) {
  try {
    const [
      projectsCount,
      experiencesCount,
      educationsCount,
      skillsCount,
      unreadMessages,
      totalMessages,
      totalVisits,
    ] = await Promise.all([
      Project.countDocuments(),
      Experience.countDocuments(),
      Education.countDocuments(),
      Skill.countDocuments(),
      Message.countDocuments({ status: "unread" }),
      Message.countDocuments(),
      Visit.countDocuments(),
    ]);

    return res.json({
      success: true,
      data: {
        projects: projectsCount,
        experiences: experiencesCount,
        educations: educationsCount,
        skillCategories: skillsCount,
        unreadMessages,
        totalMessages,
        totalVisits,
      },
    });
  } catch (err) {
    return next(err);
  }
}

