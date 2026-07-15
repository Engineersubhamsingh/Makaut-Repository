import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getBookmarks, toggleBookmark } from "../utils/bookmarksStore";
import PaperCard from "../components/PaperCard";
import { HiBookmark } from "react-icons/hi";
import { useTranslation } from "react-i18next";

export default function LibraryPage() {
  const { t } = useTranslation();
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    setBookmarks(getBookmarks());
  }, []);

  function handleRemoveBookmark(paperId) {
    toggleBookmark({ id: paperId });
    setBookmarks(getBookmarks());
  }

  return (
    <main className="mk-page-shell min-h-screen px-6 py-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center md:text-left"
        >
          <h1 className="text-4xl font-extrabold tracking-tight flex items-center justify-center md:justify-start gap-3 text-slate-900 dark:text-white">
            <HiBookmark className="text-indigo-600 dark:text-indigo-400" />
            {t("library.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">
            {t("library.subtitle")}
          </p>
        </motion.div>

        {/* Bookmarked items list */}
        {bookmarks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mk-card text-center py-20 p-8"
          >
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">{t("library.title")}</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
              {t("library.empty")}
            </p>
            <Link
              to="/browse"
              className="mk-primary-button px-6 py-3 cursor-pointer"
            >
              {t("navbar.browse")}
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bookmarks.map((paper, i) => (
              <motion.div
                key={paper.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative"
              >
                {/* PaperCard component renders normally */}
                <PaperCard paper={paper} />

                {/* Overlaid remove button or handled inside PaperCard */}
                <button
                  onClick={() => handleRemoveBookmark(paper.id)}
                  className="absolute top-4 right-4 text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 font-semibold text-sm transition cursor-pointer"
                  title="Remove from saved library"
                >
                  {t("library.remove")}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
