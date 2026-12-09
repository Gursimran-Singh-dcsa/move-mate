"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { LikeButton } from "@/shared/components/likeButton";
import { triggerEvent } from "@/utils/gtm";
import type { TripId, WorkPost } from "@/utils/workPosts";

type Props = {
  /** Adds a final "View all" circle that links here (used on the homepage). */
  moreHref?: string;
  highlights: Array<{
    id: TripId;
    label: string;
    cover: string;
    posts: WorkPost[];
  }>;
};

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SLIDE_MS = 5000;
const slideMs = (p: WorkPost) =>
  p.video ? Math.round(p.video.durationSec * 1000) : SLIDE_MS;

/** Instagram "highlights" row + full-screen story viewer. */
export function StoryHighlights({ highlights, moreHref }: Props) {
  const [pos, setPos] = useState<{ h: number; s: number } | null>(null);

  const close = useCallback(() => setPos(null), []);
  const next = useCallback(() => {
    setPos((p) => {
      if (!p) return p;
      if (p.s < highlights[p.h].posts.length - 1) return { h: p.h, s: p.s + 1 };
      if (p.h < highlights.length - 1) return { h: p.h + 1, s: 0 };
      return null;
    });
  }, [highlights]);
  const prev = useCallback(() => {
    setPos((p) => {
      if (!p) return p;
      if (p.s > 0) return { h: p.h, s: p.s - 1 };
      if (p.h > 0) return { h: p.h - 1, s: 0 };
      return p;
    });
  }, []);

  // Auto-advance, keyboard controls, and page scroll lock while open.
  useEffect(() => {
    if (!pos) return;
    const t = setTimeout(next, slideMs(highlights[pos.h].posts[pos.s]));
    return () => clearTimeout(t);
  }, [pos, next, highlights]);

  useEffect(() => {
    if (!pos) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [pos, next, prev, close]);

  const current = pos ? highlights[pos.h] : null;
  const post = pos && current ? current.posts[pos.s] : null;

  return (
    <>
      <div className="flex items-start">
        <ul
          className="flex min-w-0 flex-1 gap-4 overflow-x-auto px-1 pb-2 sm:gap-6"
          aria-label="Highlights"
        >
          {highlights.map((h, i) => (
            <li key={h.id} className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setPos({ h: i, s: 0 });
                  triggerEvent("work_highlight_open", { highlight: h.id });
                }}
                className="flex cursor-pointer w-24 flex-col items-center gap-2 sm:w-28"
              >
                <span className="rounded-full bg-gradient-to-tr from-primary to-sky-400 p-[3px]">
                  <span className="relative block h-16 w-16 overflow-hidden rounded-full border-2 border-white sm:h-20 sm:w-20">
                    <Image
                      src={`${bp}${h.cover}`}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </span>
                </span>
                <span className="w-full line-clamp-2 text-center text-xs font-semibold leading-tight text-midnight-blue sm:text-sm">
                  {h.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {moreHref && (
          <div className="shrink-0 self-start border-l border-gray-200 bg-white pl-3 sm:pl-4">
            <Link
              href={moreHref}
              onClick={() => triggerEvent("work_view_all_click")}
              className="flex w-24 cursor-pointer flex-col items-center gap-2 sm:w-28"
            >
              <span className="rounded-full bg-gradient-to-tr from-primary to-sky-400 p-[3px]">
                <span className="relative block h-16 w-16 overflow-hidden rounded-full border-2 border-white bg-white sm:h-20 sm:w-20">
                  <Image
                    src={`${bp}/move_mate_relocations_square_logo.jpeg`}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>
              </span>
              <span className="w-full text-center text-xs font-semibold leading-tight text-primary sm:text-sm">
                View all<span className="sr-only"> our work</span>
              </span>
            </Link>
          </div>
        )}
      </div>

      {pos && current && post && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.label} highlights`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90"
          onClick={(e) => {
            // Only the dark area outside the card: clicks inside the card bubble up with a different target.
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="relative h-dvh w-full max-w-[440px] overflow-hidden bg-black sm:h-[92vh] sm:rounded-2xl">
            {post.video ? (
              <video
                key={post.slug}
                src={`${bp}${post.video.src}`}
                poster={`${bp}${post.image}`}
                autoPlay
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
                aria-label={post.alt}
              />
            ) : (
              <Image
                key={post.slug}
                src={`${bp}${post.image}`}
                alt={post.alt}
                fill
                sizes="440px"
                priority
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

            {/* progress bars */}
            <div className="absolute inset-x-3 top-3 flex gap-1">
              {current.posts.map((p, i) => (
                <div
                  key={p.slug}
                  className="h-[3px] flex-1 overflow-hidden rounded bg-white/30"
                >
                  <div
                    key={`${pos.h}-${pos.s}-${i}`}
                    className="h-full bg-white"
                    style={
                      i < pos.s
                        ? { width: "100%" }
                        : i === pos.s
                          ? {
                              animation: `story-progress ${slideMs(p)}ms linear forwards`,
                            }
                          : { width: 0 }
                    }
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-x-3 top-7 flex items-center justify-between text-white">
              <span className="text-sm font-bold">{current.label}</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="cursor-pointer px-2 text-2xl leading-none"
              >
                ×
              </button>
            </div>

            {/* tap zones: large invisible touch targets (the arrows below are the labelled controls) */}
            <button
              type="button"
              aria-hidden="true"
              tabIndex={-1}
              onClick={prev}
              className="absolute inset-y-16 left-0 w-1/3 cursor-pointer"
            />
            <button
              type="button"
              aria-hidden="true"
              tabIndex={-1}
              onClick={next}
              className="absolute inset-y-16 right-0 w-1/3 cursor-pointer"
            />

            {/* visible arrows */}
            {!(pos.h === 0 && pos.s === 0) && (
              <button
                type="button"
                aria-label="Previous slide"
                onClick={prev}
                className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            )}
            <button
              type="button"
              aria-label={
                pos.h === highlights.length - 1 && pos.s === current.posts.length - 1
                  ? "Close"
                  : "Next slide"
              }
              onClick={next}
              className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            <div className="absolute inset-x-0 bottom-0 space-y-3 p-4 text-white">
              <p className="text-xs font-semibold opacity-80">
                📍 {post.location}
              </p>
              <p className="line-clamp-3 text-sm leading-6">{post.caption}</p>
              <div className="flex items-center justify-between">
                <span className="text-white [&_*]:text-white">
                  <LikeButton postId={post.slug} demoSeed={post.demoLikes} />
                </span>
                <Link
                  href={`/our-work/${post.slug}/`}
                  className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-midnight-blue"
                >
                  View post
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
