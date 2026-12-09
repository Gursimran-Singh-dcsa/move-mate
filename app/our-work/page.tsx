import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CallUsButton } from "@/shared/components/callUsButton";
import { StoryHighlights } from "@/shared/components/storyHighlights";
import { BUSINESS } from "@/utils/business";
import { SITE_URL } from "@/utils/seoBlogs";
import {
  INSTAGRAM_URL,
  highlightGroups,
  trips,
  workOgImage,
  workPath,
  workPosts,
} from "@/utils/workPosts";

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const ogImage = workPosts.length
  ? {
      url: `${bp}${workOgImage(workPosts[0])}`,
      width: 1200,
      height: 630,
      alt: workPosts[0].alt,
      type: "image/jpeg",
    }
  : undefined;
const pageDescription =
  "See recent house, office and intercity moves by Move Mate Relocations NZ across Hamilton, Auckland, Mokau and beyond. Real jobs, real crews.";

// Gallery-level keywords: the locations of the jobs shown, plus the work in general.
const galleryKeywords = Array.from(
  new Set([
    "house removals photos",
    "furniture movers Waikato",
    "intercity movers New Zealand",
    ...trips.map((t) => t.keywords[0]),
    "Move Mate Relocations NZ",
  ]),
).slice(0, 12);

export const metadata: Metadata = {
  title: "Our Work: Real Moves Across NZ",
  description: pageDescription,
  keywords: galleryKeywords,
  alternates: { canonical: "/our-work/", languages: { "en-NZ": "/our-work/" } },
  // Keep the page out of search results until real jobs are added.
  robots: workPosts.length
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: true },
  openGraph: {
    title: "Our Work: Real Moves Across NZ | Move Mate Relocations NZ",
    description: pageDescription,
    url: "/our-work/",
    siteName: "Move Mate Relocations NZ",
    type: "website",
    locale: "en_NZ",
    ...(ogImage ? { images: [ogImage] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Work: Real Moves Across NZ | Move Mate Relocations NZ",
    description: pageDescription,
    ...(ogImage ? { images: [{ url: ogImage.url, alt: ogImage.alt }] } : {}),
  },
};

export default function OurWorkPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    inLanguage: "en-NZ",
    keywords: galleryKeywords.join(", "),
    isPartOf: { "@id": `${BUSINESS.url}#website` },
    publisher: { "@id": `${BUSINESS.url}#business` },
    name: "Our Work | Move Mate Relocations NZ",
    url: `${SITE_URL}${bp}/our-work/`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: workPosts.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}${bp}${workPath(p.slug)}`,
        name: p.title,
        image: `${SITE_URL}${bp}${p.image}`,
      })),
    },
  };

  return (
    <main className="bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-midnight-blue px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em]">
            <span className="rounded-full bg-white px-3 py-1 text-primary">Our Work</span>
          </p>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Real moves, real results
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            A look at recent house, office, warehouse and intercity moves by our
            crews across New Zealand.
          </p>
          <div className="mt-6">
            <CallUsButton position="our-work-hero" variant="light" />
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          {workPosts.length === 0 && (
            <p className="py-10 text-center text-gray-600">
              We&apos;re adding photos of our recent moves. Check back soon.
            </p>
          )}
          <h2 className="sr-only">Highlights</h2>
          <StoryHighlights highlights={highlightGroups} />

          {workPosts.length > 0 && (
            <h2 className="mt-8 text-lg font-extrabold text-midnight-blue">Recent jobs</h2>
          )}
          {/* Plain links: crawlable by Google, no JS needed. */}
          <ul className="mt-4 grid grid-cols-3 gap-1 sm:gap-3">
            {workPosts.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={workPath(p.slug)}
                  className="group relative block aspect-square overflow-hidden bg-gray-200 sm:rounded-xl"
                >
                  <Image
                    src={`${bp}${p.image}`}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 896px) 290px, 33vw"
                    priority={i < 3}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {p.video && (
                    <span
                      aria-label="Video"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-12 w-12 fill-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20"
                        aria-hidden="true"
                      >
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z" />
                      </svg>
                    </span>
                  )}
                  <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent p-2 text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 sm:text-sm">
                    ♥ {p.demoLikes} · {p.location}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/get-a-quote/" className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white">
              Get a quote
            </Link>
            <CallUsButton position="our-work-footer" variant="outline" className="py-2.5" />
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-gray-300 bg-white px-6 py-2.5 text-sm font-bold text-midnight-blue">
              Follow us on Instagram
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
