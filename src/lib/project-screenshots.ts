import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([".avif", ".jpg", ".jpeg", ".png", ".webp"]);

export function getProjectScreenshots(directoryName?: string): string[] {
  if (!directoryName) return [];
  if (!/^[a-z0-9-]+$/.test(directoryName)) {
    throw new Error(`Invalid project screenshot directory: ${directoryName}`);
  }

  const publicDirectory = path.join(process.cwd(), "public", "projects", directoryName);
  if (!existsSync(publicDirectory)) return [];

  return readdirSync(publicDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .sort((left, right) => left.name.localeCompare(right.name))
    .map((entry) => `/projects/${directoryName}/${entry.name}`);
}
