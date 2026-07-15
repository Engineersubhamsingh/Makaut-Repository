// // src/pages/SemesterSubjectsPage.jsx
// import React from "react";
// import { useParams, Link } from "react-router-dom";
// import { departments } from "../data/departments";
// import { HiOutlineBookOpen, HiOutlineChevronRight } from "react-icons/hi";

// export default function SemesterSubjectsPage() {
//   const { deptCode, sem } = useParams();
//   const dept = departments.find((d) => d.code === deptCode);

//   if (!dept) {
//     return (
//       <main className="max-w-4xl mx-auto px-6 py-12">
//         <div className="text-red-600">Department not found.</div>
//       </main>
//     );
//   }

//   const subjects = dept.semesters?.[sem] || [];

//   return (
//     <main className="max-w-6xl mx-auto px-6 py-10 animate-fadeIn">

//       {/* HEADER */}
//       <div className="mb-6">
//         <h1 className="text-3xl font-bold text-slate-900">
//           {dept.name} — Semester {sem}
//         </h1>
//         <p className="text-slate-600 mt-1">
//           Choose a subject to view all previous year question papers.
//         </p>
//       </div>

//       {/* SUBJECT CARDS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
//         {subjects.map((sub) => (
//           <Link
//             key={sub.code}
//             to={`/departments/${dept.code}/semester/${sem}/subject/${sub.code}`}
//             className="
//               group block bg-white/70 backdrop-blur-md border border-slate-200 
//               rounded-xl p-5 shadow-sm transition-all duration-300 
//               hover:shadow-xl hover:-translate-y-1
//             "
//           >
//             <div className="flex items-start gap-4">
              
//               {/* ICON */}
//               <div className="
//                 w-12 h-12 rounded-xl 
//                 bg-gradient-to-br from-indigo-100 to-indigo-50
//                 text-indigo-600 flex items-center justify-center
//                 shadow-inner
//               ">
//                 <HiOutlineBookOpen className="w-6 h-6" />
//               </div>

//               {/* CONTENT */}
//               <div className="flex-1">
//                 <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition">
//                   {sub.name}
//                 </h3>

//                 <div className="mt-1 inline-block text-xs px-2 py-1 rounded-md bg-slate-100 text-slate-600 border">
//                   {sub.code}
//                 </div>

//                 <div className="mt-3 text-sm text-slate-500">
//                   {sub.papers.length} previous papers available
//                 </div>
//               </div>

//               {/* ARROW */}
//               <div className="mt-1 text-slate-400 group-hover:text-indigo-600 transition">
//                 <HiOutlineChevronRight className="w-5 h-5" />
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>

//       {/* EMPTY STATE */}
//       {subjects.length === 0 && (
//         <div className="mt-20 text-center text-slate-500 text-lg">
//           No subjects found for this semester.
//         </div>
//       )}
//     </main>
//   );
// }




// import React from "react";
// import { useParams, Link } from "react-router-dom";
// import { departments } from "../data/departments";
// import {
//   HiOutlineBookOpen,
//   HiOutlineChevronRight,
// } from "react-icons/hi";
// import { motion } from "framer-motion";

// export default function SemesterSubjectsPage() {
//   const { deptCode, sem } = useParams();
//   const dept = departments.find((d) => d.code === deptCode);

//   if (!dept) {
//     return (
//       <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white px-6 py-16">
//         <div className="text-center text-red-600 font-semibold">
//           Department not found.
//         </div>
//       </main>
//     );
//   }

//   const subjects = dept.semesters?.[sem] || [];

//   return (
//     <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white px-6 py-12">

//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: 16 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.4 }}
//         className="max-w-6xl mx-auto mb-12"
//       >
//         <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
//           {dept.name}
//         </h1>
//         <p className="mt-2 text-slate-600 text-lg leading-relaxed">
//           Semester {sem} — Select a subject to explore previous year question papers.
//         </p>
//       </motion.div>

//       {/* Subject Cards */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//         className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
//       >
//         {subjects.map((sub) => (
//           <motion.div
//             key={sub.code}
//             variants={{
//               hidden: { opacity: 0, y: 24 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             transition={{ duration: 0.35, ease: "easeOut" }}
//           >
//             <Link
//               to={`/departments/${dept.code}/semester/${sem}/subject/${sub.code}`}
//               className="
//                 group relative block h-full
//                 rounded-2xl border-2 border-indigo-100
//                 bg-white p-6
//                 shadow-sm
//                 transition-all duration-300
//                 hover:border-indigo-300
//                 hover:shadow-xl hover:-translate-y-1
//                 focus:outline-none focus:ring-2 focus:ring-indigo-500
//               "
//             >
//               {/* Accent strip */}
//               <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-indigo-500 to-indigo-400" />

//               <div className="flex items-start gap-4 mt-2">

//                 {/* Icon */}
//                 <motion.div
//                   whileHover={{ scale: 1.08 }}
//                   className="
//                     w-12 h-12 rounded-xl
//                     bg-indigo-50 text-indigo-600
//                     flex items-center justify-center
//                     flex-shrink-0
//                   "
//                 >
//                   <HiOutlineBookOpen className="w-6 h-6" />
//                 </motion.div>

//                 {/* Content */}
//                 <div className="flex-1">
//                   <h3 className="
//                     text-lg font-semibold text-slate-900
//                     leading-snug tracking-tight
//                     group-hover:text-indigo-600 transition
//                   ">
//                     {sub.name}
//                   </h3>

//                   <div className="
//                     mt-1 inline-block text-xs font-medium
//                     px-2.5 py-1 rounded-md
//                     bg-slate-100 text-slate-600
//                     border border-slate-200
//                   ">
//                     {sub.code}
//                   </div>

//                   <p className="mt-4 text-sm text-slate-500 leading-relaxed">
//                     {sub.papers.length} previous year question papers available
//                   </p>
//                 </div>

//                 {/* Arrow */}
//                 <motion.div
//                   initial={{ x: 0 }}
//                   whileHover={{ x: 4 }}
//                   className="mt-1 text-slate-400 group-hover:text-indigo-600 transition"
//                 >
//                   <HiOutlineChevronRight className="w-5 h-5" />
//                 </motion.div>
//               </div>
//             </Link>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* Empty State */}
//       {subjects.length === 0 && (
//         <div className="max-w-6xl mx-auto mt-24 text-center text-slate-500 text-lg">
//           No subjects found for this semester.
//         </div>
//       )}
//     </main>
//   );
// }



import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { HiOutlineBookOpen, HiOutlineChevronRight } from "react-icons/hi";
import { motion } from "framer-motion";
import { api } from "../utils/api";
import { useTranslation } from "react-i18next";

const formatDepartmentName = (code) =>
  String(code || "")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

export default function SemesterSubjectsPage() {
  const { t } = useTranslation();
  const { deptCode, sem } = useParams();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [deptName, setDeptName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSemesterData = async () => {
      try {
        setLoading(true);
        // Find department name
        const departmentsData = await api.getDepartments();
        const foundDept = departmentsData.find((d) => d.code.toUpperCase() === deptCode.toUpperCase());
        setDeptName(foundDept ? foundDept.name : formatDepartmentName(deptCode));

        // Fetch subjects for specific semester
        const subjectsData = await api.getSubjects(deptCode, sem);
        const papersData = await api.getPapers({ department: deptCode, semester: sem });

        if (!foundDept && subjectsData.length === 0 && papersData.length === 1) {
          navigate(`/paper/${papersData[0]._id}`, { replace: true });
          return;
        }

        // For each subject, fetch papers count
        const updatedSubjects = await Promise.all(
          subjectsData.map(async (sub) => {
            const papers = await api.getPapers({ subjectCode: sub.code });
            return {
              ...sub,
              papersCount: papers.length
            };
          })
        );

        const existingSubjectCodes = new Set(
          updatedSubjects.map((sub) => String(sub.code || "").toUpperCase())
        );
        const uploadedSubjects = Array.from(
          papersData.reduce((map, paper) => {
            const code = String(paper.subjectCode || "").toUpperCase();
            if (!code || existingSubjectCodes.has(code)) return map;
            const current = map.get(code) || {
              code,
              name: paper.subjectName || code,
              semester: Number(sem),
              papersCount: 0,
            };
            current.papersCount += 1;
            map.set(code, current);
            return map;
          }, new Map()).values()
        );

        setSubjects([...updatedSubjects, ...uploadedSubjects]);
      } catch (err) {
        setError(err.message || "Failed to load subjects");
      } finally {
        setLoading(false);
      }
    };

    fetchSemesterData();
  }, [deptCode, sem, navigate]);

  if (loading) {
    return (
      <div className="mk-page-shell min-h-screen flex items-center justify-center transition-colors duration-300">
        <div className="mk-soft-state px-8 py-5 text-indigo-600 dark:text-white text-xl font-bold animate-pulse">{t("common.loading")}</div>
      </div>
    );
  }

  return (
    <main className="mk-page-shell min-h-screen px-6 py-16 transition-colors duration-300">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-6xl mx-auto mb-14"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {t("subjectsPage.title", { sem })} (Sem {sem})
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
          {t("subjectsPage.subtitle", { dept: deptName })}
        </p>
      </motion.div>

      {/* Subject Cards */}
      {error ? (
        <div className="max-w-6xl mx-auto text-center text-red-600 dark:text-red-400 py-10 bg-red-500/10 rounded-2xl border border-red-500/20">
          <p>{error}</p>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {subjects.map((sub) => (
            <motion.div
              key={sub.code}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Link
                to={`/departments/${deptCode}/semester/${sem}/subject/${sub.code}`}
                className="
                  group relative block h-full
                  rounded-2xl p-6
                  mk-card mk-card-hover
                  transition-all duration-300
                  hover:-translate-y-1
                  focus:outline-none focus:ring-2 focus:ring-indigo-500
                "
              >
                {/* Accent strip */}
                <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700" />

                <div className="flex items-start gap-4 mt-2">

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="
                      w-12 h-12 rounded-xl
                      bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400
                      flex items-center justify-center
                      flex-shrink-0
                    "
                  >
                    <HiOutlineBookOpen className="w-6 h-6" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3
                      className="
                        text-lg font-bold text-slate-900 dark:text-slate-200
                        leading-snug tracking-tight
                        group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition
                      "
                    >
                      {sub.name}
                    </h3>

                    <div
                      className="
                        mt-1 inline-block text-xs font-semibold
                        px-2.5 py-1 rounded-lg
                        bg-indigo-50/80 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400
                        border border-indigo-100/60 dark:border-indigo-800/40
                      "
                    >
                      {sub.code}
                    </div>

                    <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {sub.papersCount ?? 0} {t("subjectsPage.papersCount")}
                    </p>
                  </div>

                  {/* Arrow */}
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 6 }}
                    className="mt-1 text-slate-400 group-hover:text-indigo-600 transition"
                  >
                    <HiOutlineChevronRight className="w-5 h-5" />
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Empty State */}
      {!error && subjects.length === 0 && (
        <div className="max-w-6xl mx-auto mt-24 text-center text-slate-500 dark:text-slate-400 text-lg">
          {t("subjectsPage.noSubjects")}
        </div>
      )}
    </main>
  );
}
