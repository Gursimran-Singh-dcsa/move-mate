import { FIREBASE_API_KEY, FIREBASE_PROJECT_ID } from "@/utils/firebaseConfig";

// Talks to Firestore through its REST API (no SDK = no extra bundle weight).
// Counts live in the `likes` collection: one doc per post id, field `likes`.

const DB = `projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents`;
const BASE = `https://firestore.googleapis.com/v1`;
const STORAGE_KEY = "mm_liked_posts";

export const likesEnabled = Boolean(FIREBASE_PROJECT_ID && FIREBASE_API_KEY);

const VALID_ID = /^[a-z0-9-]{1,80}$/;

let countsPromise: Promise<Record<string, number>> | null = null;

/** One request for every post's count; shared by all buttons on the page. */
export function fetchLikeCounts(): Promise<Record<string, number>> {
  if (!likesEnabled) return Promise.resolve({});
  if (!countsPromise) {
    countsPromise = fetch(
      `${BASE}/${DB}/likes?pageSize=300&key=${FIREBASE_API_KEY}`,
    )
      .then((r) => (r.ok ? r.json() : { documents: [] }))
      .then((json) => {
        const out: Record<string, number> = {};
        for (const d of json.documents ?? []) {
          const id = String(d.name).split("/").pop() as string;
          out[id] = Number(d.fields?.likes?.integerValue ?? 0);
        }
        return out;
      })
      .catch(() => ({}));
  }
  return countsPromise;
}

/** Atomically adds +1 / -1 to a post's counter. Resolves false on failure. */
export async function changeLike(postId: string, delta: 1 | -1) {
  if (!likesEnabled || !VALID_ID.test(postId)) return false;
  try {
    const res = await fetch(`${BASE}/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:commit?key=${FIREBASE_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        writes: [
          {
            transform: {
              document: `${DB}/likes/${postId}`,
              fieldTransforms: [
                { fieldPath: "likes", increment: { integerValue: String(delta) } },
              ],
            },
          },
        ],
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Which posts this browser has liked (one like per browser per post). */
export function getLikedPosts(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function setLikedPosts(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* private mode etc. — like just won't persist */
  }
}
