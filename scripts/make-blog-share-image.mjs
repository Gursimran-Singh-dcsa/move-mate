// Makes a branded 1200x630 social share image for a blog article:
// photo (right), dark brand panel with the headline (left), route line, logo.
//
//   node scripts/make-blog-share-image.mjs <out.jpg> <photo> "<line1>" "<line2>" \
//        "<from>" "<to>" "<facts line>" [photoTopOffset] [photoShiftX]
//
// Example (see docs/adding-work-photos.md): photo must be a plate-blurred file
// from public/work/. photoTopOffset = how many px to skip from the top of the
// photo after it is scaled to 1200px wide (default centres it). photoShiftX =
// slide the photo right by this many px (the left edge is filled with brand
// navy), to bring the subject out from under the headline panel.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [out, photo, line1, line2, from, to, facts, offsetArg, shiftArg] = process.argv.slice(2);
if (!out || !photo || !line1 || !line2 || !from || !to || !facts) {
  console.error('Usage: node scripts/make-blog-share-image.mjs <out.jpg> <photo> "<line1>" "<line2>" "<from>" "<to>" "<facts>" [photoTopOffset] [photoShiftX]');
  process.exit(1);
}
const W = 1200, H = 630;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const FONT = "Helvetica Neue, Helvetica, Arial, sans-serif";

// 1. photo, scaled to full width and cropped to the canvas height
const scaled = await sharp(photo).resize({ width: W }).toBuffer();
const { height: sh } = await sharp(scaled).metadata();
const top = Math.max(0, Math.min(sh - H, offsetArg !== undefined ? Number(offsetArg) : Math.round((sh - H) / 2)));
const shift = Math.max(0, Math.min(W - 200, Number(shiftArg ?? 0)));
const strip = await sharp(scaled).extract({ left: 0, top, width: W - shift, height: H }).toBuffer();
const bg = await sharp({ create: { width: W, height: H, channels: 3, background: "#0B1F3A" } })
  .composite([{ input: strip, left: shift, top: 0 }])
  .png()
  .toBuffer();

// 2. brand panel + text + route line (SVG)
const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0B1F3A" stop-opacity="0.97"/>
      <stop offset="0.5" stop-color="#0B1F3A" stop-opacity="0.86"/>
      <stop offset="1" stop-color="#0B1F3A" stop-opacity="0.18"/>
    </linearGradient>
  </defs>
  ${shift ? `<linearGradient id="seam" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#0B1F3A" stop-opacity="1"/><stop offset="1" stop-color="#0B1F3A" stop-opacity="0"/></linearGradient>
  <rect x="${shift}" y="0" width="260" height="${H}" fill="url(#seam)"/>` : ""}
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="0" y="0" width="14" height="${H}" fill="#1D4ED8"/>
  <text x="70" y="112" font-family="${FONT}" font-size="25" font-weight="700" letter-spacing="4" fill="#8DB8FF">MOVE MATE RELOCATIONS NZ</text>
  <text x="70" y="248" font-family="${FONT}" font-size="86" font-weight="800" fill="#FFFFFF">${esc(line1)}</text>
  <text x="70" y="342" font-family="${FONT}" font-size="86" font-weight="800" fill="#FFFFFF">${esc(line2)}</text>
  <text x="70" y="400" font-family="${FONT}" font-size="36" font-weight="500" fill="#DCE6F5">Movers &amp; removalists</text>
  <line x1="84" y1="478" x2="520" y2="478" stroke="#8DB8FF" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/>
  <circle cx="84" cy="478" r="13" fill="#FFFFFF"/>
  <circle cx="520" cy="478" r="13" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="5"/>
  <text x="70" y="526" font-family="${FONT}" font-size="27" font-weight="700" fill="#FFFFFF">${esc(from)}</text>
  <text x="534" y="526" text-anchor="end" font-family="${FONT}" font-size="27" font-weight="700" fill="#FFFFFF">${esc(to)}</text>
  <text x="70" y="576" font-family="${FONT}" font-size="23" fill="#B6C4DA">${esc(facts)}</text>
</svg>`;

// 3. logo badge, top right
const logo = await sharp("public/move_mate_relocations_square_logo.jpeg").resize(112, 112).toBuffer();
const badgeMask = Buffer.from(`<svg width="132" height="132"><rect width="132" height="132" rx="26" fill="#fff"/></svg>`);
const badge = await sharp(badgeMask).composite([{ input: logo, left: 10, top: 10 }]).png().toBuffer();

mkdirSync(dirname(out), { recursive: true });
const info = await sharp(bg)
  .composite([{ input: Buffer.from(svg), left: 0, top: 0 }, { input: badge, left: W - 132 - 44, top: 40 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(out);
console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
