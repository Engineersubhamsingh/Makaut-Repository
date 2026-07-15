



import React, { useMemo, useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import PaperCard from "../components/PaperCard";
import { api } from "../utils/api";

const PAGE_SIZE = 4;

export default function Browse() {
  const { t } = useTranslation();
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("");
  const [semester, setSemester] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        setLoading(true);
        const data = await api.getPapers();
        setPapers(data);
      } catch (err) {
        console.error("Failed to load papers", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPapers();
  }, []);

  const departmentsList = useMemo(
    () => [...new Set(papers.map((p) => p.department))].filter(Boolean),
    [papers]
  );

  const semestersList = useMemo(
    () => [...new Set(papers.map((p) => p.semester))].sort((a, b) => a - b).filter(Boolean),
    [papers]
  );

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();

    return papers.filter((p) => {
      const matchesQ =
        !s ||
        (p.title + " " + p.subjectCode + " " + p.year)
          .toLowerCase()
          .includes(s);

      const matchesDept = !dept || dept === p.department;
      const matchesSem = !semester || String(p.semester) === String(semester);

      return matchesQ && matchesDept && matchesSem;
    });
  }, [papers, q, dept, semester]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading) {
    return (
      <div className="mk-page-shell min-h-screen flex items-center justify-center transition-colors duration-300">
        <div className="mk-soft-state px-8 py-5 text-indigo-600 dark:text-white text-xl font-bold animate-pulse">{t("common.loading")}</div>
      </div>
    );
  }

  return (
    <main className="mk-page-shell min-h-screen px-6 py-20 transition-colors duration-300">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {t("browse.title")}
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
          {t("browse.subtitle")}
        </p>
      </motion.div>

      {/* FILTERS */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="
          sticky top-6 z-20
          max-w-6xl mx-auto p-8 rounded-2xl
          mk-card
          text-slate-800 dark:text-white
        "
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* SEARCH */}
          <div className="md:col-span-2">
            <label className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("common.search")}
            </label>
            <div className="mt-2 flex items-center gap-3 px-4 py-3 mk-field text-slate-800 dark:text-white">
              <FiSearch className="text-lg text-slate-400" />
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder={t("browse.placeholder")}
                className="w-full bg-transparent outline-none placeholder-slate-400 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* DEPARTMENT */}
          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("common.department")}
            </label>
            <select
              value={dept}
              onChange={(e) => {
                setDept(e.target.value);
                setPage(1);
              }}
              className="mt-2 w-full px-3 py-3 mk-field"
            >
              <option value="" className="text-slate-900 dark:bg-slate-800 dark:text-white">{t("browse.filterDept")}</option>
              {departmentsList.map((d) => (
                <option key={d} value={d} className="text-slate-900 dark:bg-slate-800 dark:text-white">
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* SEMESTER */}
          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("common.semester")}
            </label>
            <select
              value={semester}
              onChange={(e) => {
                setSemester(e.target.value);
                setPage(1);
              }}
              className="mt-2 w-full px-3 py-3 mk-field"
            >
              <option value="" className="text-slate-900 dark:bg-slate-800 dark:text-white">{t("browse.filterSem")}</option>
              {semestersList.map((s) => (
                <option key={s} value={s} className="text-slate-900 dark:bg-slate-800 dark:text-white">
                  {t("departmentDetail.semesterTitle")} {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>


      {/* RESULTS */}
      <div className="mt-12 max-w-5xl mx-auto space-y-6">
        {visible.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mk-soft-state text-center text-slate-500 dark:text-slate-400 text-lg py-16 px-6"
          >
            {t("browse.noPapers")}
          </motion.p>
        ) : (
          visible.map((p, i) => (
            <motion.div
              key={p._id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <PaperCard
                paper={{
                  id: p._id,
                  title: p.title,
                  subjectCode: p.subjectCode,
                  subjectName: p.subjectName,
                  department: p.department,
                  semester: p.semester,
                  year: p.year,
                  examType: p.examType,
                  url: p.pdfUrl
                }}
              />
            </motion.div>
          ))
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="mt-14 flex justify-center items-center gap-3 flex-wrap">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="mk-secondary-button px-5 py-2 disabled:opacity-40"
          >
            {t("common.previous")}
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-4 py-2 rounded-xl font-semibold transition cursor-pointer ${
                page === i + 1
                  ? "mk-primary-button text-white px-4 py-2"
                  : "mk-secondary-button px-4 py-2"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="mk-secondary-button px-5 py-2 disabled:opacity-40"
          >
            {t("common.next")}
          </button>
        </div>
      )}
    </main>
  );
}
