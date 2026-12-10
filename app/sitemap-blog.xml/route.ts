import { blogPath, seoBlogs } from "@/utils/seoBlogs";
import {
  newestBlogDate,
  urlset,
  xmlResponse,
  type SitemapEntry,
} from "@/utils/sitemap";

export const dynamic = "force-static";

export function GET() {
  const entries: SitemapEntry[] = [
    { path: "/blog/", priority: 0.8, changefreq: "weekly", lastmod: newestBlogDate },
    ...seoBlogs.map((b) => ({
      path: blogPath(b.slug),
      priority: 0.7,
      changefreq: "monthly" as const,
      lastmod: b.updated ?? b.date,
    })),
  ];
  return xmlResponse(urlset(entries));
}
