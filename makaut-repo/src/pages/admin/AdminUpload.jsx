import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../utils/api";
import { HiCloudUpload, HiLogout, HiTrash, HiDocumentText, HiSun, HiMoon } from "react-icons/hi";
import { motion } from "framer-motion";

export default function AdminUploadPortal() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());
  const [examType, setExamType] = useState("End Sem");
  
  // Progress & States
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Theme support
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Manage Paper List for Deletion
  const [papers, setPapers] = useState([]);
  const [fetchingPapers, setFetchingPapers] = useState(false);

  const fetchPapersList = async () => {
    try {
      setFetchingPapers(true);
      const data = await api.getPapers();
      setPapers(data);
    } catch (err) {
      console.error("Failed to load papers list", err);
    } finally {
      setFetchingPapers(false);
    }
  };

  useEffect(() => {
    fetchPapersList();
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type !== "application/pdf") {
      setError("Please select a valid PDF document file.");
      setFile(null);
      return;
    }
    setError("");
    setFile(selected);
  };

  const handleReset = () => {
    setFile(null);
    setTitle("");
    setSubjectCode("");
    setSubjectName("");
    setDepartment("");
    setSemester("");
    setYear(new Date().getFullYear());
    setExamType("End Sem");
    setError("");
    setSuccess(false);
    setUploadProgress(0);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this paper?")) return;
    try {
      await api.deletePaper(id);
      fetchPapersList();
    } catch (err) {
      alert(err.message || "Failed to delete paper");
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    setError("");

    try {
      const formData = new FormData();
      formData.append("pdf", file);
      formData.append("title", title);
      formData.append("subjectCode", subjectCode);
      formData.append("subjectName", subjectName);
      formData.append("department", department.toUpperCase());
      formData.append("semester", semester);
      formData.append("year", year);
      formData.append("examType", examType);

      const token = localStorage.getItem("token");
      
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "http://localhost:5000/api/papers/upload");
      if (token) {
        xhr.setRequestHeader("Authorization", `Bearer ${token}`);
      }

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentComplete = Math.round((event.loaded / event.total) * 100);
          setUploadProgress(percentComplete);
        }
      };

      xhr.onload = () => {
        const responseData = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          setSuccess(true);
          fetchPapersList(); // Refresh table immediately
          setTimeout(() => {
            handleReset();
          }, 1500);
        } else {
          setError(responseData.msg || "Failed to upload paper");
        }
        setUploading(false);
      };

      xhr.onerror = () => {
        setError("Network error during file upload");
        setUploading(false);
      };

      xhr.send(formData);
    } catch (err) {
      setError(err.message || "Failed to upload question paper.");
      setUploading(false);
    }
  };

  return (
    <div className="mk-page-shell flex flex-col font-sans text-slate-900 dark:text-white">
      {/* Header Bar */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600/95 via-violet-600/95 to-purple-700/95 px-6 py-4 text-white shadow-xl shadow-indigo-900/10 backdrop-blur-md transition-colors duration-300 dark:bg-slate-900 dark:bg-none dark:shadow-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-extrabold tracking-tight text-white">
              MAKAUT Admin Portal
            </h1>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full border border-white/20 bg-white/15 text-indigo-50">
              Upload Panel
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-white/20 bg-white/12 text-white transition-colors hover:bg-white/20 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300"
              title="Toggle Theme"
            >
              {theme === "dark" ? <HiSun size={20} /> : <HiMoon size={20} />}
            </button>

            <button
              onClick={() => navigate("/")}
              className="text-xs font-semibold text-indigo-100 hover:text-white dark:text-slate-400 dark:hover:text-white transition"
            >
              Student site →
            </button>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-semibold bg-red-600/10 text-red-600 dark:bg-red-600/20 dark:text-red-400 hover:bg-red-600 hover:text-white transition-all"
            >
              <HiLogout size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-6xl w-full mx-auto px-6 py-10 space-y-12">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Upload Question Paper</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Publish new PDF paper into the repository catalog</p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-600/10 border border-red-500/30 text-red-600 dark:text-red-200 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="p-4 rounded-xl bg-emerald-600/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-200 text-sm text-center font-bold">
            ✓ Question Paper Uploaded Successfully! Ready for next upload.
          </div>
        )}

        <form onSubmit={handleUpload} className="mk-card overflow-hidden animate-fadeIn">
          <div className="border-b border-indigo-100 bg-gradient-to-r from-indigo-50/90 via-white/80 to-violet-50/90 px-5 py-4 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 sm:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">New Paper Details</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Upload the PDF and complete catalog metadata before publishing.</p>
              </div>
              <span className="w-fit rounded-full border border-indigo-100 bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-700 shadow-sm shadow-indigo-100/40 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300">
                Admin only
              </span>
            </div>
          </div>

          <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.4fr]">
            {/* File Picker */}
            <section className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/90 via-white/80 to-violet-50/80 p-5 shadow-inner shadow-indigo-100/40 dark:border-slate-800 dark:from-slate-950/70 dark:via-slate-900/70 dark:to-slate-950/70 dark:shadow-none">
              <div className="mb-5">
                <h4 className="text-sm font-extrabold uppercase tracking-wide text-slate-900 dark:text-white">PDF Upload</h4>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Choose the source file for this question paper.</p>
              </div>

              <div className="relative flex min-h-72 items-center justify-center rounded-2xl border-2 border-dashed border-indigo-200 bg-white/75 p-8 text-center transition hover:border-indigo-500 hover:bg-indigo-50/70 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={uploading}
                />
                <div className="pointer-events-none flex flex-col items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/25">
                    <HiCloudUpload size={34} />
                  </div>
                  <p className="mt-4 max-w-xs break-words text-sm font-bold text-slate-800 dark:text-slate-200">
                    {file ? file.name : "Click or drag to choose PDF file"}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">PDF documents up to 10MB</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <div className="rounded-xl border border-indigo-100 bg-white/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/60">PDF only</div>
                <div className="rounded-xl border border-indigo-100 bg-white/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/60">Fast upload</div>
              </div>
            </section>

            {/* Form details */}
            <section className="rounded-2xl border border-indigo-100 bg-white/70 p-5 shadow-lg shadow-indigo-100/30 dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
              <div className="mb-5">
                <h4 className="text-sm font-extrabold uppercase tracking-wide text-slate-900 dark:text-white">Catalog Metadata</h4>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">These details help students search, filter, and identify the paper quickly.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Paper Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Basics of Computing Semester I - 2022"
                  className="mk-field mt-1"
                  disabled={uploading}
                />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Subject Name</label>
                  <input
                    type="text"
                    required
                    value={subjectName}
                    onChange={(e) => setSubjectName(e.target.value)}
                    placeholder="e.g. Basics of Computing"
                    className="mk-field mt-1"
                    disabled={uploading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Subject Code</label>
                  <input
                    type="text"
                    required
                    value={subjectCode}
                    onChange={(e) => setSubjectCode(e.target.value)}
                    placeholder="e.g. CSE102"
                    className="mk-field mt-1"
                    disabled={uploading}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Department</label>
                  <input
                    type="text"
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. CSE or CSBS"
                    className="mk-field mt-1"
                    disabled={uploading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Semester</label>
                  <input
                    type="number"
                    min="1"
                    max="8"
                    required
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    placeholder="e.g. 1"
                    className="mk-field mt-1"
                    disabled={uploading}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Exam Year</label>
                  <input
                    type="number"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="mk-field mt-1"
                    disabled={uploading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Exam Type</label>
                  <select
                    value={examType}
                    onChange={(e) => setExamType(e.target.value)}
                    className="mk-field mt-1"
                    disabled={uploading}
                  >
                    <option value="Mid Sem">Mid Sem</option>
                    <option value="End Sem">End Sem</option>
                    <option value="Supplementary">Supplementary</option>
                  </select>
                </div>
              </div>
            </section>
          </div>

          {/* Progress Bar */}
          {uploading && (
            <div className="mx-5 space-y-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60 sm:mx-8">
              <div className="flex items-center justify-between text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                <span>Uploading paper...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full h-2 rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-col justify-end gap-3 border-t border-indigo-100 bg-indigo-50/60 px-5 py-5 dark:border-slate-800/60 dark:bg-slate-900/60 sm:flex-row sm:px-8">
            <button
              type="button"
              onClick={handleReset}
              className="mk-secondary-button"
              disabled={uploading}
            >
              Reset Form
            </button>
            <button
              type="submit"
              className="mk-primary-button"
              disabled={uploading}
            >
              Upload Paper
            </button>
          </div>
        </form>

        {/* Dynamic Paper Catalog Deletion Panel */}
        <div className="mk-card p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">Paper Catalog Directory</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Review uploads or delete papers directly</p>
            </div>
            
            {/* Catalog Local Search bar */}
            <input
              type="text"
              placeholder="Filter by title/code..."
              onChange={(e) => {
                const term = e.target.value.toLowerCase();
                const items = document.querySelectorAll(".catalog-card");
                items.forEach((item) => {
                  const text = item.getAttribute("data-search").toLowerCase();
                  if (text.includes(term)) {
                    item.classList.remove("hidden");
                  } else {
                    item.classList.add("hidden");
                  }
                });
              }}
              className="mk-field w-full sm:w-64"
            />
          </div>

          {fetchingPapers ? (
            <div className="mk-soft-state text-center text-slate-500 animate-pulse font-semibold">
              Fetching paper lists...
            </div>
          ) : papers.length === 0 ? (
            <div className="mk-soft-state text-center text-slate-500 dark:text-slate-400">
              No question papers listed in database.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {papers.map((paper) => (
                <div
                  key={paper._id}
                  data-search={`${paper.title} ${paper.subjectCode} ${paper.subjectName}`}
                  className="catalog-card rounded-2xl border border-indigo-100 bg-white/75 p-5 shadow-md shadow-indigo-100/40 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-200/50 dark:border-slate-800/80 dark:bg-slate-950/40 dark:shadow-none dark:hover:border-slate-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
                        {paper.department}
                      </span>
                      <span className="text-xs text-slate-500">Sem {paper.semester} • {paper.year}</span>
                    </div>
                    
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{paper.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">{paper.subjectCode} - {paper.subjectName}</p>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-2">Exam: {paper.examType}</span>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-3 border-t border-indigo-100 dark:border-slate-900">
                    <a
                      href={paper.pdfUrl.startsWith("http") ? paper.pdfUrl : `http://localhost:5000${paper.pdfUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-indigo-600 dark:text-slate-400 hover:text-indigo-800 dark:hover:text-white flex items-center gap-1.5 hover:underline"
                    >
                      <HiDocumentText size={16} /> Open PDF
                    </a>
                    
                    <button
                      onClick={() => handleDelete(paper._id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-600/10 text-red-600 dark:bg-red-600/10 dark:text-red-400 hover:bg-red-600 hover:text-white transition duration-200"
                    >
                      <HiTrash size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
