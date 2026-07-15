// import React from "react";
// import { departments } from "../data/departments";
// import DepartmentCard from "../components/DepartmentCard";

// export default function DepartmentsPage() {
//   const totalDepartments = departments.length;
//   const totalPapers = departments.reduce((s, d) => s + (d.papersCount || 0), 0);
//   const totalSubjects = departments.reduce((s, d) => {
//     const sems = Object.values(d.semesters || {});
//     return s + sems.reduce((acc, arr) => acc + arr.length, 0);
//   }, 0);

//   return (
//     <main className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn">

//       {/* HEADER */}
//       <div className="mb-10">
//         <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
//           Browse by Department
//         </h1>
//         <p className="text-slate-600 mt-2 text-base">
//           Select a department to explore semesters, subjects and study materials.
//         </p>
//       </div>

//       {/* STATS SECTION (Improved UI) */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">

//         <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-white border shadow-sm p-5 hover:shadow-md transition">
//           <div className="text-slate-500 text-sm">Departments</div>
//           <div className="mt-1 text-2xl font-semibold text-indigo-700">{totalDepartments}</div>
//         </div>

//         <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-white border shadow-sm p-5 hover:shadow-md transition">
//           <div className="text-slate-500 text-sm">Total Papers</div>
//           <div className="mt-1 text-2xl font-semibold text-emerald-700">{totalPapers}</div>
//         </div>

//         <div className="rounded-xl bg-gradient-to-br from-amber-50 to-white border shadow-sm p-5 hover:shadow-md transition">
//           <div className="text-slate-500 text-sm">Subjects</div>
//           <div className="mt-1 text-2xl font-semibold text-amber-700">{totalSubjects}</div>
//         </div>

//         <div className="rounded-xl bg-gradient-to-br from-pink-50 to-white border shadow-sm p-5 hover:shadow-md transition">
//           <div className="text-slate-500 text-sm">Semesters</div>
//           <div className="mt-1 text-2xl font-semibold text-pink-700">1–8</div>
//         </div>
        
//       </div>

//       {/* DEPARTMENT CARDS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {departments.map((d) => (
//           <div className="animate-slideUp" key={d.code}>
//             <DepartmentCard dept={d} />
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// }


// import React from "react";
// import { motion } from "framer-motion";
// import { departments } from "../data/departments";
// import DepartmentCard from "../components/DepartmentCard";

// export default function DepartmentsPage() {
//   const totalDepartments = departments.length;
//   const totalPapers = departments.reduce((s, d) => s + (d.papersCount || 0), 0);
//   const totalSubjects = departments.reduce((s, d) => {
//     const sems = Object.values(d.semesters || {});
//     return s + sems.reduce((acc, arr) => acc + arr.length, 0);
//   }, 0);

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-[#f7efe7] via-[#fdf7f3] to-[#fde8e8] px-6 py-14">

//       {/* HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="max-w-7xl mx-auto mb-12"
//       >
//         <h1 className="text-4xl font-extrabold tracking-tight text-[#5b2d2d]">
//           Browse by Department
//         </h1>
//         <p className="mt-3 text-[#7a4a4a] text-lg max-w-2xl">
//           Choose a department to explore semesters, subjects and previous year question papers.
//         </p>
//       </motion.div>

//       {/* STATS */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.1 }}
//         className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-14"
//       >
//         {/* Departments */}
//         <div className="rounded-2xl bg-white/70 backdrop-blur border border-[#f1dada] shadow-md p-6 hover:shadow-lg transition">
//           <div className="text-sm text-[#9a6b6b] font-medium">Departments</div>
//           <div className="mt-2 text-3xl font-bold text-[#7a2e2e]">
//             {totalDepartments}
//           </div>
//         </div>

//         {/* Papers */}
//         <div className="rounded-2xl bg-white/70 backdrop-blur border border-[#f1dada] shadow-md p-6 hover:shadow-lg transition">
//           <div className="text-sm text-[#9a6b6b] font-medium">Total Papers</div>
//           <div className="mt-2 text-3xl font-bold text-[#b93838]">
//             {totalPapers}
//           </div>
//         </div>

//         {/* Subjects */}
//         <div className="rounded-2xl bg-white/70 backdrop-blur border border-[#f1dada] shadow-md p-6 hover:shadow-lg transition">
//           <div className="text-sm text-[#9a6b6b] font-medium">Subjects</div>
//           <div className="mt-2 text-3xl font-bold text-[#a04a2a]">
//             {totalSubjects}
//           </div>
//         </div>

//         {/* Semesters */}
//         <div className="rounded-2xl bg-white/70 backdrop-blur border border-[#f1dada] shadow-md p-6 hover:shadow-lg transition">
//           <div className="text-sm text-[#9a6b6b] font-medium">Semesters</div>
//           <div className="mt-2 text-3xl font-bold text-[#8b3a3a]">
//             1–8
//           </div>
//         </div>
//       </motion.div>

//       {/* DEPARTMENTS GRID */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: {
//             transition: {
//               staggerChildren: 0.08,
//             },
//           },
//         }}
//         className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
//       >
//         {departments.map((d) => (
//           <motion.div
//             key={d.code}
//             variants={{
//               hidden: { opacity: 0, y: 40 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             transition={{ duration: 0.4, ease: "easeOut" }}
//           >
//             <DepartmentCard dept={d} />
//           </motion.div>
//         ))}
//       </motion.div>

//     </main>
//   );
// }



// import React from "react";
// import { motion } from "framer-motion";
// import { departments } from "../data/departments";
// import DepartmentCard from "../components/DepartmentCard";

// export default function DepartmentsPage() {
//   const totalDepartments = departments.length;
//   const totalPapers = departments.reduce((s, d) => s + (d.papersCount || 0), 0);
//   const totalSubjects = departments.reduce((s, d) => {
//     const sems = Object.values(d.semesters || {});
//     return s + sems.reduce((acc, arr) => acc + arr.length, 0);
//   }, 0);

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-[#f4efe9] via-[#faf6f1] to-[#f9e7e7] px-6 py-16">

//       {/* HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -18 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-7xl mx-auto mb-14"
//       >
//         <h1 className="text-4xl font-extrabold tracking-tight text-[#4b2e2e]">
//           Browse by Department
//         </h1>
//         <p className="mt-3 text-[#7a5a5a] text-lg max-w-2xl">
//           Explore semesters, subjects and previous year question papers department-wise.
//         </p>
//       </motion.div>

//       {/* STATS */}
//       <motion.div
//         initial={{ opacity: 0, y: 28 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.1 }}
//         className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-16"
//       >
//         {[
//           { label: "Departments", value: totalDepartments, color: "#7a2e2e" },
//           { label: "Total Papers", value: totalPapers, color: "#b23a3a" },
//           { label: "Subjects", value: totalSubjects, color: "#9a4d2e" },
//           { label: "Semesters", value: "1–8", color: "#8a3a3a" },
//         ].map((stat, i) => (
//           <motion.div
//             key={i}
//             whileHover={{ y: -4 }}
//             className="
//               rounded-2xl bg-white/80 backdrop-blur
//               border border-[#ecdcdc]
//               shadow-sm hover:shadow-lg
//               p-6 transition
//             "
//           >
//             <div className="text-sm font-medium text-[#bc8080]">
//               {stat.label}
//             </div>
//             <div
//               className="mt-2 text-3xl font-bold"
//               style={{ color: stat.color }}
//             >
//               {stat.value}
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* DEPARTMENTS GRID */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.08 } },
//         }}
//         className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
//       >
//         {departments.map((d) => (
//           <motion.div
//             key={d.code}
//             variants={{
//               hidden: { opacity: 0, y: 36 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             transition={{ duration: 0.4, ease: "easeOut" }}
//           >
//             <DepartmentCard dept={d} />
//           </motion.div>
//         ))}
//       </motion.div>

//     </main>
    
//   );
// }


// import React from "react";
// import { motion } from "framer-motion";
// import { departments } from "../data/departments";
// import DepartmentCard from "../components/DepartmentCard";

// export default function DepartmentsPage() {
//   const totalDepartments = departments.length;
//   const totalPapers = departments.reduce((s, d) => s + (d.papersCount || 0), 0);
//   const totalSubjects = departments.reduce((s, d) => {
//     const sems = Object.values(d.semesters || {});
//     return s + sems.reduce((acc, arr) => acc + arr.length, 0);
//   }, 0);

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 px-6 py-20">

//       {/* HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-7xl mx-auto mb-16 text-white"
//       >
//         <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
//           Browse by Department
//         </h1>
//         <p className="mt-3 text-indigo-100 text-lg max-w-2xl leading-relaxed">
//           Explore semesters, subjects and previous year question papers
//           department-wise.
//         </p>
//       </motion.div>

//       {/* STATS SECTION */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//         className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-20"
//       >
//         {[
//           { label: "Departments", value: totalDepartments },
//           { label: "Total Papers", value: totalPapers },
//           { label: "Subjects", value: totalSubjects },
//           { label: "Semesters", value: "1–8" },
//         ].map((stat, i) => (
//           <motion.div
//             key={i}
//             variants={{
//               hidden: { opacity: 0, y: 20 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             whileHover={{ y: -4 }}
//             className="
//               rounded-2xl p-6
//               bg-white/90 backdrop-blur
//               border-2 border-indigo-100
//               shadow-sm hover:shadow-lg
//               transition
//             "
//           >
//             <div className="text-sm font-medium text-slate-500">
//               {stat.label}
//             </div>
//             <div
//               className="
//                 mt-2 text-3xl font-extrabold
//                 bg-gradient-to-r from-indigo-600 to-blue-600
//                 bg-clip-text text-transparent
//               "
//             >
//               {stat.value}
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* DEPARTMENTS GRID */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//         className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
//       >
//         {departments.map((d) => (
//           <motion.div
//             key={d.code}
//             variants={{
//               hidden: { opacity: 0, y: 32 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             transition={{ duration: 0.4, ease: "easeOut" }}
//           >
//             <DepartmentCard dept={d} />
//           </motion.div>
//         ))}
//       </motion.div>
//     </main>
//   );
// }


// import React from "react";
// import { motion } from "framer-motion";
// import { departments } from "../data/departments";
// import DepartmentCard from "../components/DepartmentCard";

// export default function DepartmentsPage() {
//   const totalDepartments = departments.length;
//   const totalPapers = departments.reduce((s, d) => s + (d.papersCount || 0), 0);
//   const totalSubjects = departments.reduce((s, d) => {
//     const sems = Object.values(d.semesters || {});
//     return s + sems.reduce((acc, arr) => acc + arr.length, 0);
//   }, 0);

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 px-6 py-20">

//       {/* HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-7xl mx-auto mb-16"
//       >
//         <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-200">
//           Browse by Department
//         </h1>
//         <p className="mt-3 text-slate-300 text-lg max-w-2xl leading-relaxed">
//           Explore semesters, subjects and previous year question papers
//           department-wise.
//         </p>
//       </motion.div>

//       {/* STATS SECTION */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//         className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-20"
//       >
//         {[
//           { label: "Departments", value: totalDepartments },
//           { label: "Total Papers", value: totalPapers },
//           { label: "Subjects", value: totalSubjects },
//           { label: "Semesters", value: "1–8" },
//         ].map((stat, i) => (
//           <motion.div
//             key={i}
//             variants={{
//               hidden: { opacity: 0, y: 20 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             whileHover={{ y: -4 }}
//             className="
//               rounded-2xl p-6
//               bg-white/90 backdrop-blur
//               border-2 border-indigo-100
//               shadow-sm hover:shadow-lg
//               transition
//             "
//           >
//             <div className="text-sm font-medium text-slate-500">
//               {stat.label}
//             </div>

//             <div className="mt-2 text-3xl font-extrabold text-slate-700">
//               {stat.value}
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* DEPARTMENTS GRID */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//         className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
//       >
//         {departments.map((d) => (
//           <motion.div
//             key={d.code}
//             variants={{
//               hidden: { opacity: 0, y: 32 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             transition={{ duration: 0.4, ease: "easeOut" }}
//           >
//             <DepartmentCard dept={d} />
//           </motion.div>
//         ))}
//       </motion.div>
//     </main>
//   );
// }


// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { api } from "../utils/api";
// import DepartmentCard from "../components/DepartmentCard";
// import { useTranslation } from "react-i18next";

// export default function DepartmentsPage() {
//   const { t } = useTranslation();
//   const [depts, setDepts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [stats, setStats] = useState({ papers: 0, subjects: 0 });

//   useEffect(() => {
//     const fetchDeptsAndStats = async () => {
//       try {
//         setLoading(true);
//         const departmentsData = await api.getDepartments();
//         setDepts(departmentsData);

//         // Fetch all papers and subjects to calculate statistics dynamically
//         const papersData = await api.getPapers();
//         const subjectsData = await api.getSubjects();
        
//         setStats({
//           papers: papersData.length,
//           subjects: subjectsData.length
//         });
//       } catch (err) {
//         setError(err.message || "Failed to load departments");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDeptsAndStats();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/30 to-blue-50 dark:bg-slate-950 transition-colors duration-300">
//         <div className="text-slate-600 dark:text-white text-xl font-bold animate-pulse">{t("departmentsPage.loading")}</div>
//       </div>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-blue-50 dark:bg-slate-950 text-slate-900 dark:text-white px-6 py-20 transition-colors duration-300">

//       {/* HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-7xl mx-auto mb-16"
//       >
//         <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
//           {t("departmentsPage.title")}
//         </h1>

//         <p className="mt-3 text-slate-650 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
//           {t("departmentsPage.subtitle")}
//         </p>
//       </motion.div>

//       {/* STATS SECTION */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//         className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-20"
//       >
//         {[
//           { label: t("stats.departments"), value: depts.length },
//           { label: t("stats.papers"), value: stats.papers },
//           { label: t("stats.subjects"), value: stats.subjects },
//           { label: t("stats.semesters"), value: "1–8" },
//         ].map((stat, i) => (
//           <motion.div
//             key={i}
//             variants={{
//               hidden: { opacity: 0, y: 20 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             whileHover={{ y: -4 }}
//             className="
//               rounded-2xl p-6
//               bg-white/80 backdrop-blur-sm dark:bg-slate-900
//               border border-white/60 dark:border-slate-800
//               shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 dark:hover:shadow-none
//               transition-all duration-300 hover:border-indigo-200/60 dark:hover:border-slate-700
//             "
//           >
//             <div className="text-sm font-semibold text-slate-500 dark:text-slate-400">
//               {stat.label}
//             </div>

//             <div className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-indigo-400">
//               {stat.value}
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* DEPARTMENTS GRID */}
//       {error ? (
//         <div className="text-center text-red-600 dark:text-red-400 py-10 bg-red-500/10 rounded-2xl border border-red-500/20 max-w-7xl mx-auto">
//           <p className="text-lg font-semibold">{t("departmentsPage.failed")}: {error}</p>
//         </div>
//       ) : (
//         <motion.div
//           initial="hidden"
//           animate="visible"
//           variants={{
//             hidden: {},
//             visible: { transition: { staggerChildren: 0.1 } },
//           }}
//           className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
//         >
//           {depts.map((d) => (
//             <motion.div
//               key={d.code}
//               variants={{
//                 hidden: { opacity: 0, y: 32 },
//                 visible: { opacity: 1, y: 0 },
//               }}
//               transition={{ duration: 0.4, ease: "easeOut" }}
//             >
//               <DepartmentCard dept={d} />
//             </motion.div>
//           ))}
//         </motion.div>
//       )}
//     </main>
//   );
// }

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { api } from "../utils/api";
import DepartmentCard from "../components/DepartmentCard";
import { useTranslation } from "react-i18next";

const formatDepartmentName = (code) =>
  String(code || "")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

const buildUploadedDepartment = (code, papers) => {
  const matchingPapers = papers.filter(
    (paper) => String(paper.department || "").toUpperCase() === code
  );
  const subjects = Array.from(
    new Set(matchingPapers.map((paper) => paper.subjectName || paper.subjectCode).filter(Boolean))
  );
  const semesters = matchingPapers.reduce((acc, paper) => {
    if (!paper.semester) return acc;
    const sem = String(paper.semester);
    acc[sem] ||= [];
    if (paper.subjectCode && !acc[sem].some((subject) => subject.code === paper.subjectCode)) {
      acc[sem].push({
        code: paper.subjectCode,
        name: paper.subjectName || paper.subjectCode,
        papers: [],
      });
    }
    return acc;
  }, {});

  return {
    code,
    name: formatDepartmentName(code),
    description: "Question papers uploaded through the admin portal.",
    papersCount: matchingPapers.length,
    popular: subjects.slice(0, 3),
    semesters,
  };
};

export default function DepartmentsPage() {
  const { t } = useTranslation();
  const [depts, setDepts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ papers: 0, subjects: 0 });

  useEffect(() => {
    const fetchDeptsAndStats = async () => {
      try {
        setLoading(true);
        const papersData = await api.getPapers();
        const departmentsData = await api.getDepartments();
        const subjectsData = await api.getSubjects();
        const existingCodes = new Set(
          departmentsData.map((dept) => String(dept.code || "").toUpperCase())
        );
        const uploadedDepartmentCodes = Array.from(
          new Set(
            papersData
              .map((paper) => String(paper.department || "").trim().toUpperCase())
              .filter(Boolean)
          )
        );
        const uploadedDepartments = uploadedDepartmentCodes
          .filter((code) => !existingCodes.has(code))
          .map((code) => buildUploadedDepartment(code, papersData));

        setDepts([...departmentsData, ...uploadedDepartments]);

        setStats({
          papers: papersData.length,
          subjects: subjectsData.length,
        });
      } catch (err) {
        setError(err.message || "Failed to load departments");
      } finally {
        setLoading(false);
      }
    };
    fetchDeptsAndStats();
  }, []);

  if (loading) {
    return (
      <div className="mk-page-shell min-h-screen flex items-center justify-center transition-colors duration-300">
        <div className="mk-soft-state px-8 py-5 text-indigo-600 dark:text-white text-xl font-bold animate-pulse">
          {t("departmentsPage.loading")}
        </div>
      </div>
    );
  }

  return (
    <main className="mk-page-shell min-h-screen px-6 py-20 transition-colors duration-300">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-7xl mx-auto mb-16"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {t("departmentsPage.title")}
        </h1>

        <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
          {t("departmentsPage.subtitle")}
        </p>
      </motion.div>

      {/* STATS SECTION */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-20"
      >
        {[
          { label: t("stats.departments"), value: depts.length },
          { label: t("stats.papers"), value: stats.papers },
          { label: t("stats.subjects"), value: stats.subjects },
          { label: t("stats.semesters"), value: "1–8" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -4 }}
            className="
              rounded-2xl p-6
              mk-card mk-card-hover
              group
            "
          >
            <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 transition-colors duration-300">
              {stat.label}
            </div>

            <div className="mt-2 text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:text-indigo-400">
              {stat.value}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* DEPARTMENTS GRID */}
      {error ? (
        <div className="text-center text-red-600 dark:text-red-400 py-10 bg-red-500/10 rounded-2xl border border-red-500/20 max-w-7xl mx-auto">
          <p className="text-lg font-semibold">
            {t("departmentsPage.failed")}: {error}
          </p>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {depts.map((d) => (
            <motion.div
              key={d.code}
              variants={{
                hidden: { opacity: 0, y: 32 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="rounded-2xl"
            >
              <DepartmentCard dept={d} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </main>
  );
}
