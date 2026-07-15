// src/pages/AdminPortal.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAdmin } from "../utils/auth";
import { loadPapers, savePapers } from "../utils/papersStore";

export default function AdminPortal() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(null); // null=checking, false=no access, true=ok
  const [form, setForm] = useState({
    id: "",
    title: "",
    subjectCode: "",
    department: "",
    semester: "",
    year: new Date().getFullYear(),
    examType: "End Semester",
    keywords: "",
    verified: false,
    content: "",
  });

  useEffect(() => {
    setAllowed(isAdmin());
  }, []);

  if (allowed === null) return null;
  if (!allowed) return (
    <main className="mk-page-shell px-6 py-12">
      <div className="mk-soft-state mx-auto max-w-3xl text-center text-red-600 dark:text-red-300">Access denied. Admins only.</div>
    </main>
  );

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // simple validation
    if (!form.id || !form.title) return alert("Provide id and title");

    const current = loadPapers();
    const exists = current.find(p => p.id === form.id);
    if (exists) {
      if (!confirm("Paper with same id exists. Overwrite?")) return;
      const next = current.map(p => p.id === form.id ? { ...p, ...form, keywords: form.keywords.split(",").map(s=>s.trim()) } : p);
      savePapers(next);
    } else {
      const next = [{ ...form, keywords: form.keywords ? form.keywords.split(",").map(s=>s.trim()) : [], downloads:0 }, ...current];
      savePapers(next);
    }
    alert("Paper saved.");
    navigate("/browse");
  }

  return (
    <main className="mk-page-shell px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Institute Portal — Add Paper</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Create or update a paper entry for the repository.</p>
      </div>
      <form onSubmit={handleSubmit} className="mk-card mx-auto mt-8 max-w-3xl overflow-hidden">
        <div className="border-b border-indigo-100 bg-gradient-to-r from-indigo-50/90 via-white/80 to-violet-50/90 px-5 py-4 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Paper Metadata</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add the key identifiers students will use while searching.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
          <input name="id" value={form.id} onChange={handleChange} placeholder="Unique id (eg p10)" className="mk-field" />
          <input name="subjectCode" value={form.subjectCode} onChange={handleChange} placeholder="Subject Code (eg CS301)" className="mk-field" />
          <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="mk-field sm:col-span-2" />
          <input name="department" value={form.department} onChange={handleChange} placeholder="Department" className="mk-field" />
          <input name="semester" value={form.semester} onChange={handleChange} placeholder="Semester (eg 3)" className="mk-field" />
          <input name="year" type="number" value={form.year} onChange={handleChange} placeholder="Year" className="mk-field" />
          <select name="examType" value={form.examType} onChange={handleChange} className="mk-field">
            <option>End Semester</option>
            <option>Mid Semester</option>
            <option>Quiz</option>
          </select>
          <label className="flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200"><input name="verified" type="checkbox" checked={form.verified} onChange={handleChange} /> Verified</label>
        </div>

        <div className="px-5 pb-4">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Keywords (comma separated)</label>
          <input name="keywords" value={form.keywords} onChange={handleChange} className="mk-field mt-1" />
        </div>

        <div className="px-5 pb-5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Content (brief or link)</label>
          <textarea name="content" value={form.content} onChange={handleChange} rows={6} className="mk-field mt-1" />
        </div>

        <div className="flex flex-col gap-3 border-t border-indigo-100 bg-indigo-50/60 px-5 py-5 dark:border-slate-800 dark:bg-slate-900/60 sm:flex-row">
          <button type="submit" className="mk-primary-button">Save Paper</button>
          <button type="button" onClick={() => navigate("/browse")} className="mk-secondary-button">Cancel</button>
        </div>
      </form>
    </main>
  );
}
