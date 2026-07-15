import express from "express";
import { getDepartments, getSubjects } from "../controllers/paperController.js";

const router = express.Router();

router.get("/departments", getDepartments);
router.get("/subjects", getSubjects);

export default router;
