import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="mk-page-shell min-h-[75vh] flex flex-col items-center justify-center px-6 py-24 text-center transition-colors duration-300">
      <h1 className="text-6xl font-extrabold text-slate-900 dark:text-white">404</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">Page not found.</p>
      <Link
        to="/"
        className="mk-primary-button mt-6 px-6 py-3"
      >
        Go Home
      </Link>
    </main>
  );
}
