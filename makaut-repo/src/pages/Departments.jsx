// import React from "react";

// export default function Departments() {
//   return (
//     <main className="max-w-6xl mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold">Departments</h1>
//       <p className="mt-2 text-slate-600">Browse papers by department.</p>
//     </main>
//   );
// }



// import React from "react";
// import { departments } from "../data/departments";
// import { motion } from "framer-motion";

// export default function Departments() {
//   return (
//     <main className="min-h-screen bg-gradient-to-br from-[#faf5f0] via-[#f7efe7] to-[#f3e7da] px-6 py-16">

//       {/* HEADER */}
//       <div className="max-w-6xl mx-auto mb-12">
//         <h1 className="text-4xl font-black text-slate-900 tracking-tight">
//           Browse by Department
//         </h1>
//         <p className="text-slate-600 mt-2 text-lg">
//           Explore semesters, subjects and previous year papers department-wise.
//         </p>
//       </div>

//       {/* STATS SECTION */}
//       <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">

//         {/* Departments */}
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="p-6 rounded-2xl shadow bg-white"
//         >
//           <p className="text-sm text-slate-500">Departments</p>
//           <p className="text-4xl font-extrabold text-rose-600 mt-1">
//             {departments.length}
//           </p>
//         </motion.div>

//         {/* Total Papers */}
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="p-6 rounded-2xl shadow bg-white"
//         >
//           <p className="text-sm text-slate-500">Total Papers</p>
//           <p className="text-4xl font-extrabold text-rose-600 mt-1">
//             {departments.reduce((sum, d) => sum + d.papersCount, 0)}
//           </p>
//         </motion.div>

//         {/* Subjects */}
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.15 }}
//           className="p-6 rounded-2xl shadow bg-white"
//         >
//           <p className="text-sm text-slate-500">Subjects</p>
//           <p className="text-4xl font-extrabold text-orange-600 mt-1">
//             {
//               departments.reduce(
//                 (count, d) => count + Object.values(d.semesters).flat().length,
//                 0
//               )
//             }
//           </p>
//         </motion.div>

//         {/* Semesters Range */}
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="p-6 rounded-2xl shadow bg-white"
//         >
//           <p className="text-sm text-slate-500">Semesters</p>
//           <p className="text-4xl font-extrabold text-orange-600 mt-1">
//             1–8
//           </p>
//         </motion.div>
//       </div>

//       {/* DEPARTMENT CARDS */}
//       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {departments.map((dept, idx) => (
//           <motion.div
//             key={dept.code}
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: idx * 0.1 }}
//             className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition cursor-pointer"
//           >
//             {/* Header */}
//             <div className="flex items-center gap-4 mb-3">
//               <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 font-bold text-lg">
//                 {dept.code}
//               </div>

//               <div>
//                 <h2 className="text-lg font-bold text-slate-900">
//                   {dept.name}
//                 </h2>
//                 <p className="text-sm text-slate-600">{dept.description}</p>
//               </div>
//             </div>

//             {/* Stats */}
//             <p className="font-semibold mt-2">
//               {dept.papersCount}{" "}
//               <span className="text-slate-500 font-normal">Question Papers</span>
//             </p>

//             {/* Tags */}
//             <div className="flex flex-wrap gap-2 mt-4">
//               {dept.popular.map((tag) => (
//                 <span
//                   key={tag}
//                   className="px-3 py-1 text-xs rounded-lg bg-slate-100 text-slate-700"
//                 >
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             {/* Browse Button */}
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               className="mt-5 px-4 py-2 bg-indigo-600 text-white rounded-lg w-full font-semibold"
//             >
//               Browse →
//             </motion.button>
//           </motion.div>
//         ))}
//       </div>

//     </main>
//   );
// }



// import React from "react";
// import { departments } from "../data/departments";
// import { motion } from "framer-motion";

// export default function Departments() {
//   return (
//     <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 px-6 py-20">

//       {/* HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.45 }}
//         className="max-w-6xl mx-auto mb-16 text-white"
//       >
//         <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
//           Browse by Department
//         </h1>
//         <p className="mt-3 text-indigo-100 text-lg max-w-2xl leading-relaxed">
//           Explore semesters, subjects and previous year question papers
//           department-wise.
//         </p>
//       </motion.div>

//       {/* STATS */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//         className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-18"
//       >
//         {[
//           {
//             label: "Departments",
//             value: departments.length,
//           },
//           {
//             label: "Total Papers",
//             value: departments.reduce((s, d) => s + d.papersCount, 0),
//           },
//           {
//             label: "Subjects",
//             value: departments.reduce(
//               (c, d) => c + Object.values(d.semesters).flat().length,
//               0
//             ),
//           },
//           {
//             label: "Semesters",
//             value: "1–8",
//           },
//         ].map((stat, i) => (
//           <motion.div
//             key={i}
//             variants={{
//               hidden: { opacity: 0, y: 16 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             className="
//               rounded-2xl p-6
//               bg-white/95 backdrop-blur
//               shadow-lg
//             "
//           >
//             <p className="text-sm text-slate-500">{stat.label}</p>
//             <p className="text-4xl font-extrabold text-indigo-600 mt-1">
//               {stat.value}
//             </p>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* DEPARTMENT CARDS */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.12 } },
//         }}
//         className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
//       >
//         {departments.map((dept) => (
//           <motion.div
//             key={dept.code}
//             variants={{
//               hidden: { opacity: 0, y: 28 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             transition={{ duration: 0.4 }}
//             className="
//               group relative
//               bg-white rounded-2xl p-6
//               shadow-xl transition
//               hover:-translate-y-1 hover:shadow-2xl
//             "
//           >
//             {/* Accent strip */}
//             <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500" />

//             {/* Header */}
//             <div className="flex items-start gap-4 mb-4 mt-2">
//               <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 font-bold">
//                 {dept.code}
//               </div>

//               <div>
//                 <h2 className="text-lg font-bold text-slate-900">
//                   {dept.name}
//                 </h2>
//                 <p className="text-sm text-slate-600 leading-relaxed">
//                   {dept.description}
//                 </p>
//               </div>
//             </div>

//             {/* Papers count */}
//             <p className="font-semibold text-slate-900 mt-2">
//               {dept.papersCount}{" "}
//               <span className="text-slate-500 font-normal">
//                 Question Papers
//               </span>
//             </p>

//             {/* Tags */}
//             <div className="flex flex-wrap gap-2 mt-4">
//               {dept.popular.map((tag) => (
//                 <span
//                   key={tag}
//                   className="px-3 py-1 text-xs rounded-lg bg-slate-100 text-slate-700 border"
//                 >
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             {/* CTA */}
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               className="
//                 mt-6 w-full py-2.5 rounded-xl
//                 bg-indigo-600 text-white
//                 font-semibold
//                 hover:bg-indigo-700 transition
//               "
//             >
//               Browse →  
//             </motion.button>
//           </motion.div>
//         ))}
//       </motion.div>
//     </main>
//   );
// }



import React from "react";
import { departments } from "../data/departments";
import { motion } from "framer-motion";
import DepartmentCard from "../components/DepartmentCard";

export default function Departments() {
  return (
    <main className="mk-page-shell px-6 py-20">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-6xl mx-auto mb-16 text-slate-900 dark:text-white"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Browse by Department
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
          Explore semesters, subjects and previous year question papers
          department-wise.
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
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
      >
        {[
          { label: "Departments", value: departments.length },
          {
            label: "Total Papers",
            value: departments.reduce((s, d) => s + d.papersCount, 0),
          },
          {
            label: "Subjects",
            value: departments.reduce(
              (c, d) => c + Object.values(d.semesters).flat().length,
              0
            ),
          },
          { label: "Semesters", value: "1–8" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mk-card mk-card-hover p-6"
          >
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="
              mt-1 text-4xl font-extrabold
              bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700
              bg-clip-text text-transparent
            ">
              {stat.value}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* DEPARTMENT CARDS */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {departments.map((dept) => (
          <motion.div
            key={dept.code}
            variants={{
              hidden: { opacity: 0, y: 28 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
          >
            <DepartmentCard dept={dept} />
          </motion.div>
        ))}
      </motion.div>
    </main>
  );
}
