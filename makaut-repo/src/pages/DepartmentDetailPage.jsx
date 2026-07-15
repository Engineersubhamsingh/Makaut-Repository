// // src/pages/DepartmentDetailPage.jsx
// import React from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { departments } from "../data/departments";
// import { HiOutlineChevronRight } from "react-icons/hi";
// import { HiOutlineCalendar } from "react-icons/hi";

// export default function DepartmentDetailPage() {
//   const { deptCode } = useParams();
//   const navigate = useNavigate();
//   const dept = departments.find((d) => d.code === deptCode);

//   if (!dept) {
//     return (
//       <main className="max-w-4xl mx-auto px-6 py-12">
//         <div className="text-center text-red-600">Department not found.</div>
//       </main>
//     );
//   }

//   // Build sorted semester list 1..8 (show only those that exist in data)
//   const semKeys = Array.from(
//     new Set(Object.keys(dept.semesters || {}).map((k) => Number(k)))
//   )
//     .filter(Boolean)
//     .sort((a, b) => a - b);

//   // fallback: show 1..8 but mark unavailable
//   const allSemesters = Array.from({ length: 8 }, (_, i) => i + 1).map((n) => ({
//     num: n,
//     available: semKeys.includes(n),
//     subjectsCount: (dept.semesters?.[String(n)] || []).length,
//   }));

//   return (
//     <main className="max-w-6xl mx-auto px-6 py-10">
//       {/* Breadcrumbs */}
//       <div className="text-sm text-slate-500 mb-4">
//         <Link to="/departments" className="hover:underline">
//           Departments
//         </Link>
//         <span className="mx-2 text-slate-300">
//           <HiOutlineChevronRight />
//         </span>
//         <span className="text-slate-700">{dept.name}</span>
//       </div>

//       {/* Header */}
//       <div className="flex items-start justify-between gap-4 mb-8">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
//             {dept.name}
//           </h1>
//           <p className="mt-2 text-sm text-slate-600 max-w-2xl">
//             Select a semester to view available subjects and previous year papers. 
//           </p>
//         </div> */ departmentdetailpage  hai ye */

//         {/* right summary card */}
//         <div className="hidden md:flex flex-col items-end gap-2">
//           <div className="text-sm text-slate-500">Total Papers</div>
//           <div className="text-xl font-semibold text-slate-900">
//             {dept.papersCount ?? 0}
//           </div>
//           <button
//             onClick={() => navigate("/browse")}
//             className="mt-3 inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md text-sm shadow hover:bg-indigo-700"
//           >
//             Browse Papers
//             <HiOutlineChevronRight className="w-4 h-4" />
//           </button>
//         </div>
//       </div>

//       {/* Semester grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {allSemesters.map((s) => {
//           const unavailable = !s.available;
//           return (
//             <div
//               key={s.num}
//               className={`relative bg-white border rounded-2xl p-5 shadow-sm transform transition hover:-translate-y-1 ${
//                 unavailable ? "opacity-60" : "hover:shadow-md"
//               }`}
//             >
//               <div className="flex items-start gap-4">
//                 <div className="flex-none w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
//                   <HiOutlineCalendar className="w-6 h-6" />
//                 </div>

//                 <div className="flex-1">
//                   <div className="text-sm text-slate-500">Semester</div>
//                   <div className="mt-1 text-xl font-semibold text-slate-900">
//                     {s.num} <span className="text-sm text-slate-500 font-medium ml-2">th</span>
//                   </div>

//                   <div className="mt-3 flex items-center justify-between">
//                     <div>
//                       <div className="text-2xl font-bold text-slate-900">
//                         {s.subjectsCount}
//                       </div>
//                       <div className="text-xs text-slate-500">Subjects</div>
//                     </div>

//                     {/* action / button */}
//                     {unavailable ? (
//                       <div className="text-sm text-amber-600 font-medium">Not available</div>
//                     ) : (
//                       <Link
//                         to={`/departments/${dept.code}/semester/${s.num}`}
//                         className="inline-flex items-center gap-2 bg-indigo-600 text-white px-3 py-2 rounded-md text-sm"
//                         aria-label={`View subjects for semester ${s.num}`}
//                       >
//                         View Subjects
//                       </Link>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* subtle badge at top-right */}
//               <div className="absolute top-3 right-3 text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
//                 {s.available ? "Open" : "—"}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* helpful footer note */}
//       <div className="mt-8 text-sm text-slate-500">
//         Tip: If a semester shows <span className="font-semibold">Not available</span>, that semester
//         currently has no subjects in the repository.
//       </div>
//     </main>
//   );
// }



// import React from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { departments } from "../data/departments";
// import { HiOutlineChevronRight, HiOutlineCalendar } from "react-icons/hi";
// import { motion } from "framer-motion";

// export default function DepartmentDetailPage() {
//   const { deptCode } = useParams();
//   const navigate = useNavigate();
//   const dept = departments.find((d) => d.code === deptCode);

//   if (!dept) {
//     return (
//       <main className="max-w-4xl mx-auto px-6 py-16">
//         <div className="text-center text-red-600 font-semibold">
//           Department not found.
//         </div>
//       </main>
//     );
//   }

//   const semKeys = Array.from(
//     new Set(Object.keys(dept.semesters || {}).map((k) => Number(k)))
//   )
//     .filter(Boolean)
//     .sort((a, b) => a - b);

//   const allSemesters = Array.from({ length: 8 }, (_, i) => i + 1).map((n) => ({
//     num: n,
//     available: semKeys.includes(n),
//     subjectsCount: (dept.semesters?.[String(n)] || []).length,
//   }));

//   return (
//     <main className="min-h-screen bg-[#faf7f4] px-6 py-12">

//       {/* Breadcrumb */}
//       <div className="max-w-6xl mx-auto text-sm text-slate-500 mb-5 flex items-center gap-2">
//         <Link to="/departments" className="hover:text-indigo-600 transition">
//           Departments
//         </Link>
//         <HiOutlineChevronRight className="text-slate-400" />
//         <span className="text-slate-700 font-medium">{dept.name}</span>
//       </div>

//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12"
//       >
//         <div>
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
//             {dept.name}
//           </h1>
//           <p className="mt-3 text-slate-600 max-w-2xl">
//             Select a semester to view available subjects and previous year question papers.
//           </p>
//         </div>

//         {/* Summary */}
//         <div className="bg-white rounded-2xl border shadow-sm px-6 py-4 text-center min-w-[180px]">
//           <div className="text-sm text-slate-500">Total Papers</div>
//           <div className="text-2xl font-bold text-indigo-600 mt-1">
//             {dept.papersCount ?? 0}
//           </div>
//           <button
//             onClick={() => navigate("/browse")}
//             className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
//           >
//             Browse Papers
//             <HiOutlineChevronRight className="w-4 h-4" />
//           </button>
//         </div>
//       </motion.div>

//       {/* Semester Grid */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.08 } },
//         }}
//         className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
//       >
//         {allSemesters.map((s) => {
//           const unavailable = !s.available;

//           return (
//             <motion.div
//               key={s.num}
//               variants={{
//                 hidden: { opacity: 0, y: 30 },
//                 visible: { opacity: 1, y: 0 },
//               }}
//               transition={{ duration: 0.35 }}
//               className={`
//                 relative rounded-2xl border bg-white p-6
//                 shadow-sm transition
//                 ${unavailable ? "opacity-60" : "hover:shadow-lg hover:-translate-y-1"}
//               `}
//             >
//               {/* Badge */}
//               <div className="absolute top-4 right-4 text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
//                 {unavailable ? "—" : "Open"}
//               </div>

//               {/* Icon */}
//               <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
//                 <HiOutlineCalendar className="w-6 h-6" />
//               </div>

//               <div className="text-sm text-slate-500">Semester</div>
//               <div className="text-2xl font-bold text-slate-900 mt-1">
//                 {s.num}
//                 <span className="ml-2 text-sm text-slate-500 font-medium">th</span>
//               </div>

//               <div className="mt-5 flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold text-slate-900">
//                     {s.subjectsCount}
//                   </div>
//                   <div className="text-xs text-slate-500">Subjects</div>
//                 </div>

//                 {unavailable ? (
//                   <span className="text-sm font-medium text-amber-600">
//                     Not available
//                   </span>
//                 ) : (
//                   <Link
//                     to={`/departments/${dept.code}/semester/${s.num}`}
//                     className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
//                   >
//                     View Subjects
//                   </Link>
//                 )}
//               </div>
//             </motion.div>
//           );
//         })}
//       </motion.div>

//       {/* Footer Tip */}
//       <div className="max-w-6xl mx-auto mt-10 text-sm text-slate-500">
//         Tip: If a semester shows <span className="font-semibold">Not available</span>, that semester
//         currently has no subjects in the repository. 
//         department detail page hai ye 
//       </div>
//     </main>
//   );
// }



// import React from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { departments } from "../data/departments";
// import { HiOutlineChevronRight, HiOutlineCalendar } from "react-icons/hi";
// import { motion } from "framer-motion";

// export default function DepartmentDetailPage() {
//   const { deptCode } = useParams();
//   const navigate = useNavigate();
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

//   const semKeys = Array.from(
//     new Set(Object.keys(dept.semesters || {}).map((k) => Number(k)))
//   )
//     .filter(Boolean)
//     .sort((a, b) => a - b);

//   const allSemesters = Array.from({ length: 8 }, (_, i) => i + 1).map((n) => ({
//     num: n,
//     available: semKeys.includes(n),
//     subjectsCount: (dept.semesters?.[String(n)] || []).length,
//   }));

//   return (
//     <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white px-6 py-12">

//       {/* Breadcrumb */}
//       <div className="max-w-6xl mx-auto text-sm text-slate-500 mb-5 flex items-center gap-2">
//         <Link to="/departments" className="hover:text-indigo-600 transition">
//           Departments
//         </Link>
//         <HiOutlineChevronRight className="text-slate-400" />
//         <span className="text-slate-700 font-medium">{dept.name}</span>
//       </div>

//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12"
//       >
//         <div>
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
//             {dept.name}
//           </h1>
//           <p className="mt-3 text-slate-600 max-w-2xl">
//             Select a semester to view available subjects and previous year question papers.
//           </p>
//         </div>

//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-6 py-4 text-center min-w-[180px]">
//           <div className="text-sm text-slate-500">Total Papers</div>
//           <div className="text-2xl font-bold text-indigo-600 mt-1">
//             {dept.papersCount ?? 0}
//           </div>
//           <button
//             onClick={() => navigate("/browse")}
//             className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
//           >
//             Browse Papers
//             <HiOutlineChevronRight className="w-4 h-4" />
//           </button>
//         </div>
//       </motion.div>

//       {/* Semester Grid */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.08 } },
//         }}
//         className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
//       >
//         {allSemesters.map((s) => {
//           const unavailable = !s.available;

//           return (
//             <motion.div
//               key={s.num}
//               variants={{
//                 hidden: { opacity: 0, y: 30 },
//                 visible: { opacity: 1, y: 0 },
//               }}
//               transition={{ duration: 0.35 }}
//               className={`relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition ${
//                 unavailable ? "opacity-60" : "hover:shadow-lg hover:-translate-y-1"
//               }`}
//             >
//               <div className="absolute top-4 right-4 text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
//                 {unavailable ? "—" : "Open"}
//               </div>

//               <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
//                 <HiOutlineCalendar className="w-6 h-6" />
//               </div>

//               <div className="text-sm text-slate-500">Semester</div>
//               <div className="text-2xl font-bold text-slate-900 mt-1">
//                 {s.num}
//                 <span className="ml-2 text-sm text-slate-500 font-medium">th</span>
//               </div>

//               <div className="mt-5 flex items-center justify-between">
//                 <div>
//                   <div className="text-2xl font-bold text-slate-900">
//                     {s.subjectsCount}
//                   </div>
//                   <div className="text-xs text-slate-500">Subjects</div>
//                 </div>

//                 {unavailable ? (
//                   <span className="text-sm font-medium text-amber-600">
//                     Not available
//                   </span>
//                 ) : (
//                   <Link
//                     to={`/departments/${dept.code}/semester/${s.num}`}
//                     className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
//                   >
//                     View Subjects
//                   </Link>
//                 )}
//               </div>
//             </motion.div>
//           );
//         })}
//       </motion.div>

//       <div className="max-w-6xl mx-auto mt-10 text-sm text-slate-500">
//         Tip: If a semester shows <span className="font-semibold">Not available</span>, that semester
//         currently has no subjects in the repository.
//       </div>
//     </main>
//   );
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { HiOutlineChevronRight, HiOutlineCalendar } from "react-icons/hi";
import { motion } from "framer-motion";
import { api } from "../utils/api";
import { useTranslation } from "react-i18next";

const formatDepartmentName = (code) =>
  String(code || "")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

export default function DepartmentDetailPage() {
  const { t } = useTranslation();
  const { deptCode } = useParams();
  const navigate = useNavigate();
  const [dept, setDept] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allSemesters, setAllSemesters] = useState([]);
  const [totalPapers, setTotalPapers] = useState(0);

  useEffect(() => {
    const fetchDeptDetails = async () => {
      try {
        setLoading(true);
        // Find matching department details
        const departmentsData = await api.getDepartments();
        const found = departmentsData.find((d) => d.code.toUpperCase() === deptCode.toUpperCase());
        const requestedCode = found?.code || deptCode.toUpperCase();

        // Fetch subjects and papers for this department
        const subjectsData = found ? await api.getSubjects(found.code) : [];
        const papersData = await api.getPapers({ department: requestedCode });
        if (!found && papersData.length === 0) {
          throw new Error("Department not found");
        }

        const deptFromUploads = {
          code: requestedCode,
          name: formatDepartmentName(requestedCode),
          description: "Question papers uploaded through the admin portal.",
        };
        setDept(found || deptFromUploads);
        setTotalPapers(papersData.length);

        // Map semesters 1-8
        const semesterMap = Array.from({ length: 8 }, (_, i) => i + 1).map((sem) => {
          const matchingSubjects = subjectsData.filter((sub) => sub.semester === sem);
          const matchingPaperSubjects = new Set(
            papersData
              .filter((paper) => Number(paper.semester) === sem)
              .map((paper) => paper.subjectCode)
              .filter(Boolean)
          );
          return {
            num: sem,
            available: matchingSubjects.length > 0 || matchingPaperSubjects.size > 0,
            subjectsCount: Math.max(matchingSubjects.length, matchingPaperSubjects.size),
          };
        });
        setAllSemesters(semesterMap);
      } catch (err) {
        setError(err.message || "Failed to load department detail");
      } finally {
        setLoading(false);
      }
    };

    fetchDeptDetails();
  }, [deptCode]);

  if (loading) {
    return (
      <div className="mk-page-shell min-h-screen flex items-center justify-center transition-colors duration-300">
        <div className="mk-soft-state px-8 py-5 text-indigo-600 dark:text-white text-xl font-bold animate-pulse">{t("departmentsPage.loading")}</div>
      </div>
    );
  }

  if (error || !dept) {
    return (
      <main className="mk-page-shell min-h-screen px-6 py-16 transition-colors duration-300 flex items-center justify-center">
        <div className="text-center text-red-600 dark:text-red-400 font-semibold p-8 bg-red-500/10 border border-red-500/20 rounded-2xl max-w-md w-full">
          {t("departmentsPage.failed")}: {error}
        </div>
      </main>
    );
  }

  return (
    <main className="mk-page-shell min-h-screen px-6 py-16 transition-colors duration-300">

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto text-sm text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2">
        <Link to="/departments" className="hover:text-indigo-600 transition">
          {t("navbar.departments")}
        </Link>
        <HiOutlineChevronRight className="opacity-70" />
        <span className="text-slate-800 dark:text-slate-200 font-semibold">{dept.name}</span>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-14"
      >
        <div className="text-slate-900 dark:text-white">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {dept.name}
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            {t("departmentDetail.subtitle")}
          </p>
        </div>

        {/* Summary Card */}
        <div
          className="
            mk-card mk-card-hover
            rounded-2xl
            transition-all duration-300
            px-6 py-5
            text-center min-w-[200px]
          "
        >
          <div className="text-sm font-semibold text-slate-500 dark:text-slate-400">{t("departmentDetail.totalPapers")}</div>
          <div
            className="
              text-3xl font-extrabold mt-1
              bg-gradient-to-r from-indigo-600 to-violet-600
              bg-clip-text text-transparent
            "
          >
            {totalPapers}
          </div>

          <button
            onClick={() => navigate("/browse")}
            className="
              mt-5 w-full inline-flex items-center justify-center gap-2
              bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700
              text-white px-4 py-2.5 rounded-xl
              text-sm font-semibold
              shadow-md shadow-indigo-500/20 hover:shadow-lg
              transition-all duration-300 cursor-pointer
            "
          >
            {t("departmentDetail.browsePapers")}
            <HiOutlineChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Semester Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {allSemesters.map((s) => {
          const unavailable = !s.available;

          return (
            <motion.div
              key={s.num}
              variants={{
                hidden: { opacity: 0, y: 32 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
              className={`
                relative rounded-2xl p-6
                mk-card mk-card-hover
                transition-all duration-300
                ${unavailable ? "opacity-60" : ""}
              `}
            >
              {/* Badge */}
              <div className="absolute top-4 right-4 text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                {unavailable ? "—" : "Open"}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                <HiOutlineCalendar className="w-6 h-6" />
              </div>

              <div className="text-sm text-slate-500 dark:text-slate-400">{t("departmentDetail.semesterTitle")}</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-200 mt-1">
                {s.num}
                <span className="ml-2 text-sm text-slate-500 font-medium">
                  th
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-slate-200">
                    {s.subjectsCount}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t("departmentDetail.subjectsCount")}</div>
                </div>

                {unavailable ? (
                  <span className="text-sm font-semibold text-amber-600 dark:text-amber-500">
                    {t("departmentDetail.notAvailable")}
                  </span>
                ) : (
                  <Link
                    to={`/departments/${dept.code}/semester/${s.num}`}
                    className="
                      inline-flex items-center gap-2
                      bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700
                      text-white px-4 py-2 rounded-lg
                      text-sm font-semibold
                      shadow-md shadow-indigo-500/20 hover:shadow-lg
                      transition-all duration-300
                    "
                  >
                    {t("departmentDetail.viewSubjects")}
                  </Link>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Footer Tip */}
      <div className="max-w-6xl mx-auto mt-12 text-sm text-slate-500 dark:text-slate-400">
        {t("departmentDetail.tip")}
      </div>
    </main>
  );
}
