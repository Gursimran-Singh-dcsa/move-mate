import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallUsButton } from "@/shared/components/callUsButton";
import { WorkPostCard } from "@/shared/components/workPostCard";
import { BUSINESS } from "@/utils/business";
import { SITE_URL } from "@/utils/seoBlogs";
import {
  workMetaDescription,
  workOgImage,
  tripOf,
  workKeywords,
  workPath,
  workPostBySlug,
  workPosts,
} from "@/utils/workPosts";

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function generateStaticParams() {
  return workPosts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(
  props: PageProps<"/our-work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = workPostBySlug.get(slug);
  if (!post) return { title: "Our Work" };
  const description = workMetaDescription(post);
  const keywords = workKeywords(post);
  const og = { url: `${bp}${workOgImage(post)}`, width: 1200, height: 630, alt: post.alt, type: "image/jpeg" };
  return {
    // `absolute` skips the site title template so the whole 60 characters are ours.
    title: { absolute: post.shortTitle },
    description,
    // Page-level keywords replace the site-wide generic list (which names towns this job never touched).
    keywords,
    alternates: {
      canonical: workPath(post.slug),
      languages: { "en-NZ": workPath(post.slug) },
    },
    // Allow large image previews and full snippets in Google results and Discover.
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: post.shortTitle,
      description,
      url: workPath(post.slug),
      siteName: "Move Mate Relocations NZ",
      type: "article",
      publishedTime: post.date,
      section: "Our Work",
      tags: keywords,
      authors: ["Move Mate Relocations NZ"],
      locale: "en_NZ",
      images: [og],
      ...(post.video
        ? {
            videos: [
              { url: `${SITE_URL}${bp}${post.video.src}`, type: "video/mp4", width: 576, height: 768 },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.shortTitle,
      description,
      images: [{ url: og.url, alt: post.alt }],
    },
  };
}

export default async function WorkPostPage(props: PageProps<"/our-work/[slug]">) {
  const { slug } = await props.params;
  const post = workPostBySlug.get(slug);
  if (!post) notFound();

  const url = `${SITE_URL}${bp}${workPath(post.slug)}`;
  const trip = tripOf(post);
  const keywords = workKeywords(post);
  const business = { "@id": `${BUSINESS.url}#business` };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: post.shortTitle,
        description: workMetaDescription(post),
        inLanguage: "en-NZ",
        datePublished: post.date,
        keywords: keywords.join(", "),
        isPartOf: { "@id": `${BUSINESS.url}#website` },
        publisher: business,
        about: { "@id": `${url}#service` },
        primaryImageOfPage: { "@id": `${url}#image` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        // Ties this job to the trip's places, so the business can surface for those locations.
        "@type": "Service",
        "@id": `${url}#service`,
        name: trip.serviceName ?? `${trip.label} removals`,
        serviceType: trip.serviceType,
        provider: business,
        areaServed: trip.areas.map((name) => ({ "@type": "Place", name })),
      },
      {
        "@type": "ImageObject",
        "@id": `${url}#image`,
        contentUrl: `${SITE_URL}${bp}${post.image}`,
        name: post.title,
        caption: post.alt,
        description: post.caption,
        keywords: keywords.join(", "),
        contentLocation: { "@type": "Place", name: post.location },
        uploadDate: post.date,
        creator: business,
        copyrightHolder: business,
        creditText: BUSINESS.name,
      },
      ...(post.video
        ? [
            {
              "@type": "VideoObject",
              "@id": `${url}#video`,
              name: post.title,
              description: post.caption,
              keywords: keywords.join(", "),
              thumbnailUrl: `${SITE_URL}${bp}${post.image}`,
              contentUrl: `${SITE_URL}${bp}${post.video.src}`,
              uploadDate: post.date,
              duration: `PT${Math.round(post.video.durationSec)}S`,
              creator: business,
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}${bp}/` },
          { "@type": "ListItem", position: 2, name: "Our Work", item: `${SITE_URL}${bp}/our-work/` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  // Same-trip posts first (most relevant), then the newest others.
  const more = workPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.trip === post.trip) - Number(a.trip === post.trip))
    .slice(0, 3);

  return (
    <main className="bg-gray-50 px-4 py-8 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
            <Link href="/our-work/" className="font-semibold text-primary">← Our Work</Link>
          </nav>
          <CallUsButton position="work-post-top" variant="solid" className="py-2" />
        </div>
        <WorkPostCard post={post} headingLevel="h1" />
        <div className="mt-6 rounded-2xl bg-midnight-blue p-6 text-center text-white">
          <p className="font-bold">Planning a move like this?</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <Link href="/get-a-quote/" className="inline-block rounded-full bg-white px-6 py-2.5 text-sm font-bold text-primary">
              Get a free quote
            </Link>
            <CallUsButton position="work-post-cta" variant="solid" className="border border-white/40" />
          </div>
        </div>
        <h2 className="mt-10 text-lg font-extrabold text-midnight-blue">More of our work</h2>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {more.map((p) => (
            <li key={p.slug}>
              <Link href={workPath(p.slug)} className="block rounded-lg bg-white p-2 text-xs font-semibold text-midnight-blue shadow-sm hover:text-primary">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
