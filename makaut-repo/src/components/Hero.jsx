// // src/components/Hero.jsx
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { FiCompass, FiInfo } from "react-icons/fi";

// export default function Hero() {
//   const navigate = useNavigate();

//   return (
//     <section style={{ backgroundColor: "#7272C2" }}>
//       <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

//           {/* LEFT: Headline + CTAs */}
//           <div className="lg:col-span-7">
//             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
//               MAKAUT Repository
//             </h1>

//             <p className="mt-4 text-lg text-indigo-100 max-w-2xl">
//               Find previous-year question papers organized by department, semester, and year.
//               Fast downloads, clear categories — everything students need to revise with confidence.
//             </p>

//             {/* CTAs */}
//             <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
//               <button
//                 onClick={() => navigate("/browse")}
//                 className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-white text-indigo-700 text-sm font-semibold shadow-lg hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-white transform hover:-translate-y-0.5 transition"
//                 aria-label="Explore papers"
//               >
//                 <FiCompass className="w-5 h-5" />
//                 Explore Papers
//               </button>

//               <button
//                 onClick={() => {
//                   const el = document.getElementById("how-it-works");
//                   if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
//                   else navigate("/about");
//                 }}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-transparent border border-white/40 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
//                 aria-label="How it works"
//               >
//                 <FiInfo className="w-4 h-4 text-white" />
//                 How it works
//               </button>
//             </div>

//             {/* small value badges */}
//             <div className="mt-6 flex flex-wrap gap-3">
//               <div className="inline-flex items-center gap-2 bg-white/90 rounded-lg px-3 py-2 shadow-sm border">
//                 <span className="text-sm font-medium text-indigo-600">Verified</span>
//                 <span className="text-xs text-slate-600">papers</span>
//               </div>
//               <div className="inline-flex items-center gap-2 bg-white/90 rounded-lg px-3 py-2 shadow-sm border">
//                 <span className="text-sm font-medium text-emerald-600">Fast</span>
//                 <span className="text-xs text-slate-600">downloads</span>
//               </div>
//               <div className="inline-flex items-center gap-2 bg-white/90 rounded-lg px-3 py-2 shadow-sm border">
//                 <span className="text-sm font-medium text-amber-600">Free</span>
//                 <span className="text-xs text-slate-600">for students</span>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT: Visual card & stats */}
//           <div className="lg:col-span-5">
//             <div className="relative">
//               <div className="rounded-2xl bg-white p-6 shadow-xl border hover:shadow-2xl transition">
//                 <div className="flex items-center gap-4">
//                   <div className="flex-none w-14 h-14 rounded-lg bg-indigo-50 flex items-center justify-center">
//                     <svg width="40" height="40" viewBox="0 0 64 64" fill="none" aria-hidden>
//                       <rect x="8" y="8" width="48" height="48" rx="6" fill="#EEF2FF"/>
//                       <path d="M20 26h24M20 34h16" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
//                     </svg>
//                   </div>

//                   <div>
//                     <div className="text-sm font-semibold text-slate-900">
//                       Organised & reliable
//                     </div>
//                     <div className="mt-1 text-xs text-slate-500">
//                       Clear categories, verified uploads, and instant downloads.
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-6 grid grid-cols-3 gap-3 text-center">
//                   <div className="p-3 rounded-lg bg-indigo-50">
//                     <div className="text-lg font-semibold text-indigo-600">1,665</div>
//                     <div className="text-xs text-slate-600">Papers</div>
//                   </div>
//                   <div className="p-3 rounded-lg bg-emerald-50">
//                     <div className="text-lg font-semibold text-emerald-600">10</div>
//                     <div className="text-xs text-slate-600">Departments</div>
//                   </div>
//                   <div className="p-3 rounded-lg bg-amber-50">
//                     <div className="text-lg font-semibold text-amber-600">4,523</div>
//                     <div className="text-xs text-slate-600">Students</div>
//                   </div>
//                 </div>
//               </div>

//               <div className="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-white/40 opacity-60 blur-xl pointer-events-none" />
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { FiCompass, FiInfo } from "react-icons/fi";

// export default function Hero() {
//   const navigate = useNavigate();

//   return (
//     <section style={{ backgroundColor: "#7A6FC9" }}>
//       <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

//           {/* LEFT SIDE */}
//           <div className="lg:col-span-7">
//             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
//               MAKAUT Repository
//             </h1>

//             <p className="mt-4 text-lg text-indigo-100 max-w-2xl">
//               Find previous-year question papers organized by department,
//               semester, and year. Fast downloads, clear categories — everything
//               students need to revise with confidence.
//             </p>

//             {/* CTA BUTTONS */}
//             <div className="mt-8 flex flex-col sm:flex-row gap-4">
//               <button
//                 onClick={() => navigate("/browse")}
//                 className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-white text-indigo-700 text-sm font-semibold shadow-lg hover:bg-indigo-50 hover:-translate-y-0.5 transition"
//               >
//                 <FiCompass className="w-5 h-5" />
//                 Explore Papers
//               </button>

//               <button
//                 onClick={() => navigate("/about")}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/40 text-sm font-medium text-white hover:bg-white/10 transition"
//               >
//                 <FiInfo className="w-4 h-4" />
//                 How it works
//               </button>
//             </div>

//             {/* BADGES */}
//             <div className="mt-6 flex flex-wrap gap-3">
//               <span className="bg-white/90 px-4 py-2 rounded-lg text-sm font-medium text-indigo-600 shadow">
//                 Verified papers
//               </span>
//               <span className="bg-white/90 px-4 py-2 rounded-lg text-sm font-medium text-emerald-600 shadow">
//                 Fast downloads
//               </span>
//               <span className="bg-white/90 px-4 py-2 rounded-lg text-sm font-medium text-amber-600 shadow">
//                 Free for students
//               </span>
//             </div>
//           </div>

//           {/* RIGHT SIDE — IMAGE */}
//           <div className="lg:col-span-5 relative flex justify-center items-center">

//             {/* BACKGROUND GLOW */}
//             <div className="absolute -inset-8 bg-white/20 blur-3xl rounded-full" />

//             {/* IMAGE WITH EFFECTS */}
//             <img
//               src="https://img.freepik.com/free-vector/realistic-test-paper-composition-with-pencil-stack-students-paperwork-with-marks-correct-answers_1284-54249.jpg?semt=ais_hybrid&w=740&q=80"
//               alt="Exam papers illustration"
//               className="
//                 relative z-10
//                 w-full max-w-md
//                 rounded-3xl
//                 shadow-2xl
//                 ring-1 ring-white/30
//               "
//               style={{
//                 backgroundColor: "rgba(255,255,255,0.15)",
//                 backdropFilter: "blur(8px)"
//               }}
//             />
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }



import React from "react";
import { useNavigate } from "react-router-dom";
import { FiCompass, FiInfo } from "react-icons/fi";
import VoiceSearch from "./VoiceSearch";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  function handleVoiceSearch(text) {
    if (!text) return;
    navigate(`/browse?search=${encodeURIComponent(text)}`);
  }

  return (
    <section className="relative bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 dark:bg-slate-950 dark:bg-none overflow-hidden transition-colors duration-300">

      {/* Floating decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 left-1/3 w-72 h-72 bg-indigo-300/15 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT SIDE */}
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-sm">
              {t("hero.title")}
            </h1>

            <p className="mt-4 text-lg text-indigo-100 max-w-2xl leading-relaxed">
              {t("hero.subtitle")}
            </p>

            {/* 🔥 VOICE SEARCH HERE */}
            <VoiceSearch onSearch={handleVoiceSearch} />

            {/* CTA BUTTONS */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate("/browse")}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-white text-indigo-700 text-sm font-bold shadow-xl shadow-white/20 hover:bg-white/95 hover:shadow-2xl hover:shadow-white/30 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <FiCompass className="w-5 h-5" />
                {t("hero.explore")}
              </button>

              <button
                onClick={() => navigate("/about")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 text-sm font-semibold text-white hover:bg-white/20 hover:border-white/50 transition-all cursor-pointer"
              >
                <FiInfo className="w-4 h-4" />
                {t("hero.howItWorks")}
              </button>
            </div>

            {/* BADGES */}
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-semibold text-white shadow-lg">
                ✓ {t("hero.verified")}
              </span>
              <span className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-semibold text-white shadow-lg">
                ⚡ {t("hero.fast")}
              </span>
              <span className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-semibold text-white shadow-lg">
                🎓 {t("hero.free")}
              </span>
            </div>
          </div>

          {/* RIGHT SIDE — IMAGE */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="absolute -inset-8 bg-white/10 blur-3xl rounded-full" />

            <img
              src="https://img.freepik.com/free-vector/realistic-test-paper-composition-with-pencil-stack-students-paperwork-with-marks-correct-answers_1284-54249.jpg"
              alt="Exam papers illustration"
              className="
                relative z-10
                w-full max-w-md
                rounded-3xl
                shadow-2xl
                ring-2 ring-white/20
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
}
