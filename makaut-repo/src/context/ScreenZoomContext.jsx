import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ScreenZoomContext } from "./screenZoomContext";

const STORAGE_KEY = "mk_screen_zoom_v1";
const DEFAULT_ZOOM = 1;
const MIN_ZOOM = 0.9;
const MAX_ZOOM = 1.15;
const STEP = 0.05;

function clampZoom(value) {
  if (!Number.isFinite(value)) return DEFAULT_ZOOM;
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
}

function normalizeZoom(value) {
  return Number(clampZoom(value).toFixed(3));
}

function readStoredZoom() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ZOOM;
    return normalizeZoom(Number(raw));
  } catch {
    return DEFAULT_ZOOM;
  }
}

export function ScreenZoomProvider({ children }) {
  const [screenZoom, setScreenZoom] = useState(readStoredZoom);

  useEffect(() => {
    const normalized = normalizeZoom(screenZoom);
    document.documentElement.style.setProperty("--app-screen-zoom", normalized);

    try {
      localStorage.setItem(STORAGE_KEY, String(normalized));
    } catch {
      // Storage may be disabled; keep the current session usable anyway.
    }
  }, [screenZoom]);

  const zoomIn = useCallback(() => {
    setScreenZoom((current) => normalizeZoom(current + STEP));
  }, []);

  const zoomOut = useCallback(() => {
    setScreenZoom((current) => normalizeZoom(current - STEP));
  }, []);

  const resetZoom = useCallback(() => {
    setScreenZoom(DEFAULT_ZOOM);
  }, []);

  const value = useMemo(() => {
    const percentage = Math.round(screenZoom * 100);

    return {
      screenZoom,
      percentage,
      canZoomIn: screenZoom < MAX_ZOOM,
      canZoomOut: screenZoom > MIN_ZOOM,
      isDefault: screenZoom === DEFAULT_ZOOM,
      zoomIn,
      zoomOut,
      resetZoom,
    };
  }, [screenZoom, zoomIn, zoomOut, resetZoom]);

  return (
    <ScreenZoomContext.Provider value={value}>
      {children}
    </ScreenZoomContext.Provider>
  );
}
