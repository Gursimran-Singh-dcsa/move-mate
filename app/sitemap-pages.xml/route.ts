import { serviceDetails, servicePath } from "@/utils/serviceDetails";
import {
  newestContentDate,
  urlset,
  xmlResponse,
  type SitemapEntry,
} from "@/utils/sitemap";

export const dynamic = "force-static";

// Only the homepage has a date we can state truthfully: it shows the newest
// highlights and articles. The other pages are left without a lastmod on
// purpose (add `lastmod: "YYYY-MM-DD"` to one when you really edit it).
const pages: SitemapEntry[] = [
  { path: "/", priority: 1, changefreq: "weekly", lastmod: newestContentDate },
  { path: "/services/", priority: 0.9, changefreq: "monthly" },
  ...serviceDetails.map((s) => ({
    path: servicePath(s.slug),
    priority: 0.8,
    changefreq: "monthly" as const,
    lastmod: s.updated,
  })),
  { path: "/get-a-quote/", priority: 0.9, changefreq: "monthly" },
  { path: "/about-us/", priority: 0.7, changefreq: "yearly" },
  { path: "/contact/", priority: 0.7, changefreq: "yearly" },
  { path: "/privacy-policy/", priority: 0.3, changefreq: "yearly" },
  { path: "/terms-and-conditions/", priority: 0.3, changefreq: "yearly" },
];

export function GET() {
  return xmlResponse(urlset(pages));
}
