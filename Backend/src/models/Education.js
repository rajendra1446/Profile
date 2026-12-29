import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true },
    field: { type: String, trim: true, default: "" },
    institution: { type: String, required: true, trim: true },
    boardOrUniversity: { type: String, trim: true, default: "" },
    location: { type: String, trim: true, default: "" },
    startYear: { type: String, required: true, trim: true },
    endYear: { type: String, required: true, trim: true },
    scoreLabel: { type: String, trim: true, default: "" },
    status: {
      type: String,
      enum: ["Pursuing", "Completed"],
      default: "Completed",
    },
    details: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Education = mongoose.model("Education", educationSchema);

