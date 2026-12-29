import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    subtitle: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Full Stack", "Frontend", "Backend", "Data Science"],
      default: "Full Stack",
    },
    status: {
      type: String,
      enum: ["Live", "Completed", "In Progress"],
      default: "Completed",
    },
    featured: { type: Boolean, default: false },
    badge: { type: String, trim: true, default: "" },
    summary: { type: String, required: true, trim: true },
    highlights: [{ type: String, required: true }],
    architectureNotes: [{ type: String }],
    techStack: [{ type: String, required: true }],
    liveUrl: { type: String, trim: true, default: "" },
    repoUrl: { type: String, trim: true, default: "" },
    year: { type: String, default: "2025" },
    order: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ featured: -1, order: 1, createdAt: -1 });

export const Project = mongoose.model("Project", projectSchema);

