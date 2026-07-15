// // src/components/DepartmentCard.jsx
// import React from "react";
// import { Link } from "react-router-dom";

// export default function DepartmentCard({ dept }) {
//   return (
//     <div className="bg-white border border-slate-100 rounded-lg p-5 shadow-sm">
//       <div className="flex items-start gap-4">
//         <div className="flex-none w-12 h-12 rounded-md bg-indigo-50 text-indigo-700 flex items-center justify-center font-semibold">
//           {dept.code}
//         </div>
//         <div className="flex-1">
//           <h3 className="text-lg font-semibold text-slate-900">{dept.name}</h3>
//           <p className="mt-1 text-sm text-slate-600">{dept.description}</p>

//           <div className="mt-4 flex items-center justify-between">
//             <div className="text-sm text-slate-500">
//               <div className="font-semibold text-slate-900">{dept.papersCount}</div>
//               <div className="text-xs">Question Papers</div>
//             </div>

//             <Link
//               to={`/departments/${dept.code}`}
//               className="inline-flex items-center gap-2 bg-indigo-600 text-white px-3 py-2 rounded-md text-sm"
//             >
//               Browse Department
//             </Link>
//           </div>

//           <div className="mt-3 text-xs text-slate-500">
//             Popular: {dept.popular.slice(0,3).join(", ")}{dept.popular.length > 3 ? `, +${dept.popular.length-3} more` : ""}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// src/components/DepartmentCard.jsx
// import React from "react";
// import { Link } from "react-router-dom";

// export default function DepartmentCard({ dept }) {
//   return (
//     <div
//       className="
//         bg-white/80 backdrop-blur-sm border border-slate-200 
//         rounded-xl p-6 shadow-sm hover:shadow-lg 
//         transition-all duration-300 hover:-translate-y-1
//       "
//     >

//       {/* Top section */}
//       <div className="flex items-start gap-4">

//         {/* ICON BOX */}
//         <div
//           className="
//             flex-none w-14 h-14 rounded-xl 
//             bg-gradient-to-br from-indigo-100 to-indigo-50
//             text-indigo-700 font-semibold text-lg
//             flex items-center justify-center shadow-inner
//           "
//         >
//           {dept.code}
//         </div>

//         {/* MAIN CONTENT */}
//         <div className="flex-1">
//           <h3 className="text-lg font-bold text-slate-900 leading-snug">
//             {dept.name}
//           </h3>

//           <p className="mt-1 text-sm text-slate-600">
//             {dept.description}
//           </p>

//           {/* PAPERS COUNT + CTA */}
//           <div className="mt-5 flex items-center justify-between">

//             {/* Papers count */}
//             <div>
//               <div className="text-xl font-bold text-slate-900">
//                 {dept.papersCount}
//               </div>
//               <div className="text-xs text-slate-500">Question Papers</div>
//             </div>

//             {/* CTA BUTTON */}
//             <Link
//               to={`/departments/${dept.code}`}
//               className="
//                 px-4 py-2 rounded-md text-sm font-medium text-white
//                 bg-gradient-to-r from-indigo-600 to-indigo-500
//                 hover:from-indigo-700 hover:to-indigo-600
//                 transition-all duration-300 shadow-sm hover:shadow-md
//                 flex items-center gap-2
//               "
//             >
//               Browse
//               <svg
//                 className="w-4 h-4"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M5 12h14M13 5l7 7-7 7" 
//                   strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </Link>
//           </div>

//           {/* POPULAR SUBJECTS */}
//           <div className="mt-4 flex flex-wrap gap-2">
//             {dept.popular.slice(0, 3).map((sub, i) => (
//               <span
//                 key={i}
//                 className="
//                   bg-slate-100 text-slate-600 text-xs 
//                   px-2 py-1 rounded-md border border-slate-200
//                 "
//               >
//                 {sub}
//               </span>
//             ))}

//             {/* +more */}
//             {dept.popular.length > 3 && (
//               <span className="text-xs text-indigo-600 font-medium">
//                 +{dept.popular.length - 3} more
//               </span>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";

export default function DepartmentCard({ dept }) {
  const popular = dept.popular || [];
  const papersCount = dept.papersCount || 0;

  return (
    <div
      className="
        group relative
        mk-card mk-card-hover
        rounded-2xl p-6
      "
    >
      {/* Accent strip */}
      <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700" />

      {/* Top section */}
      <div className="flex items-start gap-4 mt-2">

        {/* ICON BOX */}
        <div
          className="
            flex-none w-14 h-14 rounded-xl
            bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-950/50 dark:to-violet-950/50
            border border-indigo-200/60 dark:border-indigo-800/40
            text-indigo-700 dark:text-indigo-300 font-bold text-lg
            flex items-center justify-center
          "
        >
          {dept.code}
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
            {dept.name}
          </h3>

          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {dept.description}
          </p>

          {/* PAPERS COUNT + CTA */}
          <div className="mt-5 flex items-center justify-between">

            {/* Papers count */}
            <div>
              <div
                className="
                  text-2xl font-extrabold
                  bg-gradient-to-r from-indigo-600 to-violet-600
                  bg-clip-text text-transparent
                "
              >
                {papersCount}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Question Papers</div>
            </div>

            {/* CTA BUTTON */}
            <Link
              to={`/departments/${dept.code}`}
              className="mk-primary-button px-4 py-2 text-sm"
            >
              Browse
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M5 12h14M13 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* POPULAR SUBJECTS */}
          {popular.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {popular.slice(0, 3).map((sub, i) => (
                <span
                  key={i}
                  className="
                    bg-indigo-50/80 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-xs
                    px-2.5 py-1 rounded-lg
                    border border-indigo-100/60 dark:border-indigo-800/40
                  "
                >
                  {sub}
                </span>
              ))}

              {popular.length > 3 && (
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                  +{popular.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
