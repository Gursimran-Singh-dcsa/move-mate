"use client";

import { useEffect, useState } from "react";
import { triggerEvent } from "@/utils/gtm";
import {
  changeLike,
  fetchLikeCounts,
  getLikedPosts,
  likesEnabled,
  setLikedPosts,
} from "@/utils/likes";

type LikeButtonProps = {
  /** Stable id for the post: lowercase letters, digits, hyphens. */
  postId: string;
  /** Hide the number below this many likes (1 = show any count above zero). */
  minCountToShow?: number;
  /** Preview only: fake starting count used while Firebase isn't configured. */
  demoSeed?: number;
  className?: string;
};

export function LikeButton({
  postId,
  minCountToShow = 1,
  demoSeed,
  className = "",
}: LikeButtonProps) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [pop, setPop] = useState(false);

  useEffect(() => {
    let alive = true;
    // Both reads happen after hydration (localStorage is browser-only).
    fetchLikeCounts().then((c) => {
      if (!alive) return;
      setLiked(getLikedPosts().includes(postId));
      if (postId in c) setCount(Math.max(0, c[postId]));
    });
    return () => {
      alive = false;
    };
  }, [postId]);

  const toggle = () => {
    const next = !liked;
    const delta = next ? 1 : -1;
    // Optimistic UI: update instantly, sync in the background.
    setLiked(next);
    setCount((c) => (c === null ? (next ? 1 : null) : Math.max(0, c + delta)));
    if (next) {
      setPop(true);
      setTimeout(() => setPop(false), 300);
      triggerEvent("work_like", { post: postId });
    }
    const ids = getLikedPosts().filter((i) => i !== postId);
    setLikedPosts(next ? [...ids, postId] : ids);
    changeLike(postId, delta);
  };

  // Demo mode (no Firebase yet): seed + this browser's own like.
  const shown =
    !likesEnabled && demoSeed !== undefined
      ? demoSeed + (liked ? 1 : 0)
      : count;
  const showCount = shown !== null && shown >= minCountToShow;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={liked}
      aria-label={liked ? "Unlike this post" : "Like this post"}
      className={`inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-gray-700 transition-transform ${pop ? "scale-125" : "scale-100"} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-6 w-6 ${liked ? "fill-red-500 stroke-red-500" : "fill-none stroke-current"}`}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
      {showCount && <span>{shown}</span>}
    </button>
  );
}
