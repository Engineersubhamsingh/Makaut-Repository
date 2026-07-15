import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    departmentCode: { type: String, required: true, uppercase: true, trim: true },
    semester: { type: Number, required: true, min: 1, max: 8 },
  },
  { timestamps: true }
);

subjectSchema.index({ departmentCode: 1, semester: 1 });

export default mongoose.model("Subject", subjectSchema);
