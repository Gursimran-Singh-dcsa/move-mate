"use client";

import Link from "next/link";
import { useState } from "react";
import { LikeButton } from "@/shared/components/likeButton";
import { triggerEvent } from "@/utils/gtm";

type PostActionsProps = {
  slug: string;
  title: string;
  demoLikes?: number;
};

/** Like + comment-style CTA + share. Client-only; the rest of the post is static HTML. */
export function PostActions({ slug, title, demoLikes }: PostActionsProps) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const url = () => {
    const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    return `${window.location.origin}${bp}/our-work/${slug}/`;
  };

  const track = (channel: string) =>
    triggerEvent("work_share", { post: slug, channel });

  const nativeShare = async () => {
    try {
      await navigator.share({ title, url: url() });
      track("native");
    } catch {
      /* user cancelled */
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      track("copy");
    } catch {
      window.prompt("Copy this link", url());
    }
  };

  const enc = (s: string) => encodeURIComponent(s);
  const chip =
    "cursor-pointer rounded-full border border-gray-300 px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-100";

  return (
    <div>
      <div className="flex items-center gap-4">
        <LikeButton postId={slug} demoSeed={demoLikes} />
        <Link
          href="/get-a-quote/"
          aria-label="Ask about a move like this"
          className="cursor-pointer text-gray-700 hover:text-primary"
          onClick={() => triggerEvent("work_quote_click", { post: slug })}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.6A8.4 8.4 0 1 1 21 11.5z" />
          </svg>
        </Link>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-label="Share this post" className="cursor-pointer text-gray-700 hover:text-primary">
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="mt-3 flex flex-wrap gap-2">
          {typeof navigator !== "undefined" && "share" in navigator && (
            <button type="button" onClick={nativeShare} className={chip}>
              More…
            </button>
          )}
          <button type="button" onClick={copy} className={chip}>
            {copied ? "Link copied ✓" : "Copy link"}
          </button>
          <a
            className={chip}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp")}
            href={`https://wa.me/?text=${enc(title)}%20`}
            onMouseEnter={(e) => {
              e.currentTarget.href = `https://wa.me/?text=${enc(title)}%20${enc(url())}`;
            }}
            onFocus={(e) => {
              e.currentTarget.href = `https://wa.me/?text=${enc(title)}%20${enc(url())}`;
            }}
          >
            WhatsApp
          </a>
          <a
            className={chip}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("facebook")}
            href="https://www.facebook.com/sharer/sharer.php"
            onMouseEnter={(e) => {
              e.currentTarget.href = `https://www.facebook.com/sharer/sharer.php?u=${enc(url())}`;
            }}
            onFocus={(e) => {
              e.currentTarget.href = `https://www.facebook.com/sharer/sharer.php?u=${enc(url())}`;
            }}
          >
            Facebook
          </a>
        </div>
      )}
    </div>
  );
}
