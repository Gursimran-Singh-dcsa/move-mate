import { SITE_URL, seoBlogs } from "@/utils/seoBlogs";
import { workPosts } from "@/utils/workPosts";

export type SitemapEntry = {
  path: string;
  priority: number;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  /**
   * Date the page really last changed (YYYY-MM-DD). Leave it out when unknown:
   * a missing date is better than a false one, because Google ignores the
   * lastmod of a sitemap whose dates are not trustworthy.
   */
  lastmod?: string;
};

const latest = (dates: Array<string | undefined>) =>
  dates.filter((d): d is string => Boolean(d)).sort().at(-1);

/** Newest real content dates, taken from the content itself (never the build time). */
export const newestBlogDate = latest(seoBlogs.map((b) => b.updated ?? b.date));
export const newestWorkDate = latest(workPosts.map((p) => p.date));
export const newestContentDate = latest([newestBlogDate, newestWorkDate]);

export const siteBase = () =>
  `${SITE_URL}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}`;

export const xmlResponse = (xml: string) =>
  new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });

export function urlset(entries: SitemapEntry[]) {
  const base = siteBase();
  const urls = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${base}${e.path}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ""}\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function sitemapIndex(files: Array<{ path: string; lastmod?: string }>) {
  const base = siteBase();
  const items = files
    .map(
      (f) =>
        `  <sitemap>\n    <loc>${base}${f.path}</loc>${f.lastmod ? `\n    <lastmod>${f.lastmod}</lastmod>` : ""}\n  </sitemap>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}
