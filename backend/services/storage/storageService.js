import {
  deleteFile,
  resolveFilePath,
  saveFile,
} from "./localStorageProvider.js";

export async function storePdf(file) {
  return saveFile({
    buffer: file.buffer,
    mimeType: file.mimetype,
    originalName: file.originalname,
    kind: "pdf",
  });
}

export async function storeThumbnail(file) {
  return saveFile({
    buffer: file.buffer,
    mimeType: file.mimetype,
    originalName: file.originalname,
    kind: "thumbnail",
  });
}

export { deleteFile, resolveFilePath };
