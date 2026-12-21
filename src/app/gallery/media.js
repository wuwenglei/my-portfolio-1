import { readdirSync } from "node:fs";
import path from "node:path";

// One directory per date and location. Only the dated folders become albums.
const root = path.join(process.cwd(), "public", "gallery");
const datePattern = /^(\d{4}-\d{2}-\d{2})(?: (.+))?$/;
const photo = /\.(jpe?g|webp|png|avif)$/i;
const video = /\.(mp4|webm)$/i;

function album(folder) {
  const [, date, location] = folder.match(datePattern);
  const day = new Date(date + "T00:00:00Z");
  if (Number.isNaN(day.valueOf()) || day.toISOString().slice(0, 10) !== date) {
    throw new Error(`Invalid gallery date in "${folder}"`);
  }

  const files = readdirSync(path.join(root, folder), { withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const url = (name) => `/gallery/${encodeURIComponent(folder)}/${encodeURIComponent(name)}`;
  const items = files
    .filter((name) => (photo.test(name) || video.test(name)) && !/\.poster\.jpg$/i.test(name))
    .map((name) => {
      const stem = path.parse(name).name;
      const title = stem.replace(/^\d+[-_ ]+/, "").replaceAll("_", " ");
      const optional = (suffix) => files.includes(stem + suffix) ? url(stem + suffix) : undefined;
      return {
        src: url(name), title, isVideo: video.test(name),
        poster: optional(".poster.jpg"), captions: optional(".vtt"),
      };
    });
  return { date, location, items };
}

export const albums = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && datePattern.test(entry.name))
  .map((entry) => album(entry.name))
  .filter(({ items }) => items.length)
  .sort((a, b) => b.date.localeCompare(a.date) || (a.location || "").localeCompare(b.location || ""));

export const hasGallery = albums.length > 0;
