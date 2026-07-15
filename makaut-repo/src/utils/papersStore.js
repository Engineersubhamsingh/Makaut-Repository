// src/utils/papersStore.js
import { papers as MOCK } from "../data/mockPapers";

const KEY = "mk_papers_v1"; // key used in localStorage

export function loadPapers() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return MOCK.slice(); // return a copy of mock
    return JSON.parse(raw);
  } catch (e) {
    console.error("loadPapers error:", e);
    return MOCK.slice();
  }
}

export function savePapers(arr) {
  try {
    localStorage.setItem(KEY, JSON.stringify(arr));
  } catch (e) {
    console.error("savePapers error:", e);
  }
}
