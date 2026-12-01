// Client work shown on /our-work, the homepage highlights bar and post pages.

export type TripId = "rototuna-dairy-flat" | "auckland-huntly" | "mokau-waikura-valley";

export type WorkPost = {
  slug: string;
  title: string;
  /** Search/share title, 60 characters or fewer (the full title is the page heading). */
  shortTitle: string;
  location: string;
  /** Which trip (highlight) this photo belongs to. */
  trip: TripId;
  image: string;
  alt: string;
  caption: string;
  /** "2026-11-28" (full date) or "2026-11" (month only). */
  date: string;
  /** Short clip. `image` is used as the poster/thumbnail everywhere. */
  video?: { src: string; durationSec: number };
  /** Slug of an existing blog article about this job (adds a link). */
  blog?: string;
  /** Preview-only seed count; leave out for real posts. */
  demoLikes?: number;
};

/** One highlight per trip. Add a trip here, then tag posts with its id. */
export const trips: Array<{ id: TripId; label: string }> = [
  { id: "rototuna-dairy-flat", label: "Rototuna to Dairy Flat" },
  { id: "auckland-huntly", label: "Auckland to Huntly" },
  { id: "mokau-waikura-valley", label: "Mokau to Waikura Valley" },
];

/** Client work, newest first. Image files live in public/work/. */
const aucklandHuntlyPosts: WorkPost[] = [
  {
    slug: "auckland-to-huntly-3-bedroom-move-wrapped-furniture-strapped",
    title: "Auckland to Huntly 3 bedroom move: wrapped and strapped furniture",
    shortTitle: "Auckland to Huntly 3 bedroom move: wrapped furniture",
    location: "Auckland to Huntly",
    trip: "auckland-huntly",
    image: "/work/auckland-to-huntly-3-bedroom-move-wrapped-furniture-strapped.webp",
    alt: "Black shrink-wrapped furniture strapped down inside a moving truck on a 3 bedroom Auckland to Huntly house move",
    caption:
      "3 bedroom house move from Auckland to Huntly. Furniture shrink-wrapped, blanketed and strapped down so it arrives in the same condition it left. 🚚 #aucklandmovers #huntly #housemovers",
    date: "2026-11-28",
  },
  {
    slug: "auckland-to-huntly-3-bedroom-move-wrapped-dresser-secured",
    title: "Auckland to Huntly 3 bedroom move: wrapped dresser secured",
    shortTitle: "Auckland to Huntly 3 bedroom move: wrapped dresser",
    location: "Auckland to Huntly",
    trip: "auckland-huntly",
    image: "/work/auckland-to-huntly-3-bedroom-move-wrapped-dresser-secured.webp",
    alt: "Shrink-wrapped dresser secured next to a leather couch and chairs in a moving truck",
    caption:
      "Big pieces wrapped first and loaded at the front, with the couch and chairs secured behind. Nothing moves on the road. 💪 #furnituremovers #huntly",
    date: "2026-11-28",
  },
];

const R = "Rototuna, Hamilton to Dairy Flat, Auckland";
const rototunaPosts: WorkPost[] = [
  {
    slug: "rototuna-hamilton-to-dairy-flat-auckland-wicker-outdoor-furniture-loaded",
    title: `${R}: wicker outdoor furniture loaded`,
    shortTitle: "Hamilton to Dairy Flat move: wicker outdoor furniture",
    location: "Rototuna, Hamilton to Dairy Flat, Auckland",
    trip: "rototuna-dairy-flat",
    image: "/work/rototuna-hamilton-to-dairy-flat-auckland-wicker-outdoor-furniture-loaded.webp",
    alt: "Grey wicker outdoor lounge furniture and cushions strapped inside a moving truck for a Rototuna, Hamilton to Dairy Flat move",
    caption:
      "Outdoor lounge set and cushions packed tight and strapped to the load rails for the drive from Rototuna, Hamilton to Dairy Flat, Auckland. 🛋️ #hamiltonmovers #aucklandmovers #dairyflat",
    date: "2026-11-28",
  },
  {
    slug: "rototuna-hamilton-to-dairy-flat-auckland-truck-tail-lift-down",
    title: `${R}: truck with tail lift down`,
    shortTitle: "Hamilton to Dairy Flat move: truck with tail lift down",
    location: "Rototuna, Hamilton to Dairy Flat, Auckland",
    trip: "rototuna-dairy-flat",
    image: "/work/rototuna-hamilton-to-dairy-flat-auckland-truck-tail-lift-down.webp",
    alt: "Moving truck with the tail lift lowered on a wet driveway during a Rototuna, Hamilton to Dairy Flat move",
    caption:
      "Wet day, no problem. Tail lift down and straps ready for the Hamilton to Dairy Flat move. 🌧️ #intercitymovers #rototuna #hamilton",
    date: "2026-11-28",
  },
  {
    slug: "rototuna-hamilton-to-dairy-flat-auckland-appliances-and-trolley-loaded",
    title: `${R}: appliances and trolley loaded`,
    shortTitle: "Hamilton to Dairy Flat move: appliances and trolley",
    location: "Rototuna, Hamilton to Dairy Flat, Auckland",
    trip: "rototuna-dairy-flat",
    image: "/work/rototuna-hamilton-to-dairy-flat-auckland-appliances-and-trolley-loaded.webp",
    alt: "Washing machine strapped to shelving beside a hand trolley and boxes inside a moving truck in the rain",
    caption:
      "Washing machine strapped down on the shelving, boxes stacked and the hand trolley close by. Everything secured before leaving Rototuna. 💪 #applianceremoval #hamiltonmovers",
    date: "2026-11-28",
  },
  {
    slug: "rototuna-hamilton-to-dairy-flat-auckland-truck-parked-at-property",
    title: `${R}: truck parked at the property`,
    shortTitle: "Hamilton to Dairy Flat move: truck at the property",
    location: "Rototuna, Hamilton to Dairy Flat, Auckland",
    trip: "rototuna-dairy-flat",
    image: "/work/rototuna-hamilton-to-dairy-flat-auckland-truck-parked-at-property.webp",
    alt: "Move Mate moving truck parked on grass beside a country house for a Hamilton to Dairy Flat move",
    caption:
      "Our truck on site for a Hamilton to Auckland house move. 🏡 #housemovers #aucklandmovers #hamilton",
    date: "2026-11-28",
  },
];

const M = "Mokau to Waikura Valley 4 bedroom move";
const mokauPosts: WorkPost[] = [
  {
    slug: "mokau-to-waikura-valley-4-bedroom-move-loading-truck-in-the-rain",
    title: `${M}: loading the truck in the rain`,
    shortTitle: "Mokau to Waikura Valley move: loading in the rain",
    location: "Mokau to Waikura Valley",
    trip: "mokau-waikura-valley",
    image: "/work/mokau-to-waikura-valley-4-bedroom-move-loading-truck-in-the-rain.webp",
    alt: "Move Mate mover loading furniture, timber and a hand trolley into the truck in the rain at Mokau",
    caption:
      "4 bedroom house move from Mokau to Waikura Valley. Wet weather, but the furniture still goes in dry, blanketed and strapped. 🌧️ #mokau #waikuravalley #housemovers",
    date: "2026-11-18",
    blog: "4-bedroom-house-move-mokau-to-waikura-valley",
  },
  {
    slug: "mokau-to-waikura-valley-4-bedroom-move-crew-with-hand-trolley",
    title: `${M}: crew loading furniture with a hand trolley`,
    shortTitle: "Mokau to Waikura Valley move: crew with hand trolley",
    location: "Mokau to Waikura Valley",
    trip: "mokau-waikura-valley",
    image: "/work/mokau-to-waikura-valley-4-bedroom-move-crew-with-hand-trolley.webp",
    alt: "Move Mate crew member loading boxes and furniture onto the tail lift beside a yellow hand trolley at Mokau",
    caption:
      "Boxes, a chest of drawers and the hand trolley all on the tail lift, loading up for the trip to Waikura Valley. 💪 #mokau #furnituremovers",
    date: "2026-11-18",
    blog: "4-bedroom-house-move-mokau-to-waikura-valley",
  },
  {
    slug: "mokau-to-waikura-valley-4-bedroom-move-truck-packed",
    title: `${M}: truck packed and ready`,
    shortTitle: "Mokau to Waikura Valley move: truck packed and ready",
    location: "Mokau to Waikura Valley",
    trip: "mokau-waikura-valley",
    image: "/work/mokau-to-waikura-valley-4-bedroom-move-truck-packed.webp",
    alt: "Moving truck packed with boxes, a wardrobe, lamps and wrapped furniture for a 4 bedroom house move from Mokau",
    caption:
      "Boxes, wardrobe, lamps and wrapped furniture all loaded and strapped for a 4 bedroom house move from Mokau to Waikura Valley. 🏠 #housemovers #mokau #waikuravalley",
    date: "2026-11-18",
    blog: "4-bedroom-house-move-mokau-to-waikura-valley",
  },
  {
    slug: "mokau-to-waikura-valley-4-bedroom-move-truck-roller-track",
    title: `${M}: truck loaded with roller track`,
    shortTitle: "Mokau to Waikura Valley move: truck with roller track",
    location: "Mokau to Waikura Valley",
    trip: "mokau-waikura-valley",
    image: "/work/mokau-to-waikura-valley-4-bedroom-move-truck-roller-track.webp",
    alt: "Moving truck interior with wrapped furniture, load-restraint straps and a roller track during a Mokau to Waikura Valley move",
    caption:
      "Packed in order, tied off along the load rails and ready for the drive from Mokau to Waikura Valley. 📦 #housemovers #mokau",
    date: "2026-11-18",
    blog: "4-bedroom-house-move-mokau-to-waikura-valley",
  },
  {
    slug: "mokau-to-waikura-valley-4-bedroom-move-leather-couch-loaded",
    title: `${M}: leather couch and furniture loaded`,
    shortTitle: "Mokau to Waikura Valley move: leather couch loaded",
    location: "Mokau to Waikura Valley",
    trip: "mokau-waikura-valley",
    image: "/work/mokau-to-waikura-valley-4-bedroom-move-leather-couch-loaded.webp",
    alt: "Leather couch, dining chairs and shrink-wrapped furniture loaded in a moving truck",
    caption:
      "Leather couch, dining chairs and wrapped furniture loaded carefully for the trip from Mokau to Waikura Valley. 🛋️ #furnituremovers #waikuravalley",
    date: "2026-11-18",
    blog: "4-bedroom-house-move-mokau-to-waikura-valley",
  },
  {
    slug: "mokau-to-waikura-valley-4-bedroom-move-truck-loaded",
    title: `${M}: truck loaded (video)`,
    shortTitle: "Mokau to Waikura Valley move: truck loaded (video)",
    location: "Mokau to Waikura Valley",
    trip: "mokau-waikura-valley",
    image: "/work/mokau-to-waikura-valley-4-bedroom-move-truck-loaded-poster.webp",
    video: { src: "/work/mokau-to-waikura-valley-4-bedroom-move-truck-loaded.mp4", durationSec: 5.4 },
    alt: "Video of a moving truck packed with boxes, bags and furniture after loading at Mokau",
    caption:
      "A quick look inside the truck after loading at Mokau: boxes, bags and furniture packed tight and strapped for the road to Waikura Valley. 🚚 #mokau #waikuravalley",
    date: "2026-11-18",
    blog: "4-bedroom-house-move-mokau-to-waikura-valley",
  },
];

/**
 * Newest first. Array order breaks ties (same date), so the trip listed
 * first below shows first.
 */
export const workPosts: WorkPost[] = [...rototunaPosts, ...aucklandHuntlyPosts, ...mokauPosts].sort(
  (a, b) => b.date.localeCompare(a.date),
);

export const workPostBySlug = new Map(workPosts.map((p) => [p.slug, p]));
export const workPath = (slug: string) => `/our-work/${slug}/`;
export const INSTAGRAM_URL = "https://www.instagram.com/movematerelocationsnz";

/** Highlights (one per trip) with their posts, newest trip first. */
export const highlightGroups = trips
  .map((t) => {
    const posts = workPosts.filter((p) => p.trip === t.id);
    return { id: t.id, label: t.label, cover: posts[0]?.image ?? "", posts };
  })
  .filter((h) => h.posts.length > 0)
  .sort((a, b) => b.posts[0].date.localeCompare(a.posts[0].date));

/** Path of the 1200x630 JPEG share image made by scripts/make-og-images.mjs. */
export const workOgImage = (post: WorkPost) =>
  `/work/og/${(post.image.split("/").pop() ?? "").replace(/\.\w+$/, "")}.jpg`;

/** 110-155 character meta description: caption without hashtags/emoji, padded if short. */
export function workMetaDescription(post: WorkPost) {
  const clean = post.caption
    .replace(/#\w+/g, "")
    .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  let d = clean;
  if (d.length < 110) d += ` Recent job by Move Mate Relocations NZ: ${post.location}.`;
  if (d.length > 155) d = d.slice(0, 152).replace(/\s+\S*$/, "") + "...";
  return d;
}
