import fs from "node:fs";
import path from "node:path";

const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]);

/**
 * Returns the public URLs of all images in public/projects/<slug>/,
 * sorted by file name (01.png, 02.png, ...). Runs at build time.
 */
export function getScreenshots(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "projects", slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/projects/${slug}/${encodeURIComponent(f)}`);
}
