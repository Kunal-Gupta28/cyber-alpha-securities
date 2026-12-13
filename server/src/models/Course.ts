import mongoose, { Schema, model } from "mongoose";

const courseSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    summary: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    level: { type: String, enum: ["beginner", "intermediate", "advanced", "all-levels"], default: "all-levels" },
    published: { type: Boolean, default: false },
    price: { type: Number, min: 0 },
    currency: { type: String, uppercase: true, trim: true },
  },
  { timestamps: true },
);

export const Course = mongoose.models.Course ?? model("Course", courseSchema);
