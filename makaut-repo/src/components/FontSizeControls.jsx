import React from "react";
import { useFontSize } from "../hooks/useFontSize";

export default function FontSizeControls({ className = "", compact = false }) {
  const {
    percentage,
    canIncrease,
    canDecrease,
    isDefault,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
  } = useFontSize();

  const buttonBase =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-indigo-100 bg-white/85 px-2 text-sm font-semibold text-indigo-700 shadow-sm shadow-indigo-100/50 transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:shadow-none dark:hover:bg-slate-700";

  return (
    <div
      className={`flex items-center gap-2 text-slate-700 dark:text-slate-200 ${className}`}
      role="group"
      aria-label="Font size controls"
    >
      {!compact && (
        <span className="text-xs font-semibold text-current">Text</span>
      )}

      <button
        type="button"
        onClick={decreaseFontSize}
        disabled={!canDecrease}
        className={buttonBase}
        aria-label="Decrease font size"
        title="Decrease font size"
      >
        A-
      </button>

      <output
        className="min-w-12 text-center text-xs font-semibold text-current"
        aria-live="polite"
        aria-label={`Current font size ${percentage} percent`}
      >
        {percentage}%
      </output>

      <button
        type="button"
        onClick={increaseFontSize}
        disabled={!canIncrease}
        className={buttonBase}
        aria-label="Increase font size"
        title="Increase font size"
      >
        A+
      </button>

      <button
        type="button"
        onClick={resetFontSize}
        disabled={isDefault}
        className={`${buttonBase} min-w-14 px-3`}
        aria-label="Reset font size"
        title="Reset font size"
      >
        Reset
      </button>
    </div>
  );
}
