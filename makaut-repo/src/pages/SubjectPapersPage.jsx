// import React from "react";
// import { useParams, Link } from "react-router-dom";
// import { departments } from "../data/departments";

// export default function SubjectPapersPage() {
//   const { deptCode, sem, subjectCode } = useParams();

//   const dept = departments.find((d) => d.code === deptCode);
//   if (!dept) return <div className="p-6">Department not found.</div>;  

//   const subjects = dept.semesters?.[sem] || [];
//   const subject = subjects.find((s) => s.code === subjectCode);
//   if (!subject) return <div className="p-6">Subject not found.</div>;

//   return (
//     <main className="max-w-4xl mx-auto px-6 py-10">
//       <h2 className="text-2xl font-semibold">{subject.name}</h2>
//       <p className="text-slate-600 text-sm mb-6">{subject.code}</p>

//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         {subject.papers
//           .sort((a, b) => b.year - a.year)
//           .map((paper) => (
//             <div key={paper.id} className="border rounded-lg p-4">
//               <div className="font-semibold">{paper.year}</div>
//               <div className="text-xs text-slate-500">Previous Year Paper  wo subjectpaperpage hai ye </div> 
//               <Link
//                 to={`/paper/${paper.id}`}
//                 className="mt-2 inline-block bg-indigo-600 text-white px-3 py-1 rounded text-sm"
//               >
//                 View Paper
//               </Link>
//             </div>
//           ))}
//       </div>
//     </main>
//   );
// }

// import React from "react";
// import { useParams, Link } from "react-router-dom";
// import { departments } from "../data/departments";
// import { motion } from "framer-motion";
// import { HiOutlineDocumentText, HiOutlineChevronRight } from "react-icons/hi";

// export default function SubjectPapersPage() {
//   const { deptCode, sem, subjectCode } = useParams();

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
//   const subject = subjects.find((s) => s.code === subjectCode);
//   if (!subject) {
//     return (
//       <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white px-6 py-16">
//         <div className="text-center text-red-600 font-semibold">
//           Subject not found.
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white px-6 py-12">

//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: 18 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-5xl mx-auto mb-12"
//       >
//         <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
//           {subject.name}
//         </h1>
//         <p className="mt-2 text-slate-600 text-lg">
//           Semester {sem} · {subject.code}
//         </p>
//       </motion.div>

//       {/* Papers Grid */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.08 } },
//         }}
//         className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
//       >
//         {subject.papers
//           .sort((a, b) => b.year - a.year)
//           .map((paper) => (
//             <motion.div
//               key={paper.id}
//               variants={{
//                 hidden: { opacity: 0, y: 24 },
//                 visible: { opacity: 1, y: 0 },
//               }}
//               transition={{ duration: 0.35, ease: "easeOut" }}
//             >
//               <div
//                 className="
//                   group relative h-full
//                   rounded-2xl border-2 border-indigo-100
//                   bg-white p-6
//                   shadow-sm transition-all duration-300
//                   hover:border-indigo-300
//                   hover:shadow-xl hover:-translate-y-1
//                 "
//               >
//                 {/* Accent bar */}
//                 <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-indigo-500 to-indigo-400" />

//                 {/* Icon */}
//                 <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
//                   <HiOutlineDocumentText className="w-6 h-6" />
//                 </div>

//                 {/* Content */}
//                 <div className="text-sm text-slate-500">Year</div>
//                 <div className="text-3xl font-bold text-slate-900 mt-1">
//                   {paper.year}
//                 </div>

//                 <p className="mt-3 text-sm text-slate-500 leading-relaxed">
//                   Previous year question paper
//                 </p>

//                 {/* CTA */}
//                 <Link
//                   to={`/paper/${paper.id}`}
//                   className="
//                     mt-6 inline-flex items-center gap-2
//                     rounded-lg bg-indigo-600 px-4 py-2
//                     text-sm font-semibold text-white
//                     shadow-md
//                     hover:bg-indigo-700 transition
//                   "
//                 >
//                   View Paper
//                   <HiOutlineChevronRight className="w-4 h-4" />
//                 </Link>
//               </div>
//             </motion.div>
//           ))}
//       </motion.div>

//       {/* Empty State */}
//       {subject.papers.length === 0 && (
//         <div className="max-w-5xl mx-auto mt-24 text-center text-slate-500 text-lg">
//           No papers available for this subject.
//         </div>
//       )}
//     </main>
//   );
// }




import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineDocumentText, HiOutlineChevronRight } from "react-icons/hi";
import { api } from "../utils/api";
import { useTranslation } from "react-i18next";

export default function SubjectPapersPage() {
  const { t } = useTranslation();
  const { deptCode, sem, subjectCode } = useParams();
  const [subject, setSubject] = useState(null);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSubjectPapers = async () => {
      try {
        setLoading(true);
        // Find subject name
        const subjectsData = await api.getSubjects(deptCode, sem);
        // Fetch papers
        const papersData = await api.getPapers({
          department: deptCode.toUpperCase(),
          semester: Number(sem),
          subjectCode: subjectCode.toUpperCase()
        });

        const foundSubject = subjectsData.find((s) => s.code.toUpperCase() === subjectCode.toUpperCase());
        const subjectFromPaper = papersData[0]
          ? {
              code: papersData[0].subjectCode,
              name: papersData[0].subjectName || papersData[0].subjectCode,
            }
          : null;
        if (!foundSubject && !subjectFromPaper) {
          throw new Error("Subject not found");
        }
        setSubject(foundSubject || subjectFromPaper);
        
        // Sort descending by year
        const sorted = papersData.sort((a, b) => b.year - a.year);
        setPapers(sorted);
      } catch (err) {
        setError(err.message || "Failed to load papers");
      } finally {
        setLoading(false);
      }
    };

    fetchSubjectPapers();
  }, [deptCode, sem, subjectCode]);

  if (loading) {
    return (
      <div className="mk-page-shell min-h-screen flex items-center justify-center transition-colors duration-300">
        <div className="mk-soft-state px-8 py-5 text-indigo-600 dark:text-white text-xl font-bold animate-pulse">{t("common.loading")}</div>
      </div>
    );
  }

  if (error || !subject) {
    return (
      <main className="mk-page-shell min-h-screen px-6 py-16 flex items-center justify-center transition-colors duration-300">
        <div className="text-center text-red-600 dark:text-red-400 font-semibold p-8 bg-red-500/10 border border-red-500/20 rounded-2xl max-w-md w-full">
          {t("common.error")}: {error || "Subject not found."}
        </div>
      </main>
    );
  }

  return (
    <main className="mk-page-shell min-h-screen px-6 py-16 transition-colors duration-300">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-5xl mx-auto mb-14"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {subject.name}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">
          {t("departmentDetail.semesterTitle")} {sem} · {subject.code}
        </p>
      </motion.div>

      {/* Papers Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {papers.map((paper) => (
          <motion.div
            key={paper._id}
            variants={{
              hidden: { opacity: 0, y: 32 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div
              className="
                group relative h-full
                rounded-2xl p-6
                mk-card mk-card-hover
                transition-all duration-300
                hover:-translate-y-1
              "
            >
              {/* Accent strip */}
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700" />

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                <HiOutlineDocumentText className="w-6 h-6" />
              </div>

              {/* Year */}
              <div className="text-sm text-slate-500 dark:text-slate-400">{t("common.year")}</div>
              <div
                className="
                  text-3xl font-extrabold mt-1
                  bg-gradient-to-r from-indigo-600 to-violet-600
                  bg-clip-text text-transparent
                "
              >
                {paper.year}
              </div>

              <div className="mt-2 text-xs font-semibold text-indigo-700 bg-indigo-50 dark:text-indigo-300 dark:bg-indigo-950/40 inline-block px-2.5 py-1 rounded border border-indigo-200 dark:border-indigo-900">
                {paper.examType}
              </div>

              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed truncate font-medium">
                {paper.title}
              </p>

              {/* CTA */}
              <Link
                to={`/paper/${paper._id}`}
                className="
                  mt-6 inline-flex items-center gap-2
                  bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700
                  text-white px-4 py-2.5 rounded-xl
                  text-sm font-semibold
                  shadow-md shadow-indigo-500/20 hover:shadow-lg
                  transition-all duration-300 cursor-pointer
                "
              >
                {t("common.openPdf")}
                <HiOutlineChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {papers.length === 0 && (
        <div className="max-w-5xl mx-auto mt-24 text-center text-slate-500 dark:text-slate-400 text-lg font-medium">
          {t("papersPage.noPapers")}
        </div>
      )}
    </main>
  );
}
