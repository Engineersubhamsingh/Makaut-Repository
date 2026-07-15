import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { FontSizeContext } from "./fontSizeContext";

const STORAGE_KEY = "mk_font_scale_v1";
const DEFAULT_SCALE = 1;
const MIN_SCALE = 0.875;
const MAX_SCALE = 1.25;
const STEP = 0.0625;

function clampScale(value) {
  if (!Number.isFinite(value)) return DEFAULT_SCALE;
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
}

function normalizeScale(value) {
  return Number(clampScale(value).toFixed(4));
}

function readStoredScale() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SCALE;
    return normalizeScale(Number(raw));
  } catch {
    return DEFAULT_SCALE;
  }
}

export function FontSizeProvider({ children }) {
  const [fontScale, setFontScale] = useState(readStoredScale);

  useEffect(() => {
    const normalized = normalizeScale(fontScale);
    document.documentElement.style.setProperty("--app-font-scale", normalized);

    try {
      localStorage.setItem(STORAGE_KEY, String(normalized));
    } catch {
      // Ignore storage failures so accessibility controls never break rendering.
    }
  }, [fontScale]);

  const increaseFontSize = useCallback(() => {
    setFontScale((current) => normalizeScale(current + STEP));
  }, []);

  const decreaseFontSize = useCallback(() => {
    setFontScale((current) => normalizeScale(current - STEP));
  }, []);

  const resetFontSize = useCallback(() => {
    setFontScale(DEFAULT_SCALE);
  }, []);

  const value = useMemo(() => {
    const percentage = Math.round(fontScale * 100);

    return {
      fontScale,
      percentage,
      canIncrease: fontScale < MAX_SCALE,
      canDecrease: fontScale > MIN_SCALE,
      isDefault: fontScale === DEFAULT_SCALE,
      increaseFontSize,
      decreaseFontSize,
      resetFontSize,
    };
  }, [fontScale, increaseFontSize, decreaseFontSize, resetFontSize]);

  return (
    <FontSizeContext.Provider value={value}>
      {children}
    </FontSizeContext.Provider>
  );
}
