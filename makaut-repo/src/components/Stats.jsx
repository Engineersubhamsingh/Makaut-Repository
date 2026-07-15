// // src/components/Stats.jsx
// import React, { useEffect, useRef, useState } from "react";
// import { AiFillFileText, AiOutlinePieChart } from "react-icons/ai";
// import { FiUsers } from "react-icons/fi";
// import { RiShieldCheckFill } from "react-icons/ri";
// import { useNavigate } from "react-router-dom";

// function useCountUp(target, duration = 1200, startWhen = true) {
//   const [value, setValue] = useState(0);
//   const startRef = useRef(null);

//   useEffect(() => {
//     if (!startWhen) return;
//     let start = null;
//     const t = Number(target);
//     function step(timestamp) {
//       if (!start) start = timestamp;
//       const elapsed = timestamp - start;
//       const progress = Math.min(elapsed / duration, 1);
//       const current = Math.floor(progress * t);
//       setValue(current);
//       if (progress < 1) requestAnimationFrame(step);
//       else setValue(t);
//     }
//     startRef.current = requestAnimationFrame(step);
//     return () => cancelAnimationFrame(startRef.current);
//   }, [target, duration, startWhen]);

//   return value;
// }

// export default function Stats() {
//   const navigate = useNavigate();
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const node = ref.current;
//     if (!node) return;
//     const io = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting) {
//           setVisible(true);
//           io.disconnect();
//         }
//       },
//       { threshold: 0.3 }
//     );
//     io.observe(node);
//     return () => io.disconnect();
//   }, []);

//   const items = [
//     {
//       id: 1,
//       Icon: AiFillFileText,
//       number: 150,
//       label: "Question Papers",
//       sub: "Previous year papers across semesters",
//       accent: "bg-indigo-50",
//       iconColor: "text-indigo-600",
//     },
//     {
//       id: 2,
//       Icon: AiOutlinePieChart,
//       number: 10,
//       label: "Departments",
//       sub: "CSE, ECE, IT, ME & more",
//       accent: "bg-emerald-50",
//       iconColor: "text-emerald-500",
//     },
//     {
//       id: 3,
//       Icon: FiUsers,
//       number: 4523,
//       label: "Students",
//       sub: "Active learners using the repo",
//       accent: "bg-amber-50",
//       iconColor: "text-amber-500",
//     },
//     {
//       id: 4,
//       Icon: RiShieldCheckFill,
//       number: 98,
//       label: "Verified Papers",
//       sub: "Admin-verified uploads",
//       accent: "bg-pink-50",
//       iconColor: "text-pink-500",
//       isPercent: true,
//     },
//   ];

//   return (
//     <section
//       ref={ref}
//       className="
//         py-12 
//         bg-[radial-gradient(circle_at_top,_#eef2ff_0%,_white_70%)]
//       "
//     >
//       <div className="max-w-7xl mx-auto px-6">
        
//         <div className="text-center mb-10">
//           <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900">
//             Trusted by students across the university
//           </h3>
//           <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto">
//             Verified and organized papers, helping students study smarter and score higher.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {items.map((it) => {
//             const AnimatedNumber = () => {
//               const val = useCountUp(it.number, 1200, visible);
//               return (
//                 <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">
//                   {it.isPercent ? `${val}%` : val.toLocaleString()}
//                 </span>
//               );
//             };

//             return (
//               <div
//                 key={it.id}
//                 className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition"
//               >
//                 <div className="flex items-start gap-4">
//                   <div className={`p-3 rounded-lg ${it.accent} inline-flex items-center justify-center`}>
//                     <it.Icon className={`w-6 h-6 ${it.iconColor}`} />
//                   </div>

//                   <div className="flex-1">
//                     <AnimatedNumber />
//                     <div className="text-xs text-slate-500 mt-1">{it.label}</div>
//                     <p className="mt-2 text-sm text-slate-600">{it.sub}</p>

//                     <button
//                       onClick={() => navigate("/browse")}
//                       className="mt-4 inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline"
//                     >
//                       Explore
//                       <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24">
//                         <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" />
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//       </div>
//     </section>
//   );
// }


// src/components/Stats.jsx
// import React, { useEffect, useRef, useState } from "react";
// import { motion } from "framer-motion";
// import { AiFillFileText, AiOutlinePieChart } from "react-icons/ai";
// import { FiUsers } from "react-icons/fi";
// import { RiShieldCheckFill } from "react-icons/ri";
// import { useNavigate } from "react-router-dom";

// /* ---------- Count Up Hook ---------- */
// function useCountUp(target, duration = 1200, startWhen = true) {
//   const [value, setValue] = useState(0);
//   const rafRef = useRef(null);

//   useEffect(() => {
//     if (!startWhen) return;
//     let start = null;
//     const t = Number(target);

//     function step(ts) {
//       if (!start) start = ts;
//       const progress = Math.min((ts - start) / duration, 1);
//       setValue(Math.floor(progress * t));
//       if (progress < 1) rafRef.current = requestAnimationFrame(step);
//       else setValue(t);
//     }

//     rafRef.current = requestAnimationFrame(step);
//     return () => cancelAnimationFrame(rafRef.current);
//   }, [target, duration, startWhen]);

//   return value;
// }

// /* ---------- Component ---------- */
// export default function Stats() {
//   const navigate = useNavigate();
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const io = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           io.disconnect();
//         }
//       },
//       { threshold: 0.3 }
//     );
//     if (ref.current) io.observe(ref.current);
//     return () => io.disconnect();
//   }, []);

//   const items = [
//     {
//       id: 1,
//       Icon: AiFillFileText,
//       number: 150,
//       label: "Question Papers",
//       sub: "Previous year papers across semesters",
//       link: "/browse",
//     },
//     {
//       id: 2,
//       Icon: AiOutlinePieChart,
//       number: 10,
//       label: "Departments",
//       sub: "CSE, ECE, IT, ME & more",
//       link: "/departments",   // <-- IMPORTANT UPDATE
//     },
//     {
//       id: 3,
//       Icon: FiUsers,
//       number: 4523,
//       label: "Students",
//       sub: "Active learners using the repo",
//       link: "/browse",
//     },
//     {
//       id: 4,
//       Icon: RiShieldCheckFill,
//       number: 98,
//       label: "Verified Papers",
//       sub: "Admin-verified uploads",
//       isPercent: true,
//       link: "/browse",
//     },
//   ];
  

//   return (
//     <section
//       ref={ref}
//       className="py-20 bg-[#7B6FC4]"
//     >
//       <div className="max-w-7xl mx-auto px-6">

//         {/* HEADER */}
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-center mb-14"
//         >
//           <h3 className="text-2xl sm:text-3xl font-bold text-white">
//             Trusted by students across the university
//           </h3>
//           <p className="mt-3 text-white/80 max-w-2xl mx-auto">
//             Verified and organized papers, helping students study smarter and score higher.
//           </p>
//         </motion.div>

//         {/* STATS GRID */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {items.map((it, i) => {
//             const val = useCountUp(it.number, 1200, visible);

//             return (
//               <motion.div
//                 key={it.id}
//                 initial={{ opacity: 0, y: 32 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.1, duration: 0.45 }}
//                 whileHover={{
//                   y: -8,
//                   boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
//                 }}
//                 className="
//                   bg-white
//                   rounded-2xl
//                   p-6
//                   border-2 border-black
//                   transition-all duration-300
//                 "
//               >
//                 {/* Icon */}
//                 <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
//                   <it.Icon className="w-6 h-6" />
//                 </div>

//                 {/* Number */}
//                 <div className="text-3xl font-extrabold text-slate-800">
//                   {it.isPercent ? `${val}%` : val.toLocaleString()}
//                 </div>

//                 {/* Label */}
//                 <div className="mt-1 text-sm font-semibold text-slate-500">
//                   {it.label}
//                 </div>

//                 {/* Description */}
//                 <p className="mt-2 text-sm text-slate-600 leading-relaxed">
//                   {it.sub}
//                 </p>

//                 {/* CTA */}
//                 <button
//                  onClick={() => navigate(it.link)}

//                   className="
//                     mt-4 inline-flex items-center gap-2
//                     text-sm font-medium text-indigo-700
//                     hover:underline
//                   "
//                 >
//                   Explore
//                   <svg
//                     className="w-3 h-3"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       d="M5 12h14M13 5l7 7-7 7"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                 </button>
//               </motion.div>
//             );
//           })}
//         </div>

//       </div>
//     </section>
//   );
// }



import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AiFillFileText, AiOutlinePieChart } from "react-icons/ai";
import { FiUsers } from "react-icons/fi";
import { RiShieldCheckFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

/* ---------- EASING ---------- */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/* ---------- COUNT UP HOOK ---------- */
function useCountUp(target, duration = 1500, startWhen = false) {
  const [value, setValue] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (!startWhen) return;

    let startTime = null;
    const end = Number(target);

    function animate(time) {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);

      setValue(Math.floor(eased * end));

      if (progress < 1) {
        raf.current = requestAnimationFrame(animate);
      } else {
        setValue(end);
      }
    }

    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, startWhen]);

  return value;
}

/* ---------- COMPONENT ---------- */
import { useTranslation } from "react-i18next";

export default function Stats() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  /* Intersection Observer */
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const items = [
    {
      id: 1,
      Icon: AiFillFileText,
      number: 150,
      label: t("stats.papers"),
      sub: t("stats.subtitle"),
      link: "/browse",
    },
    {
      id: 2,
      Icon: AiOutlinePieChart,
      number: 10,
      label: t("stats.departments"),
      sub: "CSE, CSBS & more",
      link: "/departments",
    },
    {
      id: 3,
      Icon: FiUsers,
      number: 4523,
      label: "Students",
      sub: "Active learners using the repository",
      link: "/browse",
    },
    {
      id: 4,
      Icon: RiShieldCheckFill,
      number: 98,
      label: "Verified Papers",
      sub: "Admin verified content",
      isPercent: true,
      link: "/browse",
    },
  ];

  return (
    <section ref={ref} className="relative py-20 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 dark:bg-slate-900 dark:bg-none overflow-hidden transition-colors duration-300">
      {/* Floating decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-64 h-64 bg-purple-300/15 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            {t("stats.title")}
          </h3>
          <p className="mt-3 text-white/80 max-w-2xl mx-auto">
            {t("stats.subtitle")}
          </p>
        </motion.div>

        {/* STATS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((it, i) => {
            const val = useCountUp(it.number, 1500, visible);

            return (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                }}
                className="
                  bg-white/95 backdrop-blur-sm dark:bg-slate-800
                  rounded-2xl
                  p-6
                  border border-white/60 dark:border-slate-700/50
                  shadow-lg hover:shadow-xl
                  transition-all duration-300
                "
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 flex items-center justify-center mb-4">
                  <it.Icon className="w-6 h-6" />
                </div>

                {/* Number */}
                <div className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
                  {it.isPercent ? `${val}%` : val.toLocaleString()}
                </div>

                {/* Label */}
                <div className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {it.label}
                </div>

                {/* Description */}
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {it.sub}
                </p>

                {/* CTA */}
                <button
                  onClick={() => navigate(it.link)}
                  className="
                    mt-4 inline-flex items-center gap-2
                    text-sm font-medium text-indigo-700 dark:text-indigo-400
                    hover:underline cursor-pointer
                  "
                >
                  {t("common.search")}
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
