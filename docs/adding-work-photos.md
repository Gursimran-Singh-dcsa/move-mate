# Adding client photos and videos to "Our Work"

How to put a new job on the website: the `/our-work/` gallery, the homepage
highlights bar, the per-post pages, likes, sharing and SEO. Everything is static
(the site is exported and hosted on GitHub Pages), so adding a job means adding
files and one block of data, then pushing to `main`.

> Run all commands from the project root (`move-mate/`).

## Contents

1. [How it fits together](#1-how-it-fits-together)
2. [Before you start (client checks)](#2-before-you-start-client-checks)
3. [Add a job: step by step](#3-add-a-job-step-by-step)
4. [Adding a video](#4-adding-a-video)
5. [Adding a new trip (new highlight circle)](#5-adding-a-new-trip-new-highlight-circle)
6. [Field reference](#6-field-reference)
7. [Check it locally](#7-check-it-locally)
8. [Publish](#8-publish)
9. [After it is live](#9-after-it-is-live)
10. [Troubleshooting](#10-troubleshooting)
11. [Likes (Firebase)](#11-likes-firebase)
12. [SEO tags on work pages (read this)](#12-seo-tags-on-work-pages-read-this)
13. [Blog article and share image for a trip](#13-blog-article-and-share-image-for-a-trip)

---

## 1. How it fits together

| Thing | Where |
| --- | --- |
| All jobs (the data) | `utils/workPosts.ts` |
| Optimised photos and videos | `public/work/` |
| 1200×630 share images (generated) | `public/work/og/` |
| Raw originals from the client (never published) | `incoming-photos/` (git-ignored) |
| Gallery page | `app/our-work/page.tsx` |
| One page per post | `app/our-work/[slug]/page.tsx` |
| Homepage highlights bar | `app/page.tsx` + `shared/components/storyHighlights.tsx` |
| Post card, like and share buttons | `shared/components/workPostCard.tsx`, `postActions.tsx`, `likeButton.tsx` |
| Likes backend | Firebase Firestore (see [section 11](#11-likes-firebase)) |
| Sitemap (images and video) | `app/sitemap-work.xml/route.ts` |

Rules of the data file:

- **One highlight circle per trip.** Photos tagged with the same `trip` appear
  together in one story on the homepage and gallery.
- **Newest first.** Posts are sorted by `date`, newest first. Posts with the
  same date keep the order they are listed in the file.
- **A post is one photo or one video.** Each gets its own page, URL, share
  preview and like counter.
- **At least one post must exist.** A static export cannot build with zero
  posts, so never delete them all.

---

## 2. Before you start (client checks)

- [ ] The client is happy for the photos to be published.
- [ ] Faces: only publish photos of people (including your own crew) who are
  happy to appear.
- [ ] **Number plates, house numbers and street signs** are blurred (see the
  `--blur` option below).
- [ ] You know for each job: **where from and to**, **job type** (for example
  "3 bedroom house move") and **the date**. Do not guess facts for captions.
- [ ] Ask for original files, not WhatsApp-compressed ones, when possible.

Keep the originals in `incoming-photos/<job-name>/`. That folder is ignored by
git, so raw files are never published.

---

## 3. Add a job: step by step

### Step 1. Look at every photo

Open each one and check for plates, house numbers, documents, screens and
faces. Note the pixel position of anything you need to blur (an image viewer
shows pixel coordinates).

### Step 2. Optimise each photo

```bash
node scripts/optimize-photo.mjs incoming-photos/<job>/<file>.jpg <filename-slug>
```

- `<filename-slug>`: lowercase words and hyphens that describe the photo and
  the trip, for example `mokau-to-waikura-valley-4-bedroom-move-truck-packed`.
  Descriptive filenames help Google Images.
- Output: `public/work/<filename-slug>.webp`, at most 1200px wide, about
  100-200KB, with GPS and camera data stripped.
- To hide a number plate or similar, add a blur box in original-photo pixels:

```bash
node scripts/optimize-photo.mjs incoming-photos/<job>/<file>.jpg <slug> --blur left,top,width,height
```

**Open the output file and check the blur really hides the text.** If it is
still legible, enlarge the box and run again (it overwrites the output).

Never duplicate a photo across trips. If the same photo arrives twice, publish
it once, under the right trip.

### Step 3. Add the post data

Open `utils/workPosts.ts` and add an object to the array for that trip (for
example `mokauPosts`):

```ts
{
  slug: "mokau-to-waikura-valley-4-bedroom-move-truck-packed",
  title: "Mokau to Waikura Valley 4 bedroom move: truck packed and ready",
  shortTitle: "Mokau to Waikura Valley move: truck packed and ready",
  keywords: ["packed moving truck Mokau", "wardrobe removal", "boxes and lamps moving", "4 bedroom house move", "Mokau to Waikura Valley removals"],
  location: "Mokau to Waikura Valley",
  trip: "mokau-waikura-valley",
  image: "/work/mokau-to-waikura-valley-4-bedroom-move-truck-packed.webp",
  alt: "Moving truck packed with boxes, a wardrobe, lamps and wrapped furniture",
  caption:
    "Boxes, wardrobe and wrapped furniture all loaded and strapped for the move. 🏠 #housemovers #mokau",
  date: "2026-11-18",
  blog: "4-bedroom-house-move-mokau-to-waikura-valley", // optional: link to an existing blog article
},
```

Writing tips:

- **`slug`**: becomes the page URL and the like-counter id. Lowercase letters,
  digits and hyphens only. **Do not change a slug after it is live** (it breaks
  the URL, search listings and its like count).
- **`shortTitle`**: shown in Google results and share previews. **60
  characters or fewer.**
- **`keywords`**: 4-6 phrases **unique to this post**: what the photo shows and
  the job it belongs to (see [section 12](#12-seo-tags-on-work-pages-read-this)).
  Required. The build merges them with the trip's keywords.
- **`alt`**: describe what is actually in the photo, plainly. Do not stuff
  keywords.
- **`caption`**: only facts you know. Hashtags and emoji are fine; they are
  stripped from the meta description automatically.
- **`blog`**: the slug of an existing article in `utils/seoBlogs.ts`. Adds a
  "Read the full story on our blog" link.

### Step 4. Generate the share images

```bash
node scripts/make-og-images.mjs
```

Creates a 1200×630 JPEG for every photo in `public/work/` at
`public/work/og/<name>.jpg` (used when a post is shared on Facebook,
WhatsApp, X, LinkedIn). Run it every time you add photos. Safe to re-run.

### Step 5. Check, then publish

See [section 7](#7-check-it-locally) and [section 8](#8-publish).

---

## 4. Adding a video

Keep clips short (about 5-30 seconds). They play muted as a story slide and
with controls on the post page.

1. Look at the video first (plates and faces, audio you do not want public).
2. Convert it: H.264, no audio, max 576px wide, small file:

```bash
ffmpeg -i incoming-photos/<job>/<clip>.mp4 -an \
  -vf "scale='min(576,iw)':-2" -c:v libx264 -preset slow -crf 27 \
  -pix_fmt yuv420p -movflags +faststart \
  public/work/<filename-slug>.mp4
```

3. Make a poster image from a sharp frame (not a blurry one). Change `-ss`
   (seconds) until the frame looks good:

```bash
ffmpeg -ss 4 -i incoming-photos/<job>/<clip>.mp4 -frames:v 1 -vf "scale=576:-2" /tmp/poster.png
node scripts/optimize-photo.mjs /tmp/poster.png <filename-slug>-poster
```

4. Check the real duration (seconds):

```bash
ffprobe -v error -show_entries format=duration -of csv=p=0 public/work/<filename-slug>.mp4
```

5. Add the post with the poster as `image` and a `video` field:

```ts
image: "/work/<filename-slug>-poster.webp",
video: { src: "/work/<filename-slug>.mp4", durationSec: 5.4 },
```

Then run `node scripts/make-og-images.mjs` as usual. The post page gets video
structured data and the sitemap gets a video entry automatically.

---

## 5. Adding a new trip (new highlight circle)

All in `utils/workPosts.ts`:

1. Add the id to the `TripId` type:
   `export type TripId = "rototuna-dairy-flat" | ... | "your-new-trip";`
2. Add it to the `trips` list: `label` (the circle text; keep it short, it wraps to
   two lines), `keywords` (3 location terms for the trip, for example
   `"Place A to Place B movers"`), `areas` (the places covered; used for
   structured data) and `serviceType`.
3. Add a new array of posts for it (like `mokauPosts`), each with
   `trip: "your-new-trip"`.
4. Include that array in the `workPosts` list near the bottom:
   `[...rototunaPosts, ...aucklandHuntlyPosts, ...mokauPosts, ...yourNewPosts]`.

The circle order on the homepage follows the newest post date in each trip.
The first photo of a trip is used as its circle cover.

---

## 6. Field reference

| Field | Required | Notes |
| --- | --- | --- |
| `slug` | yes | URL and like id. Unique. Lowercase, digits, hyphens. Never change once live. |
| `title` | yes | Full page heading. Can be long. |
| `shortTitle` | yes | Search and share title. 60 characters or fewer. |
| `keywords` | yes | 4-6 phrases unique to this post (what it shows + the job). Becomes the page's meta keywords, article tags and structured-data keywords. |
| `location` | yes | Shown under the account name. |
| `trip` | yes | Must exist in `trips`. |
| `image` | yes | `/work/<file>.webp`. Photo, or the poster for a video. |
| `alt` | yes | Plain description of the image. |
| `caption` | yes | Shown on the post. Facts only. |
| `date` | yes | `"2026-11-28"`. Month-only `"2026-11"` also works. |
| `video` | no | `{ src, durationSec }`. See [section 4](#4-adding-a-video). |
| `blog` | no | Slug of an existing blog article. |
| `demoLikes` | no | Preview only. Leave out for real posts. |

---

## 7. Check it locally

```bash
npm run dev
```

If a dev server is already running for this project (Next.js allows only one),
use the port it printed. In this repo the site is served under `/move-mate`
locally, so the gallery is at `http://localhost:<port>/move-mate/our-work/`.

Check:

- [ ] Gallery shows the new post, newest first.
- [ ] The post page opens and the photo or video loads.
- [ ] Homepage bar shows the trip circle with the right cover. Tap it to view
  the story.
- [ ] Phone width (use the browser dev tools): circles scroll sideways and
  "View all" stays at the right.
- [ ] Number plates, house numbers and so on are unreadable in every photo.
- [ ] The post has its own `keywords` (not copied from another post) and none name towns the job never touched.
- [ ] The like heart toggles and the number shows next to it (hidden at 0).

Type check and lint your changes:

```bash
npx tsc --noEmit
npx eslint utils/workPosts.ts app/our-work
```

(`npm run lint` reports some older errors in unrelated files such as the privacy
policy text. Those were there before and are not caused by new posts.)

Optional but recommended, a production build exactly as GitHub runs it:

```bash
NEXT_PUBLIC_BASE_PATH="" npm run build
```

Look for `Compiled successfully` and your new `/our-work/<slug>` page in the
route list. This writes the `out/` and `.next/` folders (both git-ignored).
If a dev server is running, build in a copy of the project instead, or stop the
dev server first, so the two do not clash.

---

## 8. Publish

Pushing to `main` deploys to GitHub Pages automatically (about 1.5 minutes).

```bash
git add utils/workPosts.ts public/work
git commit -m "Add <trip name> photos to Our Work"
git push origin main
```

Do not commit `incoming-photos/` (already ignored) or `.env`.

Watch the deploy:

```bash
gh run list --limit 1
```

---

## 9. After it is live

- [ ] Open the live page, for example
  `https://movematerelocations.co.nz/our-work/<slug>/`.
- [ ] Click a heart on one post and confirm a document appears in the Firebase
  console under Firestore, collection `likes` (the document id is the slug).
- [ ] Test the share preview by pasting the post URL into Facebook's Sharing
  Debugger and the LinkedIn Post Inspector. They cache old previews, so use
  their "scrape again" button after changes.
- [ ] In Google Search Console, make sure
  `https://movematerelocations.co.nz/sitemap.xml` is submitted. New pages are
  listed in `sitemap-work.xml` automatically.

---

## 10. Troubleshooting

| Problem | Fix |
| --- | --- |
| Build fails: `returned an empty array from generateStaticParams` | There are no posts. The site needs at least one. |
| New post page is 404 on the dev server | The dev server caches the list of pages. Wait a few seconds and reload, or restart it. |
| Image does not show | The `image` path must start with `/work/` and match the file name exactly (case sensitive). |
| Wrong or blank share preview | Did you run `node scripts/make-og-images.mjs` and commit `public/work/og/`? The platforms also cache, so re-scrape. |
| Highlight circle label is too long | Shorten the `label` in `trips`. It wraps to two lines at most. |
| Post is in the wrong order | Order is by `date`, newest first. Posts with the same date follow the order of the arrays. |
| Same photo appears twice | Remove the duplicate post, the image file in `public/work/` and its file in `public/work/og/`. |
| Like count looks wrong | Edit or delete the document in the Firebase console (Firestore, `likes`). |

---

## 11. Likes (Firebase)

Likes are stored in Google Firebase (Cloud Firestore) with no extra server.
Setup details, the security rules and how to manage counts are in
[`firebase/LIKES_SETUP.md`](../firebase/LIKES_SETUP.md).

Key facts:

- Project `move-mate-likes`, owned by the Move Mate Google account, free Spark
  plan. The public web key is in `utils/firebaseConfig.ts`.
- One document per post in the `likes` collection (id = the post slug, field
  `likes`). Documents appear the first time someone likes a post.
- The rules in `firebase/firestore.rules` only allow a count to change by +1 or
  -1. Rule changes must be published in the Firebase console (Firestore, Rules).
- Each browser remembers its own likes in local storage (`mm_liked_posts`).
- The privacy policy section "Likes & Sharing" describes this. If you change how
  likes work, update that section too.

---

## 12. SEO tags on work pages (read this)

**Rule: every work page gets its own meta keywords, based on the work shown. Never
let a work page inherit the site-wide keyword list.** The site-wide list in
`app/layout.tsx` names towns such as Tauranga and Huntly; on a Hamilton to Taupo
post that is wrong and unhelpful. Page-level `keywords` replace it.

### What each post page outputs

| Tag | Where it comes from |
| --- | --- |
| `<title>` | `shortTitle` (60 characters or fewer, no site suffix) |
| `meta description` | built from `caption` (hashtags and emoji removed, padded to 110-155 characters) |
| `meta keywords` | `workKeywords(post)`: the post's own `keywords`, then the trip's `keywords`, then the brand. De-duplicated, max 10. |
| `robots` and `googlebot` | `index, follow` plus `max-image-preview:large`, `max-snippet:-1`, `max-video-preview:-1` (lets Google show large photo previews and full snippets) |
| canonical and `hreflang="en-NZ"` | the post's own URL |
| Open Graph | title, description, URL, 1200x630 JPEG with alt text, `article:section` = Our Work, `article:tag` = the keywords, `article:published_time` |
| Twitter card | `summary_large_image` with the same image |
| JSON-LD | `WebPage` (linked to the site and business), `Service` (`serviceType` + `areaServed` places from the trip), `ImageObject` or `VideoObject` (keywords, creator, copyright holder), `BreadcrumbList`. All `@id` references resolve to the business and website already defined in the site layout. |

The `/our-work/` gallery page has its own keywords (the locations of every trip
plus general terms) and the same robots, canonical and `hreflang` tags.

### Writing good keywords

- Think "what would a customer type?": `Taupo removalists`, `washing machine movers`,
  `tail lift moving truck`, `4 bedroom house movers`.
- Mix **place** terms (from/to towns and suburbs the job really covered) with
  **what is in the photo** (couch, wardrobe, appliances, tail lift, shrink wrap).
- Keep it to 4-6 per post. The build caps the final list at 10.
- Only name places the job really touched. No stuffing, no repeated phrases.
- Each post must differ from its siblings in its own terms, so pages do not
  compete with each other.

### Honest note about what helps

Google has ignored the `meta keywords` tag since 2009, and Bing may treat a long
stuffed list as a negative signal. Keeping the list short and accurate costs
nothing and keeps the tag truthful. The tags that genuinely help the business
appear in relevant results are the **title, description, canonical, large image
preview permission, structured data (`Service` with `areaServed`, `ImageObject`,
`VideoObject`) and internal links**. Those are all in place. Do not remove them.

### Checking it

After adding posts, run a production build and look at the output HTML (not the
dev server). The checks that were run when this was built:

- Every post has a `keywords` meta of 4-10 phrases and no two posts share the same string.
- No post carries the old site-wide generic phrases (for example "Tauranga furniture movers").
- `article:tag` count equals the keyword count; `article:section` is "Our Work".
- `googlebot` contains `max-image-preview:large`; `hreflang="en-NZ"` is present.
- JSON-LD parses, and every `{"@id": ...}` reference points at a node that exists.

---

## 13. Blog article and share image for a trip

Each trip can have a story-style blog article. It targets searches such as
"Hamilton to Taupo movers" and shows that the business works that route. Examples:
`hamilton-to-taupo-movers` and `hamilton-to-kawhia-movers` in `utils/seoBlogs.ts`.

### Step 1. Write the article (`utils/seoBlogs.ts`)

Add an entry at the top of `blogEntries`. Fields: `slug`, `date`, `keyword`, `city`,
`image`, `imageAlt`, `imagePosition`, `ogImage`, `keywords`, `title`, `metaTitle`,
`description`, `metaDescription`, `intro`, `stats`, `sections`, `gallery`,
`planningTitle`/`planningPoints`, `checklistTitle`/`checklistItems`, `faq`.

- Use plate-blurred photos from `public/work/` for `image` and `gallery`.
- `metaTitle`: 60 characters or fewer. `metaDescription`: 110-155 characters.
- `keywords`: unique to the article (place names plus macron and plain spellings
  such as "Kāwhia" and "Kawhia"). Do not copy another article's list.
- **Stick to facts.** Write the story only from what the photos, the map and the
  client told you: route, distance, crew size, what was loaded, equipment used.
  Do not invent customers, quotes, timings, prices or "zero damage" claims. Where a
  fact is general knowledge (for example "around 150 km"), hedge it ("around").
- Link back: set `blog: "<article-slug>"` on each work post of the trip in
  `utils/workPosts.ts`, so every post shows "Read the full story on our blog".

### Step 2. Make the social share image

```bash
node scripts/make-blog-share-image.mjs public/blog/og/<slug>.jpg public/work/<photo>.webp \
  "Hamilton to" "Taupo" "Hamilton" "Taupo" "Cambridge  ·  Tirau  ·  Putaruru  ·  Tokoroa" 120
```

Arguments: output file, photo, headline line 1, headline line 2, route start,
route end, a facts line (towns passed or distance), then two optional numbers:
photo top offset and photo shift-right in pixels (use the shift to bring the
subject out from under the headline panel). Open the result and check it: the
headline must be readable, the subject visible and the logo clear. Then set
`ogImage: "/blog/og/<slug>.jpg"` on the article. The blog page uses it for Open
Graph and Twitter with its 1200x630 size and alt text.

### Step 3. Check it

Build for production and look at the exported HTML: one H1; `og:image` is the
1200x630 file and exists; `twitter:image` matches; `article:published_time` is
set; `BlogPosting` has `datePublished`; the article is in `sitemap-blog.xml`.
After going live, paste the URL into Facebook's Sharing Debugger and the LinkedIn
Post Inspector and use "scrape again" (they cache previews).

### Sitemap dates

The sitemaps use real dates, never the build time (a sitemap that says every page
changed on every deploy is ignored by Google):

- Blog articles use `date`, or `updated: "YYYY-MM-DD"` if you set it. **When you
  make a real edit to an existing article, add `updated`** with that day.
- Work posts use their own `date`.
- `/`, `/our-work/`, `/blog/` and each child sitemap use the newest real content
  date. The other fixed pages (services, about, contact and so on) have no date on
  purpose. To give one a date, add `lastmod: "YYYY-MM-DD"` to its entry in
  `app/sitemap-pages.xml/route.ts` when you really change it.
