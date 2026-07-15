import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

const BASE_UPLOAD_DIR =
  process.env.UPLOAD_DIR || path.resolve(process.cwd(), "uploads", "private");

const FOLDERS = {
  pdf: "papers",
  thumbnail: "thumbnails",
};

const EXTENSIONS = {
  "application/pdf": ".pdf",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

function folderFor(kind) {
  return FOLDERS[kind] || "misc";
}

export async function saveFile({ buffer, mimeType, originalName, kind }) {
  const folder = folderFor(kind);
  const extension = EXTENSIONS[mimeType] || path.extname(originalName).toLowerCase();
  const storageKey = `${folder}/${crypto.randomUUID()}${extension}`;
  const absolutePath = path.join(BASE_UPLOAD_DIR, storageKey);

  await fs.mkdir(path.dirname(absolutePath), { recursive: true });
  await fs.writeFile(absolutePath, buffer);

  return {
    storageKey,
    originalName,
    mimeType,
    size: buffer.length,
    checksum: crypto.createHash("sha256").update(buffer).digest("hex"),
  };
}

export function resolveFilePath(storageKey) {
  const normalized = path.normalize(storageKey);
  if (normalized.startsWith("..") || path.isAbsolute(normalized)) {
    throw new Error("Invalid storage key");
  }

  return path.join(BASE_UPLOAD_DIR, normalized);
}

export async function deleteFile(storageKey) {
  if (!storageKey) return;

  try {
    await fs.unlink(resolveFilePath(storageKey));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}
