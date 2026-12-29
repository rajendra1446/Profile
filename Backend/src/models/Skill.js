import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, unique: true, trim: true },
    items: [
      {
        name: { type: String, required: true, trim: true },
        level: {
          type: String,
          enum: ["Core", "Proficient", "Working"],
          default: "Proficient",
        },
      },
    ],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Skill = mongoose.model("Skill", skillSchema);

