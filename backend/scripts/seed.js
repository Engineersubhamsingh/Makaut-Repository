import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";
import Department from "../models/Department.js";
import Subject from "../models/Subject.js";
import Paper from "../models/Paper.js";
import bcrypt from "bcryptjs";

dotenv.config();

const departmentsSeedData = [
  {
    code: "CSE",
    name: "Computer Science & Engineering",
    description: "Programming, algorithms, software engineering, operating systems and core CS subjects."
  },
  {
    code: "CSBS",
    name: "Computer Science & Business Systems",
    description: "CS + Business-focused curriculum covering programming, HR, analytics, strategy and modern computing."
  }
];

const subjectsSeedData = [
  // CSE
  { code: "CSE101", name: "Engineering Mathematics I", departmentCode: "CSE", semester: 1 },
  { code: "CSE102", name: "Basics of Computing", departmentCode: "CSE", semester: 1 },
  { code: "CS301", name: "Data Structures and Algorithms", departmentCode: "CSE", semester: 3 },
  { code: "CS305", name: "Operating Systems", departmentCode: "CSE", semester: 3 },
  { code: "CS501", name: "Database Management Systems", departmentCode: "CSE", semester: 5 },
  { code: "CS503", name: "Computer Networks", departmentCode: "CSE", semester: 5 },
  // CSBS
  { code: "PH-101", name: "Physics 1", departmentCode: "CSBS", semester: 1 },
  { code: "MA-101", name: "Mathematics 1", departmentCode: "CSBS", semester: 1 },
  { code: "MA-201", name: "Mathematics 2", departmentCode: "CSBS", semester: 2 },
  { code: "CH-201", name: "Chemistry 1", departmentCode: "CSBS", semester: 2 },
  { code: "ESC-301", name: "Digital Electronics", departmentCode: "CSBS", semester: 3 },
  { code: "PCC-CSBS301", name: "Data Structures & Algorithms", departmentCode: "CSBS", semester: 3 },
  { code: "CSBS401", name: "Formal Language & Automata Theory", departmentCode: "CSBS", semester: 4 },
  { code: "OOP-CSBS402", name: "Object-Oriented Programming", departmentCode: "CSBS", semester: 4 },
  { code: "PCC-CSBS501", name: "Computer Networks", departmentCode: "CSBS", semester: 5 },
  { code: "ESC-CSBS501", name: "Software Engineering", departmentCode: "CSBS", semester: 5 },
  { code: "ESC-CSBS601", name: "Pattern Recognition", departmentCode: "CSBS", semester: 6 },
  { code: "PEC-CSBS601B", name: "Human Resource Interaction", departmentCode: "CSBS", semester: 6 }
];

const papersSeedData = [
  // CSE Sem 1
  { title: "Engineering Mathematics I - 2022", subjectCode: "CSE101", subjectName: "Engineering Mathematics I", department: "CSE", semester: 1, year: 2022, examType: "End Sem", pdfUrl: "/papers/math_2022.pdf" },
  { title: "Engineering Mathematics I - 2021", subjectCode: "CSE101", subjectName: "Engineering Mathematics I", department: "CSE", semester: 1, year: 2021, examType: "End Sem", pdfUrl: "/papers/math_2021.pdf" },
  { title: "Basics of Computing - 2022", subjectCode: "CSE102", subjectName: "Basics of Computing", department: "CSE", semester: 1, year: 2022, examType: "Mid Sem", pdfUrl: "/papers/boc_2022.pdf" },
  // CSE Sem 3
  { title: "DSA - 2024", subjectCode: "CS301", subjectName: "Data Structures and Algorithms", department: "CSE", semester: 3, year: 2023, examType: "End Sem", pdfUrl: "/papers/DSA_2024.pdf" },
  { title: "DSA - 2022", subjectCode: "CS301", subjectName: "Data Structures and Algorithms", department: "CSE", semester: 3, year: 2022, examType: "End Sem", pdfUrl: "/papers/dsa_2022.pdf" },
  { title: "Operating Systems - 2023", subjectCode: "CS305", subjectName: "Operating Systems", department: "CSE", semester: 3, year: 2023, examType: "End Sem", pdfUrl: "/papers/OS_2024.pdf" },
  // CSE Sem 5
  { title: "DBMS - 2022", subjectCode: "CS501", subjectName: "Database Management Systems", department: "CSE", semester: 5, year: 2022, examType: "End Sem", pdfUrl: "/papers/DBMS_2024.pdf" },
  { title: "Computer Networks - 2024", subjectCode: "CS503", subjectName: "Computer Networks", department: "CSE", semester: 5, year: 2021, examType: "End Sem", pdfUrl: "/papers/CN_2024.pdf" },
  // CSBS Sem 1
  { title: "Physics 1 - 2024", subjectCode: "PH-101", subjectName: "Physics 1", department: "CSBS", semester: 1, year: 2024, examType: "End Sem", pdfUrl: "/papers/PHYSICS1_2024.pdf" },
  { title: "Mathematics 1 - 2024", subjectCode: "MA-101", subjectName: "Mathematics 1", department: "CSBS", semester: 1, year: 2024, examType: "End Sem", pdfUrl: "/papers/MATH1_2024.pdf" },
  // CSBS Sem 2
  { title: "Mathematics 2 - 2024", subjectCode: "MA-201", subjectName: "Mathematics 2", department: "CSBS", semester: 2, year: 2024, examType: "End Sem", pdfUrl: "/papers/MATH2_2024.pdf" },
  { title: "Chemistry 1 - 2024", subjectCode: "CH-201", subjectName: "Chemistry 1", department: "CSBS", semester: 2, year: 2024, examType: "End Sem", pdfUrl: "/papers/CHEM1_2024.pdf" },
  // CSBS Sem 3
  { title: "Digital Electronics - 2024", subjectCode: "ESC-301", subjectName: "Digital Electronics", department: "CSBS", semester: 3, year: 2024, examType: "End Sem", pdfUrl: "/papers/DE_2024.pdf" },
  { title: "DSA (CSBS) - 2024", subjectCode: "PCC-CSBS301", subjectName: "Data Structures & Algorithms", department: "CSBS", semester: 3, year: 2024, examType: "End Sem", pdfUrl: "/papers/CSBS_DSA_2024.pdf" },
  // CSBS Sem 4
  { title: "Formal Language & Automata Theory - 2024", subjectCode: "CSBS401", subjectName: "Formal Language & Automata Theory", department: "CSBS", semester: 4, year: 2024, examType: "End Sem", pdfUrl: "/papers/FLAT_2024.pdf" },
  { title: "Object Oriented Programming - 2024", subjectCode: "OOP-CSBS402", subjectName: "Object-Oriented Programming", department: "CSBS", semester: 4, year: 2024, examType: "End Sem", pdfUrl: "/papers/OOP_2024.pdf" },
  // CSBS Sem 5
  { title: "Computer Networks - 2024", subjectCode: "PCC-CSBS501", subjectName: "Computer Networks", department: "CSBS", semester: 5, year: 2024, examType: "End Sem", pdfUrl: "/papers/CN_2024.pdf" },
  { title: "Software Engineering - 2024", subjectCode: "ESC-CSBS501", subjectName: "Software Engineering", department: "CSBS", semester: 5, year: 2024, examType: "End Sem", pdfUrl: "/papers/SE_2024.pdf" },
  // CSBS Sem 6
  { title: "Pattern Recognition - 2024", subjectCode: "ESC-CSBS601", subjectName: "Pattern Recognition", department: "CSBS", semester: 6, year: 2024, examType: "End Sem", pdfUrl: "/papers/PR_2024.pdf" },
  { title: "Human Resource Interaction - 2024", subjectCode: "PEC-CSBS601B", subjectName: "Human Resource Interaction", department: "CSBS", semester: 6, year: 2024, examType: "End Sem", pdfUrl: "/papers/HRI_2024.pdf" }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected for seeding...");

    // 1. Clean collections
    await User.deleteMany({});
    await Department.deleteMany({});
    await Subject.deleteMany({});
    await Paper.deleteMany({});

    // 2. Create seed Admin User
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      name: "Admin User",
      email: "admin@makaut.com",
      password: adminPassword,
      role: "admin"
    });
    console.log("Admin User seeded:", admin.email);

    // 3. Create seed Student User
    const studentPassword = await bcrypt.hash("student123", 10);
    const student = await User.create({
      name: "Student User",
      email: "student@makaut.com",
      password: studentPassword,
      role: "student"
    });
    console.log("Student User seeded:", student.email);

    // 4. Seed Departments
    const seededDepts = await Department.insertMany(departmentsSeedData);
    console.log(`${seededDepts.length} departments seeded.`);

    // 5. Seed Subjects
    const seededSubjects = await Subject.insertMany(subjectsSeedData);
    console.log(`${seededSubjects.length} subjects seeded.`);

    // 6. Seed Papers (reference seeded admin user)
    const papersToInsert = papersSeedData.map(p => ({
      ...p,
      uploadedBy: admin._id
    }));
    const seededPapers = await Paper.insertMany(papersToInsert);
    console.log(`${seededPapers.length} papers seeded.`);

    console.log("Seeding complete! Closing DB connection.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seed();
