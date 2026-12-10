import { newestWorkDate, siteBase, xmlResponse } from "@/utils/sitemap";
import { workMetaDescription, workPath, workPosts } from "@/utils/workPosts";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Page sitemap with <image:image> entries so Google Images discovers each photo.
export function GET() {
  const base = siteBase();
  const urls = [
    ...(workPosts.length
      ? [`  <url>\n    <loc>${base}/our-work/</loc>\n    <lastmod>${newestWorkDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`]
      : []),
    ...workPosts.map(
      (p) =>
        `  <url>\n    <loc>${base}${workPath(p.slug)}</loc>\n    <lastmod>${p.date}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n    <image:image>\n      <image:loc>${base}${p.image}</image:loc>\n      <image:title>${esc(p.title)}</image:title>\n      <image:caption>${esc(p.alt)}</image:caption>\n    </image:image>${
          p.video
            ? `\n    <video:video>\n      <video:thumbnail_loc>${base}${p.image}</video:thumbnail_loc>\n      <video:title>${esc(p.shortTitle)}</video:title>\n      <video:description>${esc(workMetaDescription(p))}</video:description>\n      <video:content_loc>${base}${p.video.src}</video:content_loc>\n      <video:duration>${Math.max(1, Math.round(p.video.durationSec))}</video:duration>\n      <video:publication_date>${p.date}</video:publication_date>\n    </video:video>`
            : ""
        }\n  </url>`,
    ),
  ].join("\n");
  return xmlResponse(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls}\n</urlset>\n`,
  );
}
