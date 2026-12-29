import mongoose from "mongoose";

const visitSchema = new mongoose.Schema(
  {
    path: { type: String, default: "/", maxlength: 200 },
    referrer: { type: String, default: "Direct", maxlength: 400 },
    device: { type: String, default: "Unknown", maxlength: 60 },
    browser: { type: String, default: "Unknown", maxlength: 60 },
    visitorHash: { type: String, required: true, index: true },
    emailSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

visitSchema.index({ createdAt: -1 });
visitSchema.index({ visitorHash: 1, createdAt: -1 });

export const Visit = mongoose.model("Visit", visitSchema);

