import mongoose from "mongoose";

const socialLinkSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    label: { type: String, trim: true },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, default: "primary" },
    fullName: { type: String, required: true, trim: true },
    headline: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    availability: { type: String, default: "Open to Full-Stack & Frontend roles" },
    photoUrl: { type: String, default: "/images/rajendra.jpg" },
    resumeUrl: { type: String, default: "/resume" },
    yearsLabel: { type: String, default: "1+ yr" },
    socials: [socialLinkSchema],
    highlights: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
  },
  { timestamps: true }
);

export const Profile = mongoose.model("Profile", profileSchema);

