import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    employmentType: { type: String, trim: true, default: "Full-time" },
    location: { type: String, trim: true, default: "India" },
    startDate: { type: String, required: true, trim: true },
    endDate: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    highlights: [{ type: String, required: true }],
    techStack: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Experience = mongoose.model("Experience", experienceSchema);

