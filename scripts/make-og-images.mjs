// Generates 1200x630 JPEG share images (Open Graph / Twitter) for every photo
// in public/work/*.webp -> public/work/og/<name>.jpg. Run after adding photos:
//   node scripts/make-og-images.mjs
// Wide photos are cropped to fit; tall photos are shown whole, centred over a
// blurred copy of themselves so nothing important gets cut off in link previews.
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const dir = "public/work";
const out = join(dir, "og");
mkdirSync(out, { recursive: true });
const W = 1200, H = 630;

for (const f of readdirSync(dir).filter((f) => f.endsWith(".webp"))) {
  const src = join(dir, f);
  const { width, height } = await sharp(src).metadata();
  let img;
  if (width / height >= 1.6) {
    img = sharp(src).resize(W, H, { fit: "cover", position: sharp.strategy.attention });
  } else {
    const bg = await sharp(src).resize(W, H, { fit: "cover" }).blur(40).modulate({ brightness: 0.55 }).toBuffer();
    const fg = await sharp(src).resize({ height: H, fit: "inside" }).toBuffer();
    img = sharp(bg).composite([{ input: fg, gravity: "centre" }]);
  }
  const name = f.replace(/\.webp$/, ".jpg");
  const info = await img.jpeg({ quality: 82, mozjpeg: true }).toFile(join(out, name));
  console.log(name, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
}
