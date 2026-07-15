// // // src/components/Reasons.jsx
// // import React from "react";
// // import { FiSearch, FiShield, FiBookmark } from "react-icons/fi";

// // const features = [
// //   {
// //     id: 1,
// //     icon: FiSearch,
// //     title: "Smart Search",
// //     desc:
// //       "Find papers quickly with advanced filtering — search by subject, year, department, or keywords.",
// //     color: "from-indigo-100 to-indigo-50",
// //     iconColor: "text-indigo-600",
// //   },
// //   {
// //     id: 2,
// //     icon: FiShield,
// //     title: "Verified Content",
// //     desc:
// //       "Papers are verified by our admin team for authenticity and quality before being published.",
// //     color: "from-emerald-100 to-emerald-50",
// //     iconColor: "text-emerald-600",
// //   },
// //   {
// //     id: 3,
// //     icon: FiBookmark,
// //     title: "Personal Library",
// //     desc:
// //       "Bookmark favorite papers and build a personal study collection for quick access anytime.",
// //     color: "from-amber-100 to-amber-50",
// //     iconColor: "text-amber-600",
// //   },
// // ];

// // export default function Reasons() {
// //   return (
// //     <section
// //       id="why-us"
// //       className="
// //         py-12 sm:py-16
// //         bg-[radial-gradient(circle_at_top_left,_#e0e7ff_0%,_white_70%),radial-gradient(circle_at_bottom_right,_#f0f9ff_0%,_white_70%)]
// //       "
// //     >
// //       <div className="max-w-7xl mx-auto px-6">

// //         {/* Heading */}
// //         <div className="text-center mb-10">
// //           <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
// //             Why Choose MAKAUT Repository?
// //           </h2>
// //           <p className="mt-3 text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
// //             Everything you need for exam preparation in one place — trusted papers,
// //             organized categories, and tools to help you revise smarter.
// //           </p>
// //         </div>

// //         {/* Feature Cards */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {features.map((f) => {
// //             const Icon = f.icon;
// //             return (
// //               <article
// //                 key={f.id}
// //                 className="
// //                   group bg-white border border-slate-100 rounded-2xl p-6
// //                   hover:shadow-2xl transition-shadow transform hover:-translate-y-1
// //                 "
// //                 aria-labelledby={`feature-${f.id}`}
// //               >
// //                 <div className="flex items-start gap-4">
                  
// //                   {/* Icon container */}
// //                   <div
// //                     className={`
// //                       flex-none w-12 h-12 rounded-lg bg-gradient-to-br ${f.color}
// //                       flex items-center justify-center ring-1 ring-white/40
// //                       group-hover:scale-105 transition-transform
// //                     `}
// //                     aria-hidden
// //                   >
// //                     <Icon className={`w-6 h-6 ${f.iconColor}`} />
// //                   </div>

// //                   {/* Text */}
// //                   <div className="flex-1">
// //                     <h3 id={`feature-${f.id}`} className="text-lg font-semibold text-slate-900">
// //                       {f.title}
// //                     </h3>
// //                     <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
// //                   </div>
// //                 </div>

// //                 {/* Explore CTA */}
// //                 <div className="mt-6">
// //                   <button
// //                     onClick={() => (window.location.href = "/browse")}
// //                     className="inline-flex items-center gap-2 text-sm text-indigo-600 font-medium hover:underline focus:outline-none"
// //                     aria-label={`Explore ${f.title}`}
// //                   >
// //                     Explore
// //                     <svg
// //                       className="w-3 h-3"
// //                       viewBox="0 0 24 24"
// //                       fill="none"
// //                       aria-hidden
// //                     >
// //                       <path
// //                         d="M5 12h14M13 5l7 7-7 7"
// //                         stroke="currentColor"
// //                         strokeWidth="2"
// //                         strokeLinecap="round"
// //                         strokeLinejoin="round"
// //                       />
// //                     </svg>
// //                   </button>
// //                 </div>

// //               </article>
// //             );
// //           })}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }



// import React from "react";
// import { FiSearch, FiShield, FiBookmark } from "react-icons/fi";

// const features = [
//   {
//     id: 1,
//     icon: FiSearch,
//     title: "Smart Search",
//     desc:
//       "Find papers quickly with advanced filtering — search by subject, year, department, or keywords.",
//     iconBg: "bg-indigo-100",
//     iconColor: "text-indigo-600",
//   },
//   {
//     id: 2,
//     icon: FiShield,
//     title: "Verified Content",
//     desc:
//       "Papers are verified by our admin team for authenticity and quality before being published.",
//     iconBg: "bg-emerald-100",
//     iconColor: "text-emerald-600",
//   },
//   {
//     id: 3,
//     icon: FiBookmark,
//     title: "Personal Library",
//     desc:
//       "Bookmark favorite papers and build a personal study collection for quick access anytime.",
//     iconBg: "bg-amber-100",
//     iconColor: "text-amber-600",
//   },
// ];

// export default function Reasons() {
//   return (
//     <section
//       id="why-us"
//       className="
//         py-16 sm:py-20
//         bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600
//       "
//     >
//       <div className="max-w-7xl mx-auto px-6">

//         {/* Heading */}
//         <div className="text-center mb-14 text-white">
//           <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
//             Why Choose MAKAUT Repository?
//           </h2>
//           <p className="mt-4 text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
//             Everything you need for exam preparation in one place — trusted papers,
//             organized categories, and tools to help you revise smarter.
//           </p>
//         </div>

//         {/* Feature Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map((f) => {
//             const Icon = f.icon;
//             return (
//               <article
//                 key={f.id}
//                 className="
//                   group bg-white
//                   border-2 border-black
//                   rounded-2xl p-7
//                   shadow-md
//                   transition-all duration-300
//                   hover:shadow-2xl hover:-translate-y-2
//                 "
//               >
//                 <div className="flex items-start gap-4">

//                   {/* Icon */}
//                   <div
//                     className={`
//                       w-12 h-12 rounded-xl
//                       ${f.iconBg}
//                       flex items-center justify-center
//                       shadow-inner
//                       group-hover:scale-110 transition
//                     `}
//                   >
//                     <Icon className={`w-6 h-6 ${f.iconColor}`} />
//                   </div>

//                   {/* Text */}
//                   <div className="flex-1">
//                     <h3 className="text-lg font-bold text-slate-900">
//                       {f.title}
//                     </h3>
//                     <p className="mt-2 text-sm text-slate-600 leading-relaxed">
//                       {f.desc}
//                     </p>
//                   </div>
//                 </div>

//                 {/* CTA */}
//                 <div className="mt-6">
//                   <a
//                     href="/browse"
//                     className="
//                       inline-flex items-center gap-2
//                       text-sm font-semibold
//                       text-indigo-600
//                       hover:text-indigo-700
//                       transition
//                     "
//                   >
//                     Explore
//                     <svg
//                       className="w-4 h-4"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                     >
//                       <path
//                         d="M5 12h14M13 5l7 7-7 7"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       />
//                     </svg>
//                   </a>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


import React from "react";
import { FiSearch, FiShield, FiBookmark } from "react-icons/fi";
import { useTranslation } from "react-i18next";

export default function Reasons() {
  const { t } = useTranslation();

  const features = [
    {
      id: 1,
      icon: FiSearch,
      title: t("reasons.reason1Title"),
      desc: t("reasons.reason1Desc"),
    },
    {
      id: 2,
      icon: FiShield,
      title: t("reasons.reason2Title"),
      desc: t("reasons.reason2Desc"),
    },
    {
      id: 3,
      icon: FiBookmark,
      title: t("reasons.reason3Title"),
      desc: t("reasons.reason3Desc"),
    },
  ];

  return (
    <section
      id="why-us"
      className="relative py-16 sm:py-20 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 dark:bg-slate-950 dark:bg-none text-white transition-colors duration-300 overflow-hidden"
    >
      {/* Floating decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-20 w-64 h-64 bg-purple-300/15 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {t("reasons.title")}
          </h2>
          <p className="mt-4 text-indigo-100 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t("reasons.subtitle")}
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <article
                key={f.id}
                className="
                  group bg-white/10 backdrop-blur-md dark:bg-slate-900/60
                  border border-white/20 dark:border-slate-800
                  rounded-2xl p-7
                  shadow-sm dark:shadow-none
                  transition-all duration-300
                  hover:-translate-y-2 hover:shadow-xl hover:shadow-white/5 dark:hover:shadow-none hover:border-white/30 dark:hover:border-slate-700
                "
              >
                <div className="flex items-start gap-4">

                  {/* Icon */}
                  <div
                    className="
                      w-12 h-12 rounded-xl
                      bg-white/15 backdrop-blur-sm border border-white/10 dark:bg-indigo-950/40
                      flex items-center justify-center
                      shadow-inner
                    "
                  >
                    <Icon className="w-6 h-6 text-white dark:text-indigo-400" />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm text-indigo-100 dark:text-slate-400 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-6">
                  <a
                    href="/browse"
                    className="
                      inline-flex items-center gap-2
                      text-sm font-semibold
                      text-white dark:text-indigo-400
                      hover:underline
                    "
                  >
                    {t("common.search")}
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
