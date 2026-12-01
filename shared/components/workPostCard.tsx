import Image from "next/image";
import { PostActions } from "@/shared/components/postActions";
import Link from "next/link";
import { blogPath } from "@/utils/seoBlogs";
import { INSTAGRAM_URL, type WorkPost } from "@/utils/workPosts";

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Instagram-style post. Server-rendered HTML (crawlable); only the action row is client JS. */
export function WorkPostCard({ post, headingLevel = "h2" }: { post: WorkPost; headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  // "2026-11" = month only (exact day unknown); "2026-11-24" = full date.
  const monthOnly = post.date.length === 7;
  const date = new Date(`${post.date}${monthOnly ? "-01" : ""}T12:00:00`).toLocaleDateString(
    "en-NZ",
    monthOnly
      ? { month: "long", year: "numeric" }
      : { day: "numeric", month: "long", year: "numeric" },
  );
  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 px-4 py-3">
        <span className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-primary/40">
          <Image src={`${bp}/move_mate_relocations_square_logo.jpeg`} alt="Move Mate Relocations logo" fill sizes="40px" className="object-cover" />
        </span>
        <div className="leading-tight">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-midnight-blue">
            movematerelocationsnz
          </a>
          <p className="text-xs text-gray-500">📍 {post.location}</p>
        </div>
      </header>
      <div className="relative aspect-square w-full bg-gray-100">
        {post.video ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            controls
            playsInline
            loop
            muted
            preload="metadata"
            poster={`${bp}${post.image}`}
            aria-label={post.alt}
          >
            <source src={`${bp}${post.video.src}`} type="video/mp4" />
          </video>
        ) : (
          <Image src={`${bp}${post.image}`} alt={post.alt} fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover" />
        )}
      </div>
      <div className="space-y-3 px-4 py-4">
        <PostActions slug={post.slug} title={post.title} demoLikes={post.demoLikes} />
        <Heading className="text-base font-extrabold text-midnight-blue">{post.title}</Heading>
        <p className="text-sm leading-6 text-gray-700">{post.caption}</p>
        {post.blog && (
          <Link href={blogPath(post.blog)} className="block text-sm font-semibold text-primary hover:underline">
            Read the full story on our blog →
          </Link>
        )}
        <time dateTime={post.date} className="block text-xs uppercase tracking-wide text-gray-400">
          {date}
        </time>
      </div>
    </article>
  );
}
