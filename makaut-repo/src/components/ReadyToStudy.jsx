import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function ReadyToStudy() {
  const { t } = useTranslation();

  const steps = [
    t("ready.step1"),
    t("ready.step2"),
    t("ready.step3")
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 dark:bg-slate-900 overflow-hidden transition-colors duration-300">
      {/* Floating decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-white"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
            {t("ready.title")}
          </h2>

          <p className="mt-6 text-indigo-100 dark:text-slate-300 text-lg max-w-xl leading-relaxed">
            {t("ready.subtitle")}
          </p>

          {/* HOW IT WORKS */}
          <ul className="mt-10 space-y-4 text-indigo-100 dark:text-slate-300">
            {steps.map((text, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12 }}
                className="flex items-start gap-3"
              >
                <span className="mt-2 w-2.5 h-2.5 rounded-full bg-white dark:bg-indigo-400 shrink-0" />
                {text}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* RIGHT VIDEO SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full"
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 180 }}
            className="
              relative aspect-video
              rounded-3xl overflow-hidden
              bg-black
              border border-white/20 dark:border-slate-800
              shadow-2xl shadow-white/5 dark:shadow-none
              ring-1 ring-white/10 dark:ring-0
            "
          >
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/r4sgKrRL2Ys?list=PL1xHD4vteKYVpaIiy295pg6_SY5qznc77"
              title="How to use MAKAUT Repository"
              frameBorder="0"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>

          <p className="mt-4 text-sm text-indigo-100 dark:text-slate-400 text-center font-medium">
            {t("ready.videoTitle")}
          </p>
        </motion.div>

      </div>
    </section>
  );
}

