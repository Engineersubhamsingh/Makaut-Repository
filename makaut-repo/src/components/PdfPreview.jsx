import React, { useEffect, useRef, useState } from "react";
import { Document, Page } from "react-pdf";
import { HiDocumentText, HiExclamationTriangle, HiEye } from "react-icons/hi2";

const MAX_PREVIEW_WIDTH = 720;
const MIN_PREVIEW_WIDTH = 240;

function getPreviewWidth(width) {
  if (!width) return 360;
  return Math.max(MIN_PREVIEW_WIDTH, Math.min(MAX_PREVIEW_WIDTH, width));
}

// Helper to absolute-ify file URLs
function getFullPdfUrl(file) {
  if (!file) return "";
  if (file.startsWith("http://") || file.startsWith("https://")) return file;
  if (file.startsWith("/uploads")) return `http://localhost:5000${file}`;
  return file;
}

export default function PdfPreview({
  file,
  title = "Paper preview",
  className = "",
}) {
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  const previewWidth = getPreviewWidth(containerWidth);
  const resolvedFile = getFullPdfUrl(file);

  return (
    <section
      ref={containerRef}
      className={`mk-card overflow-hidden ${className}`}
      aria-label={title}
    >
      <div className="flex items-center justify-between gap-4 border-b border-indigo-100 bg-indigo-50/70 px-5 py-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            First page preview
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
          PDF
        </span>
      </div>

      <PdfPreviewBody key={resolvedFile || "empty-preview"} file={resolvedFile} width={previewWidth} />
    </section>
  );
}

function PdfPreviewBody({ file, width }) {
  const [status, setStatus] = useState(file ? "loading" : "empty");
  const [useIframeFallback, setUseIframeFallback] = useState(false);

  const handleError = () => {
    // If react-pdf fails, trigger fallback to iframe preview
    if (!useIframeFallback) {
      setUseIframeFallback(true);
      setStatus("ready");
    } else {
      setStatus("error");
    }
  };

  return (
      <div className="relative flex min-h-[22rem] items-center justify-center bg-gradient-to-br from-indigo-50 via-violet-50 to-purple-100 p-4 dark:bg-slate-950 dark:bg-none sm:p-6">
      {status === "loading" && (
        <div
          className="absolute inset-4 z-10 flex flex-col items-center justify-center rounded-xl border border-indigo-100 bg-white/90 text-slate-600 shadow-xl shadow-indigo-100/40 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:shadow-none"
          role="status"
          aria-live="polite"
        >
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600 dark:border-slate-700 dark:border-t-indigo-300" />
          <p className="mt-4 text-sm font-medium">Loading preview...</p>
        </div>
      )}

      {status === "empty" && (
        <div className="flex max-w-sm flex-col items-center text-center text-slate-600 dark:text-slate-300">
          <HiDocumentText className="h-14 w-14 text-slate-400" />
          <h3 className="mt-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
            Preview unavailable
          </h3>
          <p className="mt-2 text-sm">
            This paper does not have a PDF file attached yet.
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="flex max-w-sm flex-col items-center text-center text-slate-600 dark:text-slate-300">
          <HiExclamationTriangle className="h-14 w-14 text-amber-500" />
          <h3 className="mt-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
            Could not load preview
          </h3>
          <p className="mt-2 text-sm">
            The PDF may be missing, moved, or temporarily unavailable.
          </p>
        </div>
      )}

      {file && status !== "error" && (
        <>
          {useIframeFallback ? (
            <div className="w-full h-[400px] border border-indigo-100 rounded-xl overflow-hidden bg-white shadow-xl shadow-indigo-100/40 dark:border-slate-800 dark:shadow-none">
              <iframe
                src={file}
                title="PDF Iframe Preview"
                className="w-full h-full"
                onError={handleError}
              />
            </div>
          ) : (
            <Document
              file={file}
              loading={null}
              error={null}
              onLoadError={handleError}
              externalLinkTarget="_blank"
            >
              <Page
                pageNumber={1}
                width={width}
                renderAnnotationLayer={false}
                renderTextLayer={false}
                loading={null}
                error={null}
                onRenderSuccess={() => setStatus("ready")}
                onRenderError={handleError}
              className="overflow-hidden rounded-xl bg-white shadow-xl shadow-indigo-100/40"
              />
            </Document>
          )}
        </>
      )}
    </div>
  );
}
