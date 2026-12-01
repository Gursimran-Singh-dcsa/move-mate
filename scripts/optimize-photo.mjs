// Prepares one client photo for the website:
//   node scripts/optimize-photo.mjs <input> <slug-for-filename> [--blur left,top,width,height]
// -> public/work/<slug>.webp  (max 1200px wide, WebP q80, all metadata/GPS stripped)
// Use --blur to hide a number plate or similar. Coordinates are in pixels of the
// original photo (after rotation). Check the result by opening the output file.
import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";

const [input, slug, ...rest] = process.argv.slice(2);
if (!input || !slug || !existsSync(input)) {
  console.error("Usage: node scripts/optimize-photo.mjs <input> <slug> [--blur left,top,width,height]");
  process.exit(1);
}
const bi = rest.indexOf("--blur");
const region = bi >= 0 ? rest[bi + 1].split(",").map(Number) : null;

mkdirSync("public/work", { recursive: true });
let base = await sharp(input).rotate().toBuffer(); // apply EXIF rotation first
if (region) {
  const [left, top, width, height] = region;
  const patch = await sharp(base).extract({ left, top, width, height }).blur(30).toBuffer();
  base = await sharp(base).composite([{ input: patch, left, top }]).toBuffer();
}
const out = `public/work/${slug}.webp`;
const info = await sharp(base).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
console.log(`${out}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB${region ? "  (blurred region)" : ""}`);
