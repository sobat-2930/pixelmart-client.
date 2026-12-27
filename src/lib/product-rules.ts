import { FILE_TYPES } from "./explore";

export const ALLOWED_EXTENSIONS = FILE_TYPES.map((t) => t.toLowerCase());
export const MAX_FILE_MB = 100;
export const MAX_IMAGE_MB = 5;
export const MAX_PREVIEWS = 5;
export const MAX_TAGS = 10;

export function getExtension(filename: string): string {
  const parts = filename.split(".");
  return parts.length > 1 ? (parts.pop() as string).toLowerCase() : "";
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}