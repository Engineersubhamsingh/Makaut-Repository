import { useContext } from "react";
import { ScreenZoomContext } from "../context/screenZoomContext";

export function useScreenZoom() {
  const context = useContext(ScreenZoomContext);
  if (!context) {
    throw new Error("useScreenZoom must be used inside ScreenZoomProvider");
  }

  return context;
}
