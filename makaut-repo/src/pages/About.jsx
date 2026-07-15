// import React from "react";

// export default function About() {
//   return (
//     <main className="max-w-6xl mx-auto px-6 py-12">
//       <h1 className="text-2xl font-semibold">About</h1>
//       <p className="mt-2 text-slate-600">
//         Learn more about the MAKAUT Repository project.
//       </p>
//     </main>
//   );
// }


// src/pages/About.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiTarget, FiBookOpen, FiFeather, FiLayers } from "react-icons/fi";

export default function About() {
  return (
    <main className="mk-page-shell min-h-screen px-6 py-16 transition-colors duration-300">

      {/* HEADER SECTION */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white">About MAKAUT Repository</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          A student-first platform designed using Human–Computer Interaction (HCI) principles—
          keeping learning simple, smooth, and stress-free.
        </p>
      </motion.div>

      {/* GLASS CARD MAIN CONTENT */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mk-card max-w-5xl mx-auto mt-12 p-10 rounded-3xl"
      >
        
        {/* OUR MISSION */}
        <section className="mb-10">
          <motion.h2
            whileHover={{ scale: 1.03 }}
            className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3"
          >
            <FiTarget className="text-indigo-600 dark:text-indigo-400" size={32} />
            Our Mission
          </motion.h2>

          <p className="text-slate-700 dark:text-slate-300 mt-3 leading-relaxed text-lg">
            To create a clean, intuitive, and accessible learning platform that helps MAKAUT students 
            discover previous year question papers instantly—without confusion or clutter.
          </p>
        </section>

        {/* HCI DESIGN PRINCIPLES */}
        <section className="mb-10">
          <motion.h2
            whileHover={{ scale: 1.03 }}
            className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3"
          >
            <FiLayers className="text-indigo-600 dark:text-indigo-400" size={32} />
            Built With HCI Principles
          </motion.h2>

          <ul className="grid md:grid-cols-2 gap-6 mt-6">
            {[
              {
                title: "Cognitive Load Reduction",
                desc: "Search, smart filters, clean typography—everything designed to keep your mind calm while studying.",
              },
              {
                title: "Consistency & Predictability",
                desc: "Same layout, same button styles, same navigation patterns so you never feel lost.",
              },
              {
                title: "Feedback & Visibility",
                desc: "Hover animations, loading states, and clear error messages keep you informed every moment.",
              },
              {
                title: "Accessibility for All",
                desc: "Readable fonts, mobile-friendly layout, zoomable PDF viewer, and high-contrast theme options.",
              },
            ].map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="mk-card mk-card-hover p-5 text-slate-800 dark:text-slate-200"
              >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* WHY WE BUILT THIS */}
        <section className="mb-10">
          <motion.h2
            whileHover={{ scale: 1.03 }}
            className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3"
          >
            <FiBookOpen className="text-indigo-600 dark:text-indigo-400" size={32} />
            Why We Built This?
          </motion.h2>

          <p className="text-slate-700 dark:text-slate-300 mt-3 leading-relaxed text-lg">
            Because MAKAUT students face real challenges—scattered PDFs, old WhatsApp forwards,
            confusing folders, and unreliable sources.  
            <br />
            This website organizes every paper department-wise, semester-wise, and subject-wise
            so you can study without frustration.
          </p>
        </section>

        {/* VISION */}
        <section>
          <motion.h2
            whileHover={{ scale: 1.03 }}
            className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3"
          >
            <FiFeather className="text-indigo-600 dark:text-indigo-400" size={32} />
            Our Long-Term Vision
          </motion.h2>

          <p className="text-slate-700 dark:text-slate-300 mt-3 leading-relaxed text-lg">
            This is just the beginning. We aim to build a complete learning ecosystem with:
          </p>

          <ul className="list-disc ml-6 mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>Student dashboards</li>
            <li>Bookmarked papers</li>
            <li>Faculty upload portal</li>
            <li>AI-based question trend analysis</li>
            <li>Integrated notes + PYQ references</li>
            <li>Subject-wise difficulty mapping</li>
          </ul>
        </section>
      </motion.div>

      {/* THANK YOU FOOTER */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-slate-500 dark:text-slate-400 mt-10 text-sm font-medium"
      >
        Designed with ❤️ using HCI principles — for MAKAUT students, by students.
      </motion.p>
    </main>
  );
}
