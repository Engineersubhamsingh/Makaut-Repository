import React from "react";
import { HiMagnifyingGlassMinus, HiMagnifyingGlassPlus } from "react-icons/hi2";
import { useScreenZoom } from "../hooks/useScreenZoom";

export default function ScreenZoomControls({ className = "", compact = false }) {
  const {
    percentage,
    canZoomIn,
    canZoomOut,
    isDefault,
    zoomIn,
    zoomOut,
    resetZoom,
  } = useScreenZoom();

  const buttonBase =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-indigo-100 bg-white/85 px-2 text-sm font-semibold text-indigo-700 shadow-sm shadow-indigo-100/50 transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:shadow-none dark:hover:bg-slate-700";

  return (
    <div
      className={`flex items-center gap-2 text-slate-700 dark:text-slate-200 ${className}`}
      role="group"
      aria-label="Screen zoom controls"
    >
      {!compact && (
        <span className="text-xs font-semibold text-current">Zoom</span>
      )}

      <button
        type="button"
        onClick={zoomOut}
        disabled={!canZoomOut}
        className={buttonBase}
        aria-label="Zoom out"
        title="Zoom out"
      >
        <HiMagnifyingGlassMinus className="h-4 w-4" aria-hidden="true" />
      </button>

      <output
        className="min-w-12 text-center text-xs font-semibold text-current"
        aria-live="polite"
        aria-label={`Current screen zoom ${percentage} percent`}
      >
        {percentage}%
      </output>

      <button
        type="button"
        onClick={zoomIn}
        disabled={!canZoomIn}
        className={buttonBase}
        aria-label="Zoom in"
        title="Zoom in"
      >
        <HiMagnifyingGlassPlus className="h-4 w-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={resetZoom}
        disabled={isDefault}
        className={`${buttonBase} min-w-14 px-3`}
        aria-label="Reset screen zoom"
        title="Reset screen zoom"
      >
        Reset
      </button>
    </div>
  );
}
