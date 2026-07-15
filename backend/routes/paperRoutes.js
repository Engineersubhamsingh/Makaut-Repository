import express from "express";
import {
  getPapers,
  getPaperById,
  uploadPaper,
  updatePaper,
  deletePaper,
} from "../controllers/paperController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getPapers);
router.get("/:id", getPaperById);

// Protected routes (Admin uploads/modifications)
router.post("/upload", protect, upload.single("pdf"), uploadPaper);
router.put("/:id", protect, upload.single("pdf"), updatePaper);
router.delete("/:id", protect, deletePaper);

export default router;
