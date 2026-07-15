import mongoose from "mongoose";

const paperSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subjectCode: { type: String, required: true, uppercase: true, trim: true },
    subjectName: { type: String, required: true, trim: true },
    department: { type: String, required: true, uppercase: true, trim: true }, // e.g. "CSE", "CSBS"
    semester: { type: Number, required: true, min: 1, max: 8 },
    year: { type: Number, required: true, min: 2000, max: new Date().getFullYear() + 1 },
    examType: {
      type: String,
      required: true,
      enum: ["Mid Sem", "End Sem", "Supplementary"],
    },
    pdfUrl: { type: String, required: true }, // URL path to static uploaded file or Cloudinary
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

paperSchema.index({ title: "text", subjectCode: "text", subjectName: "text" });

export default mongoose.model("Paper", paperSchema);
