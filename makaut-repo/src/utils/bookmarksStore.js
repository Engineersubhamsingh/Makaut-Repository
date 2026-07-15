// src/utils/bookmarksStore.js

const KEY = "mk_bookmarks_v1";

export function getBookmarks() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Error reading bookmarks:", e);
    return [];
  }
}

export function saveBookmarks(bookmarks) {
  try {
    localStorage.setItem(KEY, JSON.stringify(bookmarks));
  } catch (e) {
    console.error("Error saving bookmarks:", e);
  }
}

export function toggleBookmark(paper) {
  const current = getBookmarks();
  const index = current.findIndex((b) => b.id === paper.id);

  if (index >= 0) {
    // Remove it
    const updated = current.filter((b) => b.id !== paper.id);
    saveBookmarks(updated);
    return false; // Not bookmarked anymore
  } else {
    // Add it (normalize fields if necessary)
    const normalizedPaper = {
      id: paper.id,
      title: paper.title || paper.name || "Untitled Paper",
      subjectCode: paper.subjectCode || paper.subject?.code || "",
      department: paper.department || paper.dept?.name || "",
      semester: String(paper.semester || ""),
      year: paper.year || "",
      url: paper.url || "",
    };
    saveBookmarks([...current, normalizedPaper]);
    return true; // Bookmarked now
  }
}

export function isBookmarked(id) {
  const current = getBookmarks();
  return current.some((b) => b.id === id);
}
