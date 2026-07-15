import Paper from "../models/Paper.js";
import Department from "../models/Department.js";
import Subject from "../models/Subject.js";

// @desc Get all papers (with search, filter by dept, semester, examType, subject)
// @route GET /api/papers
export const getPapers = async (req, res) => {
  try {
    const { department, semester, subjectCode, examType, search } = req.query;
    let query = {};

    if (department) query.department = department;
    if (semester) query.semester = Number(semester);
    if (subjectCode) query.subjectCode = subjectCode;
    if (examType) query.examType = examType;

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { subjectCode: { $regex: search, $options: "i" } },
        { subjectName: { $regex: search, $options: "i" } }
      ];
    }

    const papers = await Paper.find(query).sort({ year: -1, createdAt: -1 });
    res.json(papers);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching papers", error: error.message });
  }
};

// @desc Get single paper details
// @route GET /api/papers/:id
export const getPaperById = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id);
    if (!paper) {
      return res.status(404).json({ msg: "Paper not found" });
    }
    res.json(paper);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching paper", error: error.message });
  }
};

// @desc Upload a new paper
// @route POST /api/papers/upload
export const uploadPaper = async (req, res) => {
  try {
    const { title, subjectCode, subjectName, department, semester, year, examType } = req.body;

    if (!req.file) {
      return res.status(400).json({ msg: "Please upload a PDF file" });
    }

    // Duplicate Check
    const exists = await Paper.findOne({
      subjectCode,
      department,
      semester: Number(semester),
      year: Number(year),
      examType
    });

    if (exists) {
      return res.status(400).json({ msg: "This paper already exists in the database!" });
    }

    const pdfUrl = `/uploads/${req.file.filename}`;

    const newPaper = await Paper.create({
      title,
      subjectCode,
      subjectName,
      department,
      semester: Number(semester),
      year: Number(year),
      examType,
      pdfUrl,
      uploadedBy: req.user.id
    });

    res.status(201).json(newPaper);
  } catch (error) {
    res.status(500).json({ msg: "Upload failed", error: error.message });
  }
};

// @desc Update existing paper
// @route PUT /api/papers/:id
export const updatePaper = async (req, res) => {
  try {
    const { title, subjectCode, subjectName, department, semester, year, examType } = req.body;

    const paper = await Paper.findById(req.params.id);
    if (!paper) {
      return res.status(404).json({ msg: "Paper not found" });
    }

    paper.title = title || paper.title;
    paper.subjectCode = subjectCode || paper.subjectCode;
    paper.subjectName = subjectName || paper.subjectName;
    paper.department = department || paper.department;
    paper.semester = semester ? Number(semester) : paper.semester;
    paper.year = year ? Number(year) : paper.year;
    paper.examType = examType || paper.examType;

    if (req.file) {
      paper.pdfUrl = `/uploads/${req.file.filename}`;
    }

    const updatedPaper = await paper.save();
    res.json(updatedPaper);
  } catch (error) {
    res.status(500).json({ msg: "Update failed", error: error.message });
  }
};

// @desc Delete a paper
// @route DELETE /api/papers/:id
export const deletePaper = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id);
    if (!paper) {
      return res.status(404).json({ msg: "Paper not found" });
    }

    await paper.deleteOne();
    res.json({ msg: "Paper deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Deletion failed", error: error.message });
  }
};

// @desc Get all departments
// @route GET /api/departments
export const getDepartments = async (req, res) => {
  try {
    const depts = await Department.find();
    res.json(depts);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching departments", error: error.message });
  }
};

// @desc Get all subjects (optionally filtered by departmentCode and/or semester)
// @route GET /api/subjects
export const getSubjects = async (req, res) => {
  try {
    const { departmentCode, semester } = req.query;
    let query = {};
    if (departmentCode) query.departmentCode = departmentCode;
    if (semester) query.semester = Number(semester);

    const subjects = await Subject.find(query);
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching subjects", error: error.message });
  }
};
