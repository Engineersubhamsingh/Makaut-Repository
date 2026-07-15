// import React, { useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import { departments } from "../data/departments";
// import { Document, Page, pdfjs } from "react-pdf";
// import {
//   HiArrowLeft,
//   HiArrowRight,
//   HiPlus,
//   HiMinus,
//   HiArrowsExpand,
//   HiMoon,
//   HiSun,
//   HiBookmark,
// } from "react-icons/hi";

// // Required for worker to load PDFs
// pdfjs.GlobalWorkerOptions.workerSrc = 
//   `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

// export default function PaperView() {
//   const { id } = useParams();

//   // scan all departments → find paper
//   let foundPaper = null;
//   departments.forEach((dept) => {
//     Object.values(dept.semesters).forEach((subjects) => {
//       subjects.forEach((subject) => {
//         subject.papers.forEach((p) => {
//           if (String(p.id) === id) foundPaper = p;
//         });
//       });
//     });
//   });

//   if (!foundPaper)
//     return <div className="p-6 text-red-500">Paper not found.</div>;

//   //-- STATES --
//   const [numPages, setNumPages] = useState(null);
//   const [pageNumber, setPage] = useState(1);
//   const [scale, setScale] = useState(1.2);
//   const [darkMode, setDarkMode] = useState(false);
//   const [fullscreen, setFullscreen] = useState(false);

//   function onDocumentLoadSuccess({ numPages }) {
//     setNumPages(numPages);
//   }

//   return (
//     <main
//       className={`px-6 py-6 transition 
//         ${darkMode ? "bg-[#0f172a] text-white" : "bg-white text-black"} 
//         ${fullscreen ? "fixed inset-0 z-50 overflow-auto" : ""}
//       `}
//     >
//       {/* TOP BAR */}
//       <div className="flex items-center justify-between mb-4">
        
//         <h2 className="text-xl font-semibold">
//           {foundPaper.name} ({foundPaper.year})
//         </h2>

//         <div className="flex gap-3">

//           {/* DARK MODE */}
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="px-3 py-2 rounded bg-slate-200 dark:bg-slate-700"
//           >
//             {darkMode ? <HiSun /> : <HiMoon />}
//           </button>

//           {/* SAVE TO LIBRARY */}
//           <button
//             className="px-3 py-2 rounded bg-indigo-600 text-white flex items-center gap-1"
//             onClick={() => alert("Saved to your library! (Backend needed)")}
//           >
//             <HiBookmark /> Save
//           </button>

//           {/* FULLSCREEN */}
//           <button
//             onClick={() => setFullscreen(!fullscreen)}
//             className="px-3 py-2 rounded bg-slate-200 dark:bg-slate-700"
//           >
//             <HiArrowsExpand />
//           </button>
//         </div>
//       </div>

//       {/* CONTROLS */}
//       <div className="flex items-center justify-center gap-4 mb-4">
        
//         {/* Previous Page */}
//         <button
//           disabled={pageNumber === 1}
//           onClick={() => setPage(pageNumber - 1)}
//           className="p-2 bg-slate-200 rounded disabled:opacity-40"
//         >
//           <HiArrowLeft />
//         </button>

//         <span>
//           Page <b>{pageNumber}</b> / {numPages}
//         </span>

//         {/* Next Page */}
//         <button
//           disabled={pageNumber === numPages}
//           onClick={() => setPage(pageNumber + 1)}
//           className="p-2 bg-slate-200 rounded disabled:opacity-40"
//         >
//           <HiArrowRight />
//         </button>

//         {/* Zoom Out */}
//         <button
//           onClick={() => setScale(Math.max(0.8, scale - 0.2))}
//           className="p-2 bg-slate-200 rounded"
//         >
//           <HiMinus />
//         </button>

//         {/* Zoom In */}
//         <button
//           onClick={() => setScale(scale + 0.2)}
//           className="p-2 bg-slate-200 rounded"
//         >
//           <HiPlus />
//         </button>
//       </div>

//       {/* PDF VIEWER */}
//       <div className="flex justify-center">
//         <Document
//           file={foundPaper.url}
//           onLoadSuccess={onDocumentLoadSuccess}
//         >
//           <Page pageNumber={pageNumber} scale={scale} />
//         </Document>
//       </div>

//       {!fullscreen && (
//         <div className="mt-4 text-center">
//           <Link
//             to={foundPaper.url}
//             target="_blank"
//             className="inline-block px-4 py-2 bg-indigo-600 text-white rounded"
//           >
//             Download PDF
//           </Link>
//         </div>
//       )}
//     </main>
//   );
// }




// src/pages/PaperView.jsx
// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Document, Page } from "react-pdf";
// import { departments } from "../data/departments";
// import {
//   HiArrowLeft,
//   HiArrowRight,
//   HiPlus,
//   HiMinus,
//   HiArrowsExpand,
//   HiMoon,
//   HiSun,
//   HiBookmark,
// } from "react-icons/hi";
// import { isAuthenticated } from "../utils/auth";

// export default function PaperView() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   // Protect Route: If not logged in → redirect to login
//   if (!isAuthenticated()) {
//     navigate(`/login?redirect=/paper/${id}`);
//     return null;
//   }

//   // FIND PAPER (with subject + department info)
//   let foundPaper = null;

//   departments.forEach((dept) => {
//     Object.values(dept.semesters).forEach((subjects) => {
//       subjects.forEach((sub) => {
//         sub.papers.forEach((p) => {
//           if (String(p.id) === id) {
//             foundPaper = {
//               ...p,
//               subject: sub,
//               dept,
//             };
//           }
//         });
//       });
//     });
//   });

//   if (!foundPaper) {
//     return (
//       <div className="p-6 text-center text-red-600 text-xl font-semibold">
//         ❌ Paper not found.
//       </div>
//     );
//   }

//   //-- STATES --
//   const [numPages, setNumPages] = useState(null);
//   const [pageNumber, setPage] = useState(1);
//   const [scale, setScale] = useState(1.2);
//   const [darkMode, setDarkMode] = useState(false);
//   const [fullscreen, setFullscreen] = useState(false);

//   const pdfPath = foundPaper.file; // correct PDF location

//   function onDocumentLoadSuccess({ numPages }) {
//     setNumPages(numPages);
//   }

//   // UI START
//   return (
//     <main
//       className={`px-6 py-6 transition 
//       ${darkMode ? "bg-[#0f172a] text-white" : "bg-white text-black"} 
//       ${fullscreen ? "fixed inset-0 z-50 overflow-auto" : ""}
//     `}
//     >
//       {/* HEADER BAR */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h2 className="text-2xl font-semibold">
//             {foundPaper.subject.name} ({foundPaper.year})
//           </h2>
//           <p className="text-sm text-slate-500">
//             {foundPaper.dept.name} • {foundPaper.subject.code}
//           </p>
//         </div>

//         <div className="flex gap-3">

//           {/* DARK MODE */}
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="p-2 rounded bg-slate-200 dark:bg-slate-700"
//           >
//             {darkMode ? <HiSun /> : <HiMoon />}
//           </button>

//           {/* SAVE */}
//           <button
//             className="p-2 rounded bg-indigo-600 text-white flex items-center gap-1"
//             onClick={() => alert("Saved! (Backend needed)")}
//           >
//             <HiBookmark /> Save
//           </button>

//           {/* FULLSCREEN */}
//           <button
//             onClick={() => setFullscreen(!fullscreen)}
//             className="p-2 rounded bg-slate-200 dark:bg-slate-700"
//           >
//             <HiArrowsExpand />
//           </button>
//         </div>
//       </div>

//       {/* CONTROLS */}
//       <div className="flex items-center justify-center gap-4 mb-4">
//         {/* Prev */}
//         <button
//           onClick={() => setPage(pageNumber - 1)}
//           disabled={pageNumber <= 1}
//           className="p-2 bg-slate-200 rounded disabled:opacity-40"
//         >
//           <HiArrowLeft />
//         </button>

//         <span>
//           Page <b>{pageNumber}</b> / {numPages}
//         </span>

//         {/* Next */}
//         <button
//           onClick={() => setPage(pageNumber + 1)}
//           disabled={pageNumber >= numPages}
//           className="p-2 bg-slate-200 rounded disabled:opacity-40"
//         >
//           <HiArrowRight />
//         </button>

//         {/* Zoom Out */}
//         <button
//           onClick={() => setScale(Math.max(0.8, scale - 0.2))}
//           className="p-2 bg-slate-200 rounded"
//         >
//           <HiMinus />
//         </button>

//         {/* Zoom In */}
//         <button
//           onClick={() => setScale(scale + 0.2)}
//           className="p-2 bg-slate-200 rounded"
//         >
//           <HiPlus />
//         </button>
//       </div>

//       {/* PDF VIEWER */}
//       <div className="flex justify-center">
//         <Document file={pdfPath} onLoadSuccess={onDocumentLoadSuccess}>
//           <Page pageNumber={pageNumber} scale={scale} />
//         </Document>
//       </div>

//       {!fullscreen && (
//         <div className="mt-4 text-center">
//           <a
//             href={pdfPath}
//             download
//             className="px-4 py-2 bg-indigo-600 rounded text-white"
//           >
//             Download PDF
//           </a>
//         </div>
//       )}
//     </main>
//   );
// }


// src/pages/PaperView.jsx
// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Document, Page, pdfjs } from "react-pdf";
// import { departments } from "../data/departments";
// import {
//   HiArrowLeft,
//   HiArrowRight,
//   HiPlus,
//   HiMinus,
//   HiArrowsExpand,
//   HiMoon,
//   HiSun,
//   HiBookmark,
// } from "react-icons/hi";
// import { isAuthenticated } from "../utils/auth";

// // Fix PDF worker
// pdfjs.GlobalWorkerOptions.workerSrc =
//   `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

// export default function PaperView() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   // Protect route
//   if (!isAuthenticated()) {
//     navigate(`/login?redirect=/paper/${id}`);
//     return null;
//   }

//   // Find paper
//   let foundPaper = null;
//   departments.forEach((dept) => {
//     Object.values(dept.semesters).forEach((subjects) => {
//       subjects.forEach((sub) => {
//         sub.papers.forEach((p) => {
//           if (String(p.id) === id) {
//             foundPaper = { ...p, subject: sub, dept };
//           }
//         });
//       });
//     });
//   });

//   if (!foundPaper) {
//     return (
//       <main className="p-10 text-center text-red-600 text-xl font-bold">
//         ❌ Paper Not Found
//       </main>
//     );
//   }

//   // STATES
//   const [numPages, setNumPages] = useState(null);
//   const [pageNumber, setPage] = useState(1);
//   const [scale, setScale] = useState(1.2);
//   const [darkMode, setDarkMode] = useState(false);
//   const [fullscreen, setFullscreen] = useState(false);

//   const pdfPath = foundPaper.url;   // FIXED ✔✔✔

//   function onDocumentLoadSuccess({ numPages }) {
//     setNumPages(numPages);
//   }

//   return (
//     <main
//       className={`px-6 py-6 transition-all
//       ${darkMode ? "bg-[#0f172a] text-white" : "bg-white text-black"}
//       ${fullscreen ? "fixed inset-0 z-50 overflow-auto" : ""}
//       `}
//     >
//       {/* HEADER */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h2 className="text-2xl font-semibold">{foundPaper.name}</h2>
//           <p className="text-slate-500">
//             {foundPaper.dept.name} • {foundPaper.subject.code}
//           </p>
//         </div>

//         <div className="flex gap-3">
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="p-2 bg-slate-200 rounded"
//           >
//             {darkMode ? <HiSun /> : <HiMoon />}
//           </button>

//           <button
//             onClick={() => alert("Saved! (Backend later)")}
//             className="p-2 bg-indigo-600 text-white rounded flex items-center gap-1"
//           >
//             <HiBookmark /> Save
//           </button>

//           <button
//             onClick={() => setFullscreen(!fullscreen)}
//             className="p-2 bg-slate-200 rounded"
//           >
//             <HiArrowsExpand />
//           </button>
//         </div>
//       </div>

//       {/* CONTROLS */}
//       <div className="flex items-center justify-center gap-4 mb-4">
//         <button
//           disabled={pageNumber === 1}
//           onClick={() => setPage(pageNumber - 1)}
//           className="p-2 bg-slate-200 rounded disabled:opacity-40"
//         >
//           <HiArrowLeft />
//         </button>

//         <span>
//           Page <b>{pageNumber}</b> / {numPages || "--"}
//         </span>

//         <button
//           disabled={pageNumber === numPages}
//           onClick={() => setPage(pageNumber + 1)}
//           className="p-2 bg-slate-200 rounded disabled:opacity-40"
//         >
//           <HiArrowRight />
//         </button>

//         <button
//           onClick={() => setScale(scale - 0.2)}
//           className="p-2 bg-slate-200 rounded"
//         >
//           <HiMinus />
//         </button>

//         <button
//           onClick={() => setScale(scale + 0.2)}
//           className="p-2 bg-slate-200 rounded"
//         >
//           <HiPlus />
//         </button>
//       </div>

//       {/* PDF VIEW */}
//       <div className="flex justify-center">
//         <Document file={pdfPath} onLoadSuccess={onDocumentLoadSuccess}>
//           <Page pageNumber={pageNumber} scale={scale} />
//         </Document>
//       </div>

//       {/* Download */}
//       {!fullscreen && (
//         <div className="text-center mt-5">
//           <a
//             href={pdfPath}
//             target="_blank"
//             className="bg-indigo-600 text-white px-4 py-2 rounded"
//           >
//             Download PDF
//           </a>
//         </div>
//       )}
//     </main>
//   );
// }

// src/pages/PaperView.jsx
// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Document, Page, pdfjs } from "react-pdf";
// import { departments } from "../data/departments";
// import { isAuthenticated } from "../utils/auth";
// import { motion } from "framer-motion";
// import {
//   HiArrowLeft,
//   HiArrowRight,
//   HiPlus,
//   HiMinus,
//   HiDownload,
// } from "react-icons/hi";

// // PDF Worker
// pdfjs.GlobalWorkerOptions.workerSrc =
//   `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

// export default function PaperView() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   if (!isAuthenticated()) {
//     navigate(`/login?redirect=/paper/${id}`);
//     return null;
//   }

//   // FIND PAPER
//   let foundPaper = null;
//   departments.forEach((dept) => {
//     Object.values(dept.semesters).forEach((subjects) => {
//       subjects.forEach((sub) => {
//         sub.papers.forEach((p) => {
//           if (p.id === id) {
//             foundPaper = { ...p, subject: sub, dept };
//           }
//         });
//       });
//     });
//   });

//   if (!foundPaper)
//     return (
//       <div className="p-10 text-center text-red-600 text-2xl font-bold">
//         ❌ Paper Not Found
//       </div>
//     );

//   const pdfPath = foundPaper.url;

//   const [numPages, setNumPages] = useState(null);
//   const [page, setPage] = useState(1);
//   const [scale, setScale] = useState(1.2);

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6">

//       {/* HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="text-center text-white mb-8"
//       >
//         <h1 className="text-4xl font-extrabold drop-shadow-lg">
//           {foundPaper.name}
//         </h1>
//         <p className="text-lg opacity-90 mt-1">
//           {foundPaper.dept.name} • {foundPaper.subject.code} • {foundPaper.year}
//         </p>
//       </motion.div>

//       {/* GLASS CARD */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.94 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.5 }}
//         className="max-w-4xl mx-auto bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/30"
//       >

//         {/* Controls */}
//         <div className="flex justify-center gap-6 mb-6 text-white">

//           <button
//             disabled={page <= 1}
//             onClick={() => setPage(page - 1)}
//             className="p-3 bg-white/20 hover:bg-white/40 rounded-full transition disabled:opacity-40"
//           >
//             <HiArrowLeft size={22} />
//           </button>

//           <span className="text-lg font-bold">
//             Page {page} / {numPages || "--"}
//           </span>

//           <button
//             disabled={page >= numPages}
//             onClick={() => setPage(page + 1)}
//             className="p-3 bg-white/20 hover:bg-white/40 rounded-full transition disabled:opacity-40"
//           >
//             <HiArrowRight size={22} />
//           </button>

//           <button
//             onClick={() => setScale(scale - 0.2)}
//             className="p-3 bg-white/20 hover:bg-white/40 rounded-full transition"
//           >
//             <HiMinus size={22} />
//           </button>

//           <button
//             onClick={() => setScale(scale + 0.2)}
//             className="p-3 bg-white/20 hover:bg-white/40 rounded-full transition"
//           >
//             <HiPlus size={22} />
//           </button>
//         </div>

//         {/* PDF VIEW */}
//         <div className="flex justify-center bg-white p-4 rounded-xl shadow-lg">
//           <Document
//             file={pdfPath}
//             onLoadSuccess={({ numPages }) => setNumPages(numPages)}
//           >
//             <Page pageNumber={page} scale={scale} />
//           </Document>
//         </div>

//         {/* DOWNLOAD BUTTON */}
//         <motion.a
//           href={pdfPath}
//           target="_blank"
//           whileHover={{ scale: 1.06 }}
//           whileTap={{ scale: 0.94 }}
//           className="mx-auto mt-6 block w-max px-6 py-3 rounded-xl text-lg font-bold text-white 
//             bg-gradient-to-r from-green-400 to-emerald-600 shadow-lg shadow-emerald-500/40 
//             hover:shadow-emerald-400/60 transition-all flex items-center gap-2"
//         >
//           <HiDownload size={22} /> Download Now
//         </motion.a>
//       </motion.div>
//     </main>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { isAuthenticated } from "../utils/auth";
// import { isBookmarked, toggleBookmark } from "../utils/bookmarksStore";
// import { api } from "../utils/api";
// import { motion } from "framer-motion";
// import { HiDownload, HiBookmark, HiOutlineBookmark, HiArrowLeft } from "react-icons/hi";
// import PdfPreview from "../components/PdfPreview";

// export default function PaperView() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { t } = useTranslation();
//   const [paper, setPaper] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [saved, setSaved] = useState(false);

//   useEffect(() => {
//     setSaved(isBookmarked(id));
//   }, [id]);

//   useEffect(() => {
//     // If not logged in → redirect
//     if (!isAuthenticated()) {
//       navigate(`/login?redirect=/paper/${id}`);
//       return;
//     }

//     const fetchPaper = async () => {
//       try {
//         setLoading(true);
//         const data = await api.getPaperById(id);
//         setPaper(data);
//       } catch (err) {
//         setError(err.message || t("paperView.notFound"));
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPaper();
//   }, [id, navigate, t]);

//   if (!isAuthenticated()) {
//     return null;
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/30 to-blue-50 dark:bg-slate-950 transition-colors duration-300">
//         <div className="text-slate-600 dark:text-white text-xl font-bold animate-pulse">{t("paperView.loading")}</div>
//       </div>
//     );
//   }

//   if (error || !paper) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/30 to-blue-50 dark:bg-slate-950 px-6 transition-colors duration-300">
//         <div className="max-w-md w-full bg-white/80 backdrop-blur-sm dark:bg-slate-900 p-8 rounded-2xl border border-white/60 dark:border-slate-800 text-center shadow-xl shadow-indigo-100/30 dark:shadow-none">
//           <h2 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">❌ {t("paperView.errorTitle")}</h2>
//           <p className="mb-6 text-slate-600 dark:text-slate-400">{error || t("paperView.notFound")}</p>
//           <button
//             onClick={() => navigate(-1)}
//             className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 transition-all font-semibold cursor-pointer"
//           >
//             <HiArrowLeft /> {t("paperView.goBack")}
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const pdfPath = paper.pdfUrl.startsWith("http")
//     ? paper.pdfUrl
//     : `http://localhost:5000${paper.pdfUrl}`;

//   function handleBookmarkToggle() {
//     const nowSaved = toggleBookmark({
//       id: paper._id,
//       title: paper.title,
//       subjectCode: paper.subjectCode,
//       department: paper.department,
//       semester: paper.semester,
//       year: paper.year,
//       url: pdfPath
//     });
//     setSaved(nowSaved);
//   }

//   return (
//     <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12 
//       bg-gradient-to-br from-slate-50 via-indigo-50/30 to-blue-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">

//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -15 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.4 }}
//         className="text-center mb-8"
//       >
//         <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white drop-shadow-sm">
//           {paper.title}
//         </h1>
//         <p className="text-lg text-slate-650 dark:text-slate-400 mt-1">
//           {paper.department} • {paper.subjectCode} - {paper.subjectName} • {paper.year} ({paper.examType})
//         </p>
//       </motion.div>

//       {/* Glass Panel */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.93 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-3xl w-full bg-white/80 backdrop-blur-sm dark:bg-slate-900 shadow-xl shadow-indigo-100/30 dark:shadow-none
//           p-10 rounded-2xl border border-white/60 dark:border-slate-800 text-center"
//       >
//         <h2 className="text-2xl font-semibold text-slate-800 dark:text-white mb-6">
//           📄 {t("paperView.readyTitle")}
//         </h2>

//         <PdfPreview file={pdfPath} title={paper.title} />

//         {/* Buttons (Download and Bookmark) */}
//         <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
//           <motion.a
//             href={pdfPath}
//             target="_blank"
//             rel="noopener noreferrer"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl 
//               bg-gradient-to-r from-green-500 to-emerald-600 text-white 
//               text-lg font-semibold shadow-lg shadow-emerald-500/20 
//               hover:shadow-emerald-500/40 transition-all w-full sm:w-auto justify-center"
//           >
//             <HiDownload size={22} /> {t("common.download")} / {t("common.openPdf")}
//           </motion.a>

//           <motion.button
//             onClick={handleBookmarkToggle}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl 
//               text-lg font-semibold border transition-all w-full sm:w-auto justify-center cursor-pointer
//               ${saved 
//                 ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-lg shadow-indigo-500/30" 
//                 : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"
//               }`}
//           >
//             {saved ? <HiBookmark size={22} /> : <HiOutlineBookmark size={22} />}
//             {saved ? t("paperView.saved") : t("paperView.save")}
//           </motion.button>
//         </div>
//       </motion.div>
//     </main>
//   );
// }

import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { isAuthenticated } from "../utils/auth";
import { isBookmarked, toggleBookmark } from "../utils/bookmarksStore";
import { api } from "../utils/api";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { HiDownload, HiBookmark, HiOutlineBookmark, HiArrowLeft } from "react-icons/hi";
import PdfPreview from "../components/PdfPreview";

export default function PaperView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const [paper, setPaper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isBookmarked(id));
  }, [id]);

  useEffect(() => {
    if (paper && location.state?.autoDownload) {
      // Clear the autoDownload state so it doesn't trigger again
      navigate(location.pathname, { replace: true, state: {} });

      const pdfPath = paper.pdfUrl.startsWith("http")
        ? paper.pdfUrl
        : `http://localhost:5000${paper.pdfUrl}`;
      
      // Trigger download / open in new tab
      window.open(pdfPath, "_blank", "noopener,noreferrer");
    }
  }, [paper, location.state, navigate, location.pathname]);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate(`/login?redirect=/paper/${id}`);
      return;
    }

    const fetchPaper = async () => {
      try {
        setLoading(true);
        const data = await api.getPaperById(id);
        setPaper(data);
      } catch (err) {
        setError(err.message || t("paperView.notFound"));
      } finally {
        setLoading(false);
      }
    };

    fetchPaper();
  }, [id, navigate, t]);

  if (!isAuthenticated()) {
    return null;
  }

  if (loading) {
    return (
      <div className="mk-page-shell min-h-screen flex items-center justify-center transition-colors duration-300">
        <div className="mk-soft-state px-8 py-5 text-indigo-600 dark:text-white text-xl font-bold animate-pulse">
          {t("paperView.loading")}
        </div>
      </div>
    );
  }

  if (error || !paper) {
    return (
      <div className="mk-page-shell min-h-screen flex flex-col items-center justify-center px-6 transition-colors duration-300">
        <div className="mk-card max-w-md w-full p-8 text-center">
          <h2 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">
            ❌ {t("paperView.errorTitle")}
          </h2>
          <p className="mb-6 text-violet-600 dark:text-slate-400">
            {error || t("paperView.notFound")}
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mk-secondary-button px-6 py-3 cursor-pointer"
          >
            <HiArrowLeft /> {t("paperView.goBack")}
          </button>
        </div>
      </div>
    );
  }

  const pdfPath = paper.pdfUrl.startsWith("http")
    ? paper.pdfUrl
    : `http://localhost:5000${paper.pdfUrl}`;

  function handleBookmarkToggle() {
    const nowSaved = toggleBookmark({
      id: paper._id,
      title: paper.title,
      subjectCode: paper.subjectCode,
      department: paper.department,
      semester: paper.semester,
      year: paper.year,
      url: pdfPath,
    });
    setSaved(nowSaved);
  }

  return (
    <main className="mk-page-shell min-h-screen flex flex-col items-center justify-center px-6 py-12 transition-colors duration-300">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white drop-shadow-sm">
          {paper.title}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mt-1">
          {paper.department} • {paper.subjectCode} - {paper.subjectName} • {paper.year} ({paper.examType})
        </p>
      </motion.div>

      {/* Glass Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="mk-card max-w-3xl w-full p-10 text-center"
      >
        <h2 className="text-2xl font-semibold text-indigo-600 dark:text-white mb-6">
          📄 {t("paperView.readyTitle")}
        </h2>

        <PdfPreview file={pdfPath} title={paper.title} />

        {/* Buttons (Download and Bookmark) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href={pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mk-primary-button px-8 py-4 rounded-2xl text-lg w-full sm:w-auto"
          >
            <HiDownload size={22} /> {t("common.download")} / {t("common.openPdf")}
          </motion.a>

          <motion.button
            onClick={handleBookmarkToggle}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl 
              text-lg font-semibold border transition-all w-full sm:w-auto justify-center cursor-pointer
              ${saved
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-lg shadow-indigo-500/30"
                : "mk-secondary-button border-indigo-200 dark:border-slate-700"
              }`}
          >
            {saved ? <HiBookmark size={22} /> : <HiOutlineBookmark size={22} />}
            {saved ? t("paperView.saved") : t("paperView.save")}
          </motion.button>
        </div>
      </motion.div>
    </main>
  );
}
