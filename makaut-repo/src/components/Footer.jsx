import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-800 text-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 dark:text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          
          {/* Brand */}
          <div className="flex items-start gap-3 md:flex-1">
            <div className="w-11 h-11 rounded-2xl border border-white/20 bg-white/15 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-950/20">
              M
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">{t("navbar.title")}</h3>
              <p className="text-sm text-indigo-100/80 dark:text-slate-400 mt-1 max-w-xs">
                {t("footer.tagline")}
              </p>
            </div>
          </div>

          {/* Middle Section: Links */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-10">
            
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">{t("footer.navigate")}</h4>
              <ul className="space-y-2 text-sm text-indigo-100/80 dark:text-slate-400">
                <li><Link to="/" className="hover:text-white">{t("navbar.home")}</Link></li>
                <li><Link to="/browse" className="hover:text-white">{t("navbar.browse")}</Link></li>
                <li><Link to="/departments" className="hover:text-white">{t("navbar.departments")}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-2">{t("footer.portals")}</h4>
              <ul className="space-y-2 text-sm text-indigo-100/80 dark:text-slate-400">
                <li><Link to="/login?role=student" className="hover:text-white">{t("common.studentPortal")}</Link></li>
                <li><Link to="/login?role=admin" className="hover:text-white">{t("common.adminPortal")}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-2">{t("footer.support")}</h4>
              <ul className="space-y-2 text-sm text-indigo-100/80 dark:text-slate-400">
                <li><Link to="/contact" className="hover:text-white">{t("footer.contact")}</Link></li>
                <li><Link to="/privacy" className="hover:text-white">{t("footer.privacy")}</Link></li>
              </ul>
            </div>

          </div>

          {/* Right CTA */}
          <div className="flex flex-col items-start md:items-end gap-4 md:flex-1">
            <div className="flex gap-3">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-lg shadow-indigo-950/10 transition hover:bg-indigo-50 dark:bg-indigo-600 dark:text-white dark:hover:bg-indigo-500"
              >
                {t("navbar.signup")}
              </Link>

              <Link
                to="/browse"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15 dark:border-slate-500 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {t("footer.guestAccess")}
              </Link>
            </div>

            <p className="text-xs text-indigo-100/75 dark:text-slate-400">
              {t("footer.madeForStudents")}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-white/15 dark:border-slate-700" />

        {/* Bottom Row */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-indigo-100/60 dark:text-slate-500">
            © {new Date().getFullYear()} {t("footer.rightsReserved")}
          </p>

          <p className="text-sm text-indigo-100/60 dark:text-slate-500">
            {t("footer.designedWithCare")}
          </p>
        </div>
      </div>
    </footer>
  );
}
