import { useContext } from "react";
import { FontSizeContext } from "../context/fontSizeContext";

export function useFontSize() {
  const context = useContext(FontSizeContext);
  if (!context) {
    throw new Error("useFontSize must be used inside FontSizeProvider");
  }

  return context;
}
