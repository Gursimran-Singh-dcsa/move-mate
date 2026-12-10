// Client work shown on /our-work, the homepage highlights bar and post pages.

export type TripId =
  | "hamilton-3-bedroom"
  | "hamilton-kawhia"
  | "hamilton-taupo"
  | "rototuna-dairy-flat"
  | "auckland-huntly"
  | "mokau-waikura-valley";

export type WorkPost = {
  slug: string;
  title: string;
  /** Search/share title, 60 characters or fewer (the full title is the page heading). */
  shortTitle: string;
  /**
   * Search keywords unique to THIS post: what the photo shows and the job it
   * belongs to. Merged with the trip's keywords by workKeywords(). Write 4-6
   * natural phrases a customer might search; no stuffing, no unrelated places.
   */
  keywords: string[];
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
export const trips: Array<{
  id: TripId;
  label: string;
  /** Location/job keywords shared by every post of this trip. */
  keywords: string[];
  /** Places this job covers (used for structured-data areaServed). */
  areas: string[];
  serviceType: string;
  /** Name for the Service in structured data (default: "<label> removals"). */
  serviceName?: string;
}> = [
  {
    id: "hamilton-3-bedroom",
    label: "Intercity - Hamilton",
    serviceName: "3 bedroom house removals Hamilton",
    keywords: ["3 bedroom house movers Hamilton", "Hamilton house movers", "intercity movers Hamilton"],
    areas: ["Hamilton"],
    serviceType: "House removals",
  },
  {
    id: "hamilton-kawhia",
    label: "Hamilton to Kāwhia",
    // "Kawhia" (no macron) is how most people type it, so keep both spellings.
    keywords: ["Hamilton to Kawhia movers", "Kāwhia removalists", "Hamilton furniture movers"],
    areas: ["Hamilton", "Kāwhia"],
    serviceType: "House and furniture removals",
  },
  {
    id: "hamilton-taupo",
    label: "Hamilton to Taupo",
    keywords: ["Hamilton to Taupo movers", "Taupo removalists", "Hamilton furniture movers"],
    areas: ["Hamilton", "Taupo"],
    serviceType: "Intercity house and furniture removals",
  },
  {
    id: "rototuna-dairy-flat",
    label: "Rototuna to Dairy Flat",
    keywords: ["Hamilton to Auckland movers", "Rototuna movers", "Dairy Flat removalists"],
    areas: ["Rototuna", "Hamilton", "Dairy Flat", "Auckland"],
    serviceType: "Intercity house and furniture removals",
  },
  {
    id: "auckland-huntly",
    label: "Auckland to Huntly",
    keywords: ["Auckland to Huntly movers", "Huntly removalists", "3 bedroom house movers"],
    areas: ["Auckland", "Huntly"],
    serviceType: "House removals",
  },
  {
    id: "mokau-waikura-valley",
    label: "Mokau to Waikura Valley",
    keywords: ["Mokau movers", "Waikura Valley movers", "4 bedroom house movers"],
    areas: ["Mokau", "Waikura Valley"],
    serviceType: "House removals",
  },
];

/** Client work, newest first. Image files live in public/work/. */
const aucklandHuntlyPosts: WorkPost[] = [
  {
    slug: "auckland-to-huntly-3-bedroom-move-wrapped-furniture-strapped",
    title: "Auckland to Huntly 3 bedroom move: wrapped and strapped furniture",
    shortTitle: "Auckland to Huntly 3 bedroom move: wrapped furniture",
    keywords: ["shrink wrapped furniture moving", "furniture wrapping removals", "3 bedroom house move Auckland", "strapped load moving truck", "Auckland house movers"],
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
    keywords: ["dresser removal Auckland", "leather couch moving", "furniture protection removals", "wrapped furniture movers", "3 bedroom move Auckland to Huntly"],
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
    keywords: ["outdoor lounge furniture movers", "wicker outdoor furniture removal", "patio furniture moving Hamilton", "Hamilton to Auckland furniture movers", "cushions and outdoor setting moving"],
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
    keywords: ["tail lift moving truck", "wet weather removals", "rainy day house move", "Hamilton to Dairy Flat removals", "Rototuna removalists"],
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
    keywords: ["washing machine movers", "appliance moving Hamilton", "hand trolley appliance moving", "Rototuna appliance removals", "boxes and appliances moving"],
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
    keywords: ["country property removals", "Hamilton to Dairy Flat house move", "house movers Hamilton to Auckland", "moving truck on site", "Rototuna house movers"],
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
    keywords: ["4 bedroom house move Mokau", "rainy day house move", "wet weather removals Mokau", "rural house removals", "blanket wrapped furniture moving"],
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
    keywords: ["Mokau furniture movers", "boxes and furniture moving", "hand trolley tail lift loading", "4 bedroom move Waikura Valley", "chest of drawers removal"],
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
    keywords: ["packed moving truck Mokau", "wardrobe removal", "boxes and lamps moving", "4 bedroom house move", "Mokau to Waikura Valley removals"],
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
    keywords: ["roller track moving truck", "truck loading roller track", "wrapped furniture strapped", "Mokau house movers", "furniture removals Waikato"],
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
    keywords: ["leather couch movers", "couch removal Mokau", "dining chairs moving", "wrapped furniture removals", "Waikura Valley furniture removals"],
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
    keywords: ["moving truck loaded video", "Mokau house move video", "4 bedroom move video", "Mokau to Waikura Valley removals", "packed truck bags and boxes"],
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

const T = "Hamilton to Taupo move";
const taupoPosts: WorkPost[] = [
  {
    slug: "hamilton-to-taupo-move-route-map",
    title: `${T}: the route`,
    shortTitle: "Hamilton to Taupo move: the route",
    keywords: ["Hamilton to Taupo route", "driving route Hamilton to Taupo", "Cambridge Tirau Putaruru Tokoroa route", "Hamilton to Taupo removals", "two person removal team"],
    location: "Hamilton to Taupo",
    trip: "hamilton-taupo",
    image: "/work/hamilton-to-taupo-move-route-map.webp",
    alt: "Satellite map of the driving route from Hamilton to Taupo, passing Cambridge, Tirau, Putaruru and Tokoroa",
    caption:
      "The route for our Hamilton to Taupo move, through Cambridge, Tirau, Putaruru and Tokoroa. A two-person crew on this one. 🗺️ #hamiltonmovers #taupo #intercitymovers Map: Google Maps.",
    blog: "hamilton-to-taupo-movers",
    date: "2026-12-08",
  },
  {
    slug: "hamilton-to-taupo-move-truck-at-the-property",
    title: `${T}: our truck at the property`,
    shortTitle: "Hamilton to Taupo move: truck at the property",
    keywords: ["moving truck with tail lift", "house movers Hamilton", "Hamilton removalists", "Hamilton to Taupo house movers", "two person removal team"],
    location: "Hamilton to Taupo",
    trip: "hamilton-taupo",
    image: "/work/hamilton-to-taupo-move-truck-at-the-property.webp",
    alt: "Move Mate moving truck with its tail lift down parked beside a house in Hamilton before a move to Taupo",
    caption:
      "Truck on site in Hamilton, tail lift down and ready to load for the move to Taupo. A two-person crew on this one. 🚚 #hamiltonmovers #taupo #housemovers",
    blog: "hamilton-to-taupo-movers",
    date: "2026-12-08",
  },
  {
    slug: "hamilton-to-taupo-move-truck-loaded-and-ready",
    title: `${T}: truck loaded and ready`,
    shortTitle: "Hamilton to Taupo move: truck loaded and ready",
    keywords: ["packed moving truck", "chest of drawers removal", "hand trolley moving", "bags and furniture moving", "Hamilton to Taupo furniture movers"],
    location: "Hamilton to Taupo",
    trip: "hamilton-taupo",
    image: "/work/hamilton-to-taupo-move-truck-loaded-and-ready.webp",
    alt: "Rear of a moving truck loaded with bags, a white chest of drawers, furniture and a hand trolley for a Hamilton to Taupo move",
    caption:
      "Bags, drawers, a hand trolley and furniture packed tight and strapped in, ready for the drive from Hamilton to Taupo. 📦 #hamiltonmovers #taupo",
    blog: "hamilton-to-taupo-movers",
    date: "2026-12-08",
  },
  {
    slug: "hamilton-to-taupo-move-tail-lift-and-hand-trolley",
    title: `${T}: tail lift and hand trolley`,
    shortTitle: "Hamilton to Taupo move: tail lift and hand trolley",
    keywords: ["tail lift moving truck", "hand trolley furniture moving", "heavy furniture movers Hamilton", "safe furniture loading", "Hamilton to Taupo removals"],
    location: "Hamilton to Taupo",
    trip: "hamilton-taupo",
    image: "/work/hamilton-to-taupo-move-tail-lift-and-hand-trolley.webp",
    alt: "Moving truck loaded with furniture and a yellow hand trolley, with the tail lift lowered, during a Hamilton to Taupo move",
    caption:
      "The tail lift and hand trolley do the heavy lifting so a two-person crew can load safely. 💪 #furnituremovers #hamilton #taupo",
    blog: "hamilton-to-taupo-movers",
    date: "2026-12-08",
  },
  {
    slug: "hamilton-to-taupo-move-outdoor-furniture-strapped-in",
    title: `${T}: outdoor furniture strapped in`,
    shortTitle: "Hamilton to Taupo move: outdoor furniture strapped in",
    keywords: ["outdoor furniture movers", "wicker furniture removal", "patio furniture moving", "strapped furniture moving truck", "Taupo outdoor furniture removals"],
    location: "Hamilton to Taupo",
    trip: "hamilton-taupo",
    image: "/work/hamilton-to-taupo-move-outdoor-furniture-strapped-in.webp",
    alt: "Black wicker outdoor furniture, chairs and white panels strapped down inside a moving truck for a Hamilton to Taupo move",
    caption:
      "Outdoor furniture, chairs and panels blanketed and strapped to the load rails so nothing shifts on the road to Taupo. 🛋️ #furnituremovers #taupo",
    blog: "hamilton-to-taupo-movers",
    date: "2026-12-08",
  },
  {
    slug: "hamilton-to-taupo-move-load-secured-to-the-rails",
    title: `${T}: load secured to the rails`,
    shortTitle: "Hamilton to Taupo move: load secured to the rails",
    keywords: ["secure load moving truck", "ratchet straps furniture moving", "load restraint removals", "safe furniture transport Waikato", "intercity furniture movers"],
    location: "Hamilton to Taupo",
    trip: "hamilton-taupo",
    image: "/work/hamilton-to-taupo-move-load-secured-to-the-rails.webp",
    alt: "Inside a moving truck: wicker furniture, boxes and white panels held with orange ratchet straps along the load rails",
    caption:
      "Every item held with ratchet straps along the load rails before leaving Hamilton for Taupo. 🔒 #housemovers #intercitymovers #taupo",
    blog: "hamilton-to-taupo-movers",
    date: "2026-12-08",
  },
];

const K = "Hamilton to Kāwhia move";
const kawhiaPosts: WorkPost[] = [
  {
    slug: "hamilton-to-kawhia-move-route-map",
    title: `${K}: the route`,
    shortTitle: "Hamilton to Kāwhia move: the route",
    keywords: ["Hamilton to Kawhia route", "driving route Hamilton to Kawhia", "Pirongia Oparau route", "Hamilton to Kawhia 81 km", "Kawhia removals"],
    location: "Hamilton to Kāwhia",
    trip: "hamilton-kawhia",
    image: "/work/hamilton-to-kawhia-move-route-map.webp",
    alt: "Google Maps route from Hamilton to Kāwhia through Pirongia and Ōpārau, 81 km and 1 hour 27 minutes",
    caption:
      "The route for our Hamilton to Kāwhia move: about 81 km and roughly 1 hr 27 min by Google Maps, through Pirongia and Ōpārau. 🗺️ #hamiltonmovers #kawhia #intercitymovers Map: Google Maps.",
    blog: "hamilton-to-kawhia-movers",
    date: "2026-12-09",
  },
  {
    slug: "hamilton-to-kawhia-move-truck-at-the-property",
    title: `${K}: our truck at the property`,
    shortTitle: "Hamilton to Kāwhia move: truck at the property",
    keywords: ["moving truck with tail lift", "house movers Hamilton", "Hamilton removalists", "Hamilton to Kawhia house movers", "coastal removals Waikato"],
    location: "Hamilton to Kāwhia",
    trip: "hamilton-kawhia",
    image: "/work/hamilton-to-kawhia-move-truck-at-the-property.webp",
    alt: "Moving truck with the tail lift down on a lawn beside a house, loaded with boxes before a Hamilton to Kāwhia move",
    caption:
      "Truck on site with the tail lift down and the load packed in, ready for the drive from Hamilton to Kāwhia. 🚚 #hamiltonmovers #kawhia #housemovers",
    blog: "hamilton-to-kawhia-movers",
    date: "2026-12-09",
  },
  {
    slug: "hamilton-to-kawhia-move-truck-parked-on-the-lawn",
    title: `${K}: truck parked on the lawn`,
    shortTitle: "Hamilton to Kāwhia move: truck parked on the lawn",
    keywords: ["removal truck on site", "Hamilton to Kawhia furniture removals", "tail lift removal truck", "household removals Hamilton", "Kawhia house move"],
    location: "Hamilton to Kāwhia",
    trip: "hamilton-kawhia",
    image: "/work/hamilton-to-kawhia-move-truck-parked-on-the-lawn.webp",
    alt: "Moving truck parked on a lawn with the tail lift down, houses and blue sky behind",
    caption:
      "Our truck parked on the lawn with the tail lift down and the load ready for the road to Kāwhia. ☀️ #furnitureremovals #hamilton #kawhia",
    blog: "hamilton-to-kawhia-movers",
    date: "2026-12-09",
  },
  {
    slug: "hamilton-to-kawhia-move-boxes-on-the-tail-lift",
    title: `${K}: boxes on the tail lift`,
    shortTitle: "Hamilton to Kāwhia move: boxes on the tail lift",
    keywords: ["boxes on tail lift", "moving boxes Hamilton", "narrow driveway removals", "tail lift loading boxes", "carton moving service"],
    location: "Hamilton to Kāwhia",
    trip: "hamilton-kawhia",
    image: "/work/hamilton-to-kawhia-move-boxes-on-the-tail-lift.webp",
    alt: "Boxes stacked on the lowered tail lift of a moving truck at the end of a narrow driveway",
    caption:
      "Boxes lined up on the tail lift at the end of a narrow driveway, ready to go in. 📦 #movingboxes #hamiltonmovers",
    blog: "hamilton-to-kawhia-movers",
    date: "2026-12-09",
  },
  {
    slug: "hamilton-to-kawhia-move-loading-boxes-down-the-driveway",
    title: `${K}: loading down the driveway`,
    shortTitle: "Hamilton to Kāwhia move: loading down the driveway",
    keywords: ["tight driveway removal truck", "driveway loading removal truck", "stacked cartons moving", "tail lift driveway loading", "Hamilton house removals boxes"],
    location: "Hamilton to Kāwhia",
    trip: "hamilton-kawhia",
    image: "/work/hamilton-to-kawhia-move-loading-boxes-down-the-driveway.webp",
    alt: "Cartons on a moving truck's tail lift beside a wooden fence under trees",
    caption:
      "Cartons stacked on the tail lift beside the fence, loading the truck from a tight driveway. 💪 #removals #hamilton #kawhia",
    blog: "hamilton-to-kawhia-movers",
    date: "2026-12-09",
  },
  {
    slug: "hamilton-to-kawhia-move-packed-with-boxes-and-fishing-rods",
    title: `${K}: boxes and fishing rods loaded`,
    shortTitle: "Hamilton to Kāwhia move: boxes and fishing rods loaded",
    keywords: ["fishing gear removals", "boxes and cartons removal", "roller track moving truck", "packed removal truck", "hand trolley moving"],
    location: "Hamilton to Kāwhia",
    trip: "hamilton-kawhia",
    image: "/work/hamilton-to-kawhia-move-packed-with-boxes-and-fishing-rods.webp",
    alt: "Inside a moving truck: stacked boxes, fishing rods, a spirit level, a hand trolley and a roller track",
    caption:
      "Boxes of every size, fishing rods, a spirit level and a hand trolley, all packed in around the roller track. 🎣 #movers #kawhia #hamiltonmovers",
    blog: "hamilton-to-kawhia-movers",
    date: "2026-12-09",
  },
  {
    slug: "hamilton-to-kawhia-move-loaded-with-boxes-and-gym-gear",
    title: `${K}: boxes and gym gear loaded`,
    shortTitle: "Hamilton to Kāwhia move: boxes and gym gear loaded",
    keywords: ["cross trainer moving", "exercise equipment removals", "gym equipment movers", "kitchen appliance moving", "boxes and appliances removals"],
    location: "Hamilton to Kāwhia",
    trip: "hamilton-kawhia",
    image: "/work/hamilton-to-kawhia-move-loaded-with-boxes-and-gym-gear.webp",
    alt: "Rear of a moving truck packed with boxes, a slow cooker, a fan and a cross trainer",
    caption:
      "Boxes, a slow cooker, a fan and a cross trainer packed in, with straps on hand for the road to Kāwhia. 📦 #housemovers #hamilton #kawhia",
    blog: "hamilton-to-kawhia-movers",
    date: "2026-12-09",
  },
];

const H = "Hamilton 3 bedroom house move";
const hamilton3Posts: WorkPost[] = [
  {
    slug: "hamilton-3-bedroom-house-move-truck-on-site",
    title: `${H}: our truck on site`,
    shortTitle: "Hamilton 3 bedroom house move: truck on site",
    keywords: ["removal truck on site Hamilton", "house move truck arrival", "Hamilton local removals", "two person removal team", "3 bedroom house move Hamilton"],
    location: "Hamilton",
    trip: "hamilton-3-bedroom",
    image: "/work/hamilton-3-bedroom-house-move-truck-on-site.webp",
    alt: "Move Mate Relocations truck parked at a Hamilton property before a 3 bedroom house move",
    caption:
      "Our truck on site in Hamilton for a 3 bedroom house move: two movers, one truck and about four hours start to finish. 🚚 #hamiltonmovers #housemovers",
    blog: "3-bedroom-house-movers-hamilton",
    date: "2026-12-10",
  },
  {
    slug: "hamilton-3-bedroom-house-move-truck-loaded-at-the-property",
    title: `${H}: loading at the property`,
    shortTitle: "Hamilton 3 bedroom house move: loading the truck",
    keywords: ["moving truck loading Hamilton", "tail lift moving truck", "driveway loading removals", "Hamilton house relocation", "house loading removals"],
    location: "Hamilton",
    trip: "hamilton-3-bedroom",
    image: "/work/hamilton-3-bedroom-house-move-truck-loaded-at-the-property.webp",
    alt: "Moving truck with the tail lift down on a driveway in Hamilton, loaded with a boxed appliance and furniture blankets",
    caption:
      "Loading up at the property with the tail lift down. A 3 bedroom Hamilton house move handled by two movers in about four hours. #hamiltonremovals #housemovers",
    blog: "3-bedroom-house-movers-hamilton",
    date: "2026-12-10",
  },
  {
    slug: "hamilton-3-bedroom-house-move-fridge-freezer-and-cabinet-loaded",
    title: `${H}: fridge freezer and cabinet loaded`,
    shortTitle: "Hamilton 3 bedroom move: fridge freezer and cabinet",
    keywords: ["fridge freezer movers Hamilton", "refrigerator removal Hamilton", "wooden cabinet moving", "appliance removals Hamilton", "furniture blankets moving"],
    location: "Hamilton",
    trip: "hamilton-3-bedroom",
    image: "/work/hamilton-3-bedroom-house-move-fridge-freezer-and-cabinet-loaded.webp",
    alt: "Inside a moving truck: a boxed fridge freezer, a solid timber cabinet, a wooden door and a boxed washing machine held with straps and blankets",
    caption:
      "A boxed fridge freezer, a solid timber cabinet, a wooden door and a washing machine, blanketed and strapped in. 🧊 #applianceremoval #hamiltonmovers",
    blog: "3-bedroom-house-movers-hamilton",
    date: "2026-12-10",
  },
  {
    slug: "hamilton-3-bedroom-house-move-washing-machine-strapped-in",
    title: `${H}: washing machine strapped in`,
    shortTitle: "Hamilton 3 bedroom move: washing machine strapped",
    keywords: ["washing machine movers Hamilton", "appliance moving Hamilton", "ratchet strap appliance moving", "boxed appliance removals", "load restraint straps"],
    location: "Hamilton",
    trip: "hamilton-3-bedroom",
    image: "/work/hamilton-3-bedroom-house-move-washing-machine-strapped-in.webp",
    alt: "Close-up of a boxed washing machine held with a yellow ratchet strap inside a moving truck, with a timber cabinet and door behind it",
    caption:
      "The washing machine stays in its box and is held with yellow ratchet straps, with the cabinet and door secured behind it. 🔒 #hamilton #removals",
    blog: "3-bedroom-house-movers-hamilton",
    date: "2026-12-10",
  },
  {
    slug: "hamilton-3-bedroom-house-move-load-secured-with-straps-and-blankets",
    title: `${H}: load secured with straps and blankets`,
    shortTitle: "Hamilton 3 bedroom move: straps and blankets",
    keywords: ["moving blankets and straps", "secured removal load", "roller track moving truck", "furniture protection removals", "wardrobe and cabinet moving"],
    location: "Hamilton",
    trip: "hamilton-3-bedroom",
    image: "/work/hamilton-3-bedroom-house-move-load-secured-with-straps-and-blankets.webp",
    alt: "Moving truck load secured with grey moving blankets, a roller track on the floor and ratchet straps along the rails",
    caption:
      "Blankets between pieces, a roller track on the floor and straps along the rails keep the load steady. 💪 #housemovers #hamilton",
    blog: "3-bedroom-house-movers-hamilton",
    date: "2026-12-10",
  },
  {
    slug: "hamilton-3-bedroom-house-move-crew-wrapping-with-moving-blankets",
    title: `${H}: moving blankets at work`,
    shortTitle: "Hamilton 3 bedroom move: moving blankets at work",
    keywords: ["moving blankets removal", "furniture wrapping Hamilton", "removal crew at work", "house contents protection moving", "3 bedroom move Hamilton crew"],
    location: "Hamilton",
    trip: "hamilton-3-bedroom",
    image: "/work/hamilton-3-bedroom-house-move-crew-wrapping-with-moving-blankets.webp",
    alt: "Mover holding a grey moving blanket beside a loaded truck during a Hamilton house move",
    caption:
      "Moving blankets going over the furniture before the truck leaves. 🧺 #hamiltonmovers #furnituremovers",
    blog: "3-bedroom-house-movers-hamilton",
    date: "2026-12-10",
  },
];

/**
 * Newest first. Array order breaks ties (same date), so the trip listed
 * first below shows first.
 */
export const workPosts: WorkPost[] = [...hamilton3Posts, ...kawhiaPosts, ...taupoPosts, ...rototunaPosts, ...aucklandHuntlyPosts, ...mokauPosts].sort(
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

export const tripOf = (post: WorkPost) => trips.find((t) => t.id === post.trip)!;

/**
 * Unique meta keywords for a post: its own terms first, then its trip's
 * location terms, then the brand. De-duplicated (case-insensitive), max 10.
 */
export function workKeywords(post: WorkPost) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const k of [...post.keywords, ...tripOf(post).keywords, "Move Mate Relocations NZ"]) {
    const key = k.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(k);
    }
  }
  return out.slice(0, 10);
}
