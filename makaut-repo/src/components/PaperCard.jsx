// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { isAuthenticated } from "../utils/auth";

// export default function PaperCard({ paper }) {
//   const navigate = useNavigate();

//   function handleView() {
//     if (!isAuthenticated()) {
//       navigate(`/login?redirect=/paper/${paper.id}`);
//       return;
//     }
//     navigate(`/paper/${paper.id}`);
//   }

//   return (
//     <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col md:flex-row justify-between">
//       <div>
//         <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
//           {paper.title}
//           {paper.verified && (
//             <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
//               Verified
//             </span>
//           )}
//         </h3>

//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-sm text-slate-600">
//           <p><strong>Code:</strong> {paper.subjectCode}</p>
//           <p><strong>Dept:</strong> {paper.department}</p>
//           <p><strong>Sem:</strong> {paper.semester}</p>
//           <p><strong>Year:</strong> {paper.year}</p>
//         </div>
//       </div>

//       <button
//         onClick={handleView}
//         className="self-start md:self-center bg-indigo-600 text-white px-4 py-2 rounded-md mt-3 md:mt-0"
//       >
//         View Paper
//       </button>
//     </div>
//   );
// }


// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { isAuthenticated } from "../utils/auth";

// export default function PaperCard({ paper }) {
//   const navigate = useNavigate();

//   function handleView() {
//     const token = localStorage.getItem("token");
  
//     // Not logged in → redirect to login WITH redirect URL
//     if (!token) {
//       navigate(`/login?redirect=/paper/${paper.id}`);
//       return;
//     }
  
//     // Logged in → open paper
//     navigate(`/paper/${paper.id}`);
//   }
  

//   return (
//     <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition cursor-pointer">

//       {/* Title + Verified badge */}
//       <div className="flex items-center justify-between">
//         <h3 className="text-xl font-semibold text-slate-900">{paper.title}</h3>

//         {paper.verified && (
//           <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">
//             ✓ Verified
//           </span>
//         )}
//       </div>

//       {/* Info Row */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 text-sm text-slate-700">
//         <p><span className="font-semibold text-slate-900">Code:</span> {paper.subjectCode}</p>
//         <p><span className="font-semibold text-slate-900">Dept:</span> {paper.department}</p>
//         <p><span className="font-semibold text-slate-900">Sem:</span> {paper.semester}</p>
//         <p><span className="font-semibold text-slate-900">Year:</span> {paper.year}</p>
//       </div>

//       {/* View Button */}
//       <button
//         onClick={handleView}
//         className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
//       >
//         View Paper
//       </button>

//     </div>
//   );
// }



// src/components/PaperCard.jsx
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { isAuthenticated } from "../utils/auth";

// export default function PaperCard({ paper }) {
//   const navigate = useNavigate();

//   function handleView() {
//     if (!isAuthenticated()) {
//       navigate(`/login?redirect=/paper/${paper.id}`);
//       return;
//     }
//     navigate(`/paper/${paper.id}`);
//   }

//   return (
//     <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
//       <h3 className="text-xl font-semibold text-slate-900">{paper.name}</h3>

//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-sm text-slate-600">
//         <p><strong>Dept:</strong> {paper.department}</p>
//         <p><strong>Sem:</strong> {paper.semester}</p>
//         <p><strong>Code:</strong> {paper.subjectCode}</p>
//         <p><strong>Year:</strong> {paper.year}</p>
//       </div>

//       <button
//         onClick={handleView}
//         className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
//       >
//         View Paper
//       </button>
//     </div>
//   );
// }


// src/components/PaperCard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import { isBookmarked, toggleBookmark } from "../utils/bookmarksStore";
import { HiBookmark, HiOutlineBookmark } from "react-icons/hi";

export default function PaperCard({ paper }) {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isBookmarked(paper.id));
  }, [paper.id]);

  function handleView() {
    if (!isAuthenticated()) {
      navigate(`/login?redirect=/paper/${paper.id}`);
      return;
    }
    navigate(`/paper/${paper.id}`);
  }

  function handleBookmarkToggle(e) {
    e.stopPropagation();
    const nowSaved = toggleBookmark(paper);
    setSaved(nowSaved);
  }

  return (
    <div className="mk-card mk-card-hover relative overflow-hidden p-6">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700" />
      <div className="flex justify-between items-start gap-4">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 pr-8">
          {paper.title || paper.name}
        </h3>
        
        {/* Bookmark Icon */}
        <button
          onClick={handleBookmarkToggle}
          className="absolute top-5 right-5 rounded-full p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-slate-700 dark:hover:text-indigo-400"
          aria-label={saved ? "Remove Bookmark" : "Bookmark Paper"}
        >
          {saved ? (
            <HiBookmark className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          ) : (
            <HiOutlineBookmark className="w-6 h-6" />
          )}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-400 sm:grid-cols-4">
        <p className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/60">
          <b className="block text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">Code</b>
          <span className="font-semibold text-slate-800 dark:text-slate-200">{paper.subjectCode || paper.subject?.code}</span>
        </p>
        <p className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/60">
          <b className="block text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">Dept</b>
          <span className="font-semibold text-slate-800 dark:text-slate-200">{paper.department || paper.dept?.name}</span>
        </p>
        <p className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/60">
          <b className="block text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">Sem</b>
          <span className="font-semibold text-slate-800 dark:text-slate-200">{paper.semester}</span>
        </p>
        <p className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/60">
          <b className="block text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">Year</b>
          <span className="font-semibold text-slate-800 dark:text-slate-200">{paper.year}</span>
        </p>
      </div>

      <button
        onClick={handleView}
        className="mk-primary-button mt-5 w-full sm:w-auto"
      >
        View Paper
      </button>
    </div>
  );
}
