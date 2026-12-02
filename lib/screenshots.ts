import fs from "node:fs";
import path from "node:path";

const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]);

export type Screenshot = { src: string; label: string };

/**
 * Returns all images in public/projects/<slug>/, sorted by file name.
 * Name files like "02-meter-reading.png": the number sets the order and the
 * rest becomes the image description ("meter reading"). Runs at build time.
 */
export function getScreenshots(slug: string): Screenshot[] {
  const dir = path.join(process.cwd(), "public", "projects", slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => ({
      src: `/projects/${slug}/${encodeURIComponent(f)}`,
      label: path
        .basename(f, path.extname(f))
        .replace(/^\d+[-_ ]*/, "")
        .replace(/[-_]+/g, " ")
        .trim(),
    }));
}
