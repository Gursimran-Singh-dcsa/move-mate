import {
  newestBlogDate,
  newestContentDate,
  newestWorkDate,
  sitemapIndex,
  xmlResponse,
} from "@/utils/sitemap";

export const dynamic = "force-static";

// Each child sitemap's date is the newest real content date inside it.
export function GET() {
  return xmlResponse(
    sitemapIndex([
      { path: "/sitemap-pages.xml", lastmod: newestContentDate },
      { path: "/sitemap-blog.xml", lastmod: newestBlogDate },
      { path: "/sitemap-work.xml", lastmod: newestWorkDate },
    ]),
  );
}
