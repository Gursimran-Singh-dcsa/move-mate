export type SeoBlog = {
  slug: string;
  keyword: string;
  city: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for cropped card/hero images (default "center"). */
  imagePosition?: string;
  /** Extra meta keywords for this article (merged with the defaults). */
  keywords?: string[];
  /** Headline numbers shown as a "job at a glance" strip. */
  stats?: Array<{ label: string; value: string }>;
  /** Long-form article body, rendered before the planning section. */
  sections?: Array<{ heading: string; paragraphs: string[] }>;
  /** Extra photos shown inside the article. */
  gallery?: Array<{ src: string; alt: string; caption: string }>;
  /**
   * Social share image (1200x630) used for Open Graph/Twitter. Made with
   * scripts/make-blog-share-image.mjs. Falls back to `image` when not set.
   */
  ogImage?: string;
  /** Publish date (YYYY-MM-DD). Blogs are listed newest first. */
  date: string;
  /** Date of the last real edit (YYYY-MM-DD), for the sitemap. Falls back to `date`. */
  updated?: string;
  title: string;
  description: string;
  /** Search-result title/description (page <title> and meta). Falls back to title/description. */
  metaTitle?: string;
  metaDescription?: string;
  intro: string;
  planningTitle: string;
  planningPoints: string[];
  checklistTitle: string;
  checklistItems: string[];
  faq: Array<{ question: string; answer: string }>;
};

const blogEntries: SeoBlog[] = [
  {
    slug: "3-bedroom-house-movers-hamilton",
    date: "2026-12-10",
    keyword: "Intercity movers Hamilton",
    city: "Hamilton",
    image: "/work/hamilton-3-bedroom-house-move-truck-on-site.webp",
    imageAlt: "Move Mate Relocations truck parked at a Hamilton property before a 3 bedroom house move",
    imagePosition: "50% 62%",
    ogImage: "/blog/og/3-bedroom-house-movers-hamilton.jpg",
    keywords: [
      "3 bedroom house movers Hamilton",
      "3 bedroom house move Hamilton",
      "Hamilton house movers",
      "Hamilton removalists",
      "intercity movers Hamilton", "intercity house movers Hamilton", "intercity removals Hamilton",
      "house removals Hamilton",
      "two man removal team Hamilton",
      "2 movers 3 bedroom house",
      "how long does a 3 bedroom house move take",
      "Hamilton moving company",
      "fridge freezer movers Hamilton",
      "washing machine movers Hamilton",
      "3 bedroom house removal cost Hamilton",
      "Hamilton house relocation",
    ],
    title: "Intercity Movers Hamilton: A 3 Bedroom House Move in About 4 Hours with 2 Movers",
    metaTitle: "Intercity Movers Hamilton: 3 Bedroom House | Move Mate",
    description: "How two movers and one truck handled an intercity Hamilton move of a 3 bedroom house in about four hours: loading, blankets, straps and appliances, with photos.",
    metaDescription: "Intercity movers in Hamilton: see how two movers and one truck moved a 3 bedroom house in about four hours, with photos from the job.",
    intro: "A 3 bedroom home means beds, wardrobes, a fridge freezer, a washing machine and dozens of boxes, whichever way you are heading. Our recent intercity Hamilton move was handled by two movers and one truck in about four hours. Here is how the day worked, and what to know before you book an intercity move.",
    stats: [
      {
        label: "Job",
        value: "3 bedroom house",
      },
      {
        label: "Move type",
        value: "Intercity",
      },
      {
        label: "Where",
        value: "Hamilton",
      },
      {
        label: "Crew",
        value: "2 movers",
      },
      {
        label: "Time",
        value: "About 4 hours",
      },
      {
        label: "Truck",
        value: "Tail lift + roller track",
      },
      {
        label: "When",
        value: "December 2026",
      },
    ],
    sections: [
      {
        heading: "A 3 bedroom house move in Hamilton, start to finish in about four hours",
        paragraphs: [
          "The truck pulled up at the property, the tail lift went down and two of us got to work. Start to finish, the 3 bedroom move took about four hours.",
          "On a move like this, most of the time goes into loading and unloading. That is why a well-organised crew and the right equipment make such a difference to how quickly a house move gets done.",
        ],
      },
      {
        heading: "Two movers, one truck: how the work is split",
        paragraphs: [
          "With two movers the jobs are shared. Typically one person builds the load inside the truck, deciding what goes where so heavy items sit low and nothing leans, while the other carries items out of the house and passes them up.",
          "The tail lift and the roller track on the truck floor do much of the heavy lifting. The tail lift takes bulky items from the ground up to the truck bed, and the roller track lets heavy pieces slide into position instead of being dragged.",
        ],
      },
      {
        heading: "Protecting appliances and timber furniture",
        paragraphs: [
          "This load included a boxed fridge freezer, a boxed washing machine, a solid timber cabinet and a wooden door. Appliances travel best upright in their boxes, and timber furniture needs padding, so grey moving blankets went between pieces and over the surfaces most likely to rub.",
          "A boxed fridge freezer stood upright against the front wall, the cabinet and door sat beside it, and the washing machine sat nearest the tail lift, held with a yellow ratchet strap.",
        ],
      },
      {
        heading: "Strapped, not just stacked",
        paragraphs: [
          "Ratchet straps along the rails inside the truck tied the load off, including a yellow strap around the boxed washing machine. Whatever the distance, a load that can shift will shift: on corners, at speed bumps and when braking.",
          "If you are comparing house movers in Hamilton, ask how the load is secured. Blankets and straps are what separate a stacked load from a secured one.",
        ],
      },
      {
        heading: "Quotes for an intercity 3 bedroom house move",
        paragraphs: [
          "Every move is different, so we quote on volume, access and time. The number of bedrooms is a useful guide, but stairs, parking, large appliances and the distance between the two addresses all change how long a move takes.",
          "You will get a clear price before the truck arrives.",
        ],
      },
      {
        heading: "Planning an intercity move from Hamilton?",
        paragraphs: [
          "We are based in Te Kauwhata and move households across Hamilton and the Waikato. Whether it is a 3 bedroom house or something smaller, or a longer run such as Hamilton to Taupo or Hamilton to Kāwhia, tell us what you are moving and where, and we will quote for it.",
        ],
      },
    ],
    gallery: [
      {
        src: "/work/hamilton-3-bedroom-house-move-truck-loaded-at-the-property.webp",
        alt: "Moving truck with the tail lift down on a driveway in Hamilton, loaded with a boxed appliance and furniture blankets",
        caption: "At the property with the tail lift down and the first items loaded.",
      },
      {
        src: "/work/hamilton-3-bedroom-house-move-fridge-freezer-and-cabinet-loaded.webp",
        alt: "Inside a moving truck: a boxed fridge freezer, a solid timber cabinet, a wooden door and a boxed washing machine held with straps and blankets",
        caption: "A boxed fridge freezer, timber cabinet, wooden door and washing machine, blanketed and strapped in.",
      },
      {
        src: "/work/hamilton-3-bedroom-house-move-washing-machine-strapped-in.webp",
        alt: "Close-up of a boxed washing machine held with a yellow ratchet strap inside a moving truck, with a timber cabinet and door behind it",
        caption: "The washing machine stays boxed and is held with yellow ratchet straps.",
      },
      {
        src: "/work/hamilton-3-bedroom-house-move-load-secured-with-straps-and-blankets.webp",
        alt: "Moving truck load secured with grey moving blankets, a roller track on the floor and ratchet straps along the rails",
        caption: "Blankets between pieces, a roller track on the floor and straps along the rails.",
      },
      {
        src: "/work/hamilton-3-bedroom-house-move-crew-wrapping-with-moving-blankets.webp",
        alt: "Mover holding a grey moving blanket beside a loaded truck during a Hamilton house move",
        caption: "Moving blankets going over the furniture before the truck leaves.",
      },
    ],
    planningTitle: "How to plan an intercity 3 bedroom house move",
    planningPoints: [
      "Tell us the number of bedrooms and any big items, such as a fridge freezer, washing machine or wardrobes, when you ask for a quote.",
      "Keep appliances in their original boxes if you still have them; if not, tell us so we can pad and strap them properly.",
      "Defrost and dry the fridge freezer and drain the washing machine the day before.",
      "Take apart beds and tall furniture where you can, and ask us if you are unsure.",
      "Reserve parking and clear the driveway for the truck and tail lift at both addresses.",
    ],
    checklistTitle: "Intercity house move checklist",
    checklistItems: [
      "Keep keys, documents, medication and valuables with you, not in the truck.",
      "Label boxes by room so unloading at the new house is quick.",
      "Disconnect appliances and empty the freezer the day before.",
      "Clear a path from the door to the truck at both ends.",
      "Confirm the start time and both addresses with your movers.",
    ],
    faq: [
      {
        question: "How long does a 3 bedroom intercity move from Hamilton take?",
        answer: "Our recent intercity Hamilton move of a 3 bedroom house took about four hours with two movers and one truck. The time depends on how much you have, stairs and access at both houses, and how far apart they are.",
      },
      {
        question: "How many movers do I need for a 3 bedroom house?",
        answer: "Two movers with a tail lift truck handled our recent Hamilton 3 bedroom move. For larger loads, lots of stairs or very heavy items we may suggest more help, so tell us what you are moving when you ask for a quote.",
      },
      {
        question: "Do you move fridge freezers and washing machines?",
        answer: "Yes. On our recent job a boxed fridge freezer and a boxed washing machine travelled upright, with moving blankets between pieces and ratchet straps holding them in place.",
      },
      {
        question: "Do you do intercity moves from Hamilton?",
        answer: "Yes. We move households in and out of Hamilton, including longer runs such as Hamilton to Taupo and Hamilton to Kāwhia, as well as moves around Hamilton itself.",
      },
      {
        question: "How do I get a quote for an intercity move from Hamilton?",
        answer: "Call us, email us or use the quote form with your pick-up and drop-off addresses and a rough list of items, and we will reply with a clear price.",
      },
    ],
  },
  {
    slug: "hamilton-to-taupo-movers",
    date: "2026-12-10",
    keyword: "Hamilton to Taupo movers",
    city: "Taupo",
    image: "/work/hamilton-to-taupo-move-truck-at-the-property.webp",
    imageAlt: "Move Mate Relocations truck with the tail lift down beside a house in Hamilton before a move to Taupo",
    imagePosition: "50% 45%",
    ogImage: "/blog/og/hamilton-to-taupo-movers.jpg",
    keywords: [
      "Hamilton to Taupo movers",
      "Hamilton to Taupo removalists",
      "Hamilton to Taupo furniture movers",
      "Hamilton to Taupo house movers",
      "Hamilton to Taupo removals",
      "Taupo movers and removalists",
      "moving from Hamilton to Taupo",
      "Hamilton to Taupo moving company",
      "Taupo furniture removals",
      "house movers Hamilton",
      "two man removal team Waikato",
      "intercity movers Waikato to Taupo",
      "Hamilton to Taupo moving cost",
      "Taupo removalists",
    ],
    title: "Hamilton to Taupo Movers: A Day on the Road with Our Two-Person Crew",
    metaTitle: "Hamilton to Taupo Movers & Removalists | Move Mate",
    description: "The story of a recent Hamilton to Taupo move: how our two-person crew loaded, strapped and drove a household south through Cambridge, Tirau and Tokoroa.",
    metaDescription: "Moving from Hamilton to Taupo? See how our two-person crew loaded, strapped and drove a household south via Cambridge, Tirau and Tokoroa.",
    intro: "It starts the same way every time: a truck backed onto a driveway in Hamilton, the tail lift lowered, and a long drive south to Taupo ahead. In early December our two-person crew took on exactly that run. Here is how a Hamilton to Taupo move works from the first box to the last strap, and what to expect if you are planning one.",
    stats: [
      {
        label: "Route",
        value: "Hamilton to Taupo",
      },
      {
        label: "Crew",
        value: "2 movers",
      },
      {
        label: "Truck",
        value: "Tail lift + load rails",
      },
      {
        label: "Via",
        value: "Cambridge, Tirau, Tokoroa",
      },
      {
        label: "When",
        value: "December 2026",
      },
    ],
    sections: [
      {
        heading: "Hamilton to Taupo: where the move started",
        paragraphs: [
          "The day began in Hamilton, with our truck parked beside the house and the tail lift lowered, ready to load. Two of us, one truck and a household that needed to make the trip south to Taupo, around 150 kilometres away.",
          "This load was a good mix of what people really move: black wicker outdoor furniture, stacked chairs, white panels and a chest of drawers, plus bags, boxes and a hand trolley to help get it all out the door.",
        ],
      },
      {
        heading: "Loading with two people: the tail lift and the hand trolley",
        paragraphs: [
          "A two-person crew makes sense when the right equipment does the heavy lifting. The tail lift takes bulky pieces from the ground up to the truck bed without anyone carrying them up a ramp, and the hand trolley moves boxes, bags and drawers in a few trips instead of dozens.",
          "Large, awkward items such as outdoor furniture go in first against the front wall, with moving blankets between pieces so wicker and finishes are not rubbed during the drive. Boxes and softer items fill the gaps on top.",
        ],
      },
      {
        heading: "Strapped to the rails, not just stacked",
        paragraphs: [
          "Every layer was tied off with orange ratchet straps along the load rails inside the truck. Straps stop a load shifting on corners and hills, and on a run that includes long highway stretches and a few climbs, that matters more than people expect.",
          "If you are comparing Hamilton to Taupo removalists, ask how the load is secured. Rails and straps are the difference between a load that arrives where it was stacked and one that has moved around for two hours.",
        ],
      },
      {
        heading: "The road to Taupo: Cambridge, Tirau, Putaruru and Tokoroa",
        paragraphs: [
          "From Hamilton the route heads south through Tamahere, Cambridge and Karapiro, then on through Tirau, Putaruru and Tokoroa and past Kinleith, Atiamuri and Oruanui, before the road reaches Taupo and the lake.",
          "That is mostly state highway driving, so a loaded truck is slower than a car. Most drivers plan on about two hours for the trip in a car. Add loading, unloading and breaks and a Hamilton to Taupo move is a full-day job.",
        ],
      },
      {
        heading: "Why a local crew suits a Hamilton to Taupo move",
        paragraphs: [
          "One crew loads in Hamilton, drives the route and unloads in Taupo, so the people who know where everything is packed are the same people who carry it in at the other end.",
          "We quote on volume, distance and access, so you get a clear price before the truck arrives.",
        ],
      },
      {
        heading: "Moving on the Hamilton to Taupo route?",
        paragraphs: [
          "We are based in Te Kauwhata and move households around Hamilton, Rototuna, Huntly, Auckland, Mokau and beyond, and the Taupo run is one of the longer routes on our map. If your pick-up or drop-off is somewhere along the way, such as Cambridge, Tirau, Putaruru or Tokoroa, tell us when you ask for a quote.",
        ],
      },
    ],
    gallery: [
      {
        src: "/work/hamilton-to-taupo-move-route-map.webp",
        alt: "Satellite map of the driving route from Hamilton to Taupo, passing Cambridge, Tirau, Putaruru and Tokoroa",
        caption: "The route: Hamilton south through Cambridge, Tirau, Putaruru and Tokoroa to Taupo. Map: Google Maps.",
      },
      {
        src: "/work/hamilton-to-taupo-move-truck-loaded-and-ready.webp",
        alt: "Rear of a moving truck loaded with bags, a white chest of drawers, furniture and a hand trolley for a Hamilton to Taupo move",
        caption: "Loaded in Hamilton: bags, drawers, furniture and the hand trolley packed tight.",
      },
      {
        src: "/work/hamilton-to-taupo-move-outdoor-furniture-strapped-in.webp",
        alt: "Black wicker outdoor furniture, chairs and white panels strapped down inside a moving truck for a Hamilton to Taupo move",
        caption: "Outdoor furniture, chairs and panels strapped in for the road to Taupo.",
      },
      {
        src: "/work/hamilton-to-taupo-move-load-secured-to-the-rails.webp",
        alt: "Inside a moving truck: wicker furniture, boxes and white panels held with orange ratchet straps along the load rails",
        caption: "Ratchet straps along the load rails keep everything where it was stacked.",
      },
    ],
    planningTitle: "How to plan a Hamilton to Taupo move",
    planningPoints: [
      "Book early for Fridays, weekends and school holidays so you get the day you want.",
      "Measure large items such as outdoor sets and wardrobes against doorways and stairs at both ends.",
      "Tell us about access in Hamilton and Taupo: steep driveways, narrow streets, gates, stairs or lifts.",
      "Pack small, loose items in boxes or bags so the tail lift and trolley can move them in fewer trips.",
      "Allow for highway traffic and roadworks between Cambridge and Tokoroa, and keep your phone handy on the day.",
    ],
    checklistTitle: "Hamilton to Taupo moving day checklist",
    checklistItems: [
      "Keep keys, documents, medication and valuables with you, not in the truck.",
      "Label boxes by room so unloading in Taupo is quick.",
      "Empty and defrost the freezer and disconnect appliances the day before.",
      "Clear a path from the door to the truck at both ends.",
      "Confirm the pick-up time and your new Taupo address with the crew.",
    ],
    faq: [
      {
        question: "Do you do Hamilton to Taupo moves?",
        answer: "Yes. Our crew moves households between Hamilton and Taupo, loading in Hamilton and unloading at your Taupo address. If your pick-up or drop-off is along the way, such as Cambridge, Tirau, Putaruru or Tokoroa, tell us and we will quote for it.",
      },
      {
        question: "How long does a Hamilton to Taupo move take?",
        answer: "Taupo is around 150 kilometres from Hamilton, which most drivers plan as about two hours in a car. A loaded truck is slower, and loading and unloading take time at each end, so plan for a full day.",
      },
      {
        question: "How many movers will I need?",
        answer: "Crew size depends on volume, stairs and access. Our recent Hamilton to Taupo move was handled by a two-person crew with a tail lift truck, a hand trolley and ratchet straps.",
      },
      {
        question: "Can you move outdoor furniture and appliances?",
        answer: "Yes. Our recent Taupo load included wicker outdoor furniture, chairs, panels, a chest of drawers, bags and boxes, all packed with blankets and strapped in place for the drive.",
      },
      {
        question: "How do I get a quote for a Hamilton to Taupo move?",
        answer: "Call us, email us or use the quote form with your Hamilton pick-up and Taupo drop-off addresses and a rough list of items, and we will reply with a clear price.",
      },
    ],
  },
  {
    slug: "hamilton-to-kawhia-movers",
    date: "2026-12-10",
    keyword: "Hamilton to Kawhia movers",
    city: "Kawhia",
    image: "/work/hamilton-to-kawhia-move-truck-parked-on-the-lawn.webp",
    imageAlt: "Move Mate Relocations truck parked on a lawn with the tail lift down before a Hamilton to Kāwhia move",
    imagePosition: "50% 68%",
    ogImage: "/blog/og/hamilton-to-kawhia-movers.jpg",
    keywords: [
      "Hamilton to Kawhia movers",
      "Hamilton to Kāwhia movers",
      "Hamilton to Kawhia removalists",
      "Kāwhia removalists",
      "Kawhia movers and removalists",
      "Hamilton to Kawhia furniture movers",
      "Hamilton to Kawhia house movers",
      "moving from Hamilton to Kawhia",
      "Hamilton to Kawhia removals",
      "furniture removals Kawhia",
      "coastal removals Waikato",
      "rural removalists Waikato",
      "house movers Hamilton",
      "Kāwhia moving company",
    ],
    title: "Hamilton to Kāwhia Movers: Boxes, Fishing Rods and an 81 km Run to the Harbour",
    metaTitle: "Hamilton to Kāwhia Movers & Removalists | Move Mate",
    description: "The story of a recent Hamilton to Kāwhia move: cartons, fishing rods, gym gear and a hand trolley loaded in Hamilton, then 81 kilometres out to the west-coast harbour.",
    metaDescription: "Moving from Hamilton to Kāwhia? See how our crew loaded a truck and made the 81 km run via Pirongia and Ōpārau, with the route and job photos.",
    intro: "Kāwhia is a small harbourside township on the west coast, and getting a household there means leaving Hamilton behind and heading out through rural Waikato. In December our crew did exactly that: a truck full of cartons, fishing rods, appliances and gym gear, 81 kilometres from Hamilton to Kāwhia. This is how the move went, and what to know if you are planning your own.",
    stats: [
      {
        label: "Route",
        value: "Hamilton to Kāwhia",
      },
      {
        label: "Distance",
        value: "81 km",
      },
      {
        label: "Drive (car)",
        value: "About 1 hr 27 min",
      },
      {
        label: "Via",
        value: "Pirongia, Ōpārau",
      },
      {
        label: "Loaded",
        value: "Boxes, appliances, fishing gear",
      },
      {
        label: "When",
        value: "December 2026",
      },
    ],
    sections: [
      {
        heading: "Hamilton to Kāwhia: a run out to the coast",
        paragraphs: [
          "Google Maps put the trip at 81 kilometres and about an hour and twenty-seven minutes by car. The route leaves Hamilton through Pirongia, carries on along the rural road past Puketotara and Ōpārau, and ends at Kāwhia on the harbour.",
          "A loaded truck takes longer than a car, and the last stretch is quiet rural road, so it pays to plan the route before you leave.",
        ],
      },
      {
        heading: "Loading in Hamilton: a narrow driveway and a tail lift",
        paragraphs: [
          "Not every pick-up has room for a truck at the door. This one was down a narrow driveway between a wooden fence and mature trees, with the truck at the end of the drive and the tail lift lowered. Cartons were stacked on the lift and brought up to the truck bed without being carried up a ramp.",
          "Check access with your movers early. Gates, overhanging branches and tight turns are easy to deal with when they are planned for.",
        ],
      },
      {
        heading: "What went into the truck",
        paragraphs: [
          "The load was classic household: stacked cartons of every size, a slow cooker, a fan, a spirit level, fishing rods and a cross trainer, plus the hand trolley that does a lot of the work on moving day.",
          "Cartons were packed in around the roller track on the truck floor, the rods were kept along the side wall and heavier items stayed low. Straps hung on the rails, ready to tie everything off before the drive.",
        ],
      },
      {
        heading: "The road to Kāwhia",
        paragraphs: [
          "From Hamilton the road heads out to Pirongia, where Mount Pirongia fills the skyline, then runs through farmland and bush via Ōpārau to Kāwhia Harbour.",
          "Google Maps also flagged roadworks along the route that day, a good reminder to check the way ahead and allow extra time on rural roads.",
        ],
      },
      {
        heading: "Moving to or from Kāwhia: what to plan for",
        paragraphs: [
          "Kāwhia is rural and coastal, so a few things are worth planning. Confirm driveway and gate access with your movers, protect mattresses and upholstery with blankets and covers, and allow for a longer day, because the drive each way is over an hour even in a car.",
          "We quote on volume, distance and access, so you get a clear price before the truck arrives.",
        ],
      },
      {
        heading: "We move Hamilton to Kāwhia and the places in between",
        paragraphs: [
          "We are based in Te Kauwhata and work across the Waikato, including Hamilton, Rototuna and Huntly, and out to rural destinations such as Mokau and Kāwhia. If you are in Pirongia or Ōpārau, or anywhere on the way, tell us when you ask for a quote.",
        ],
      },
    ],
    gallery: [
      {
        src: "/work/hamilton-to-kawhia-move-route-map.webp",
        alt: "Google Maps route from Hamilton to Kāwhia through Pirongia and Ōpārau, 81 km and 1 hour 27 minutes",
        caption: "The route: 81 km from Hamilton through Pirongia and Ōpārau to Kāwhia. Map: Google Maps.",
      },
      {
        src: "/work/hamilton-to-kawhia-move-truck-at-the-property.webp",
        alt: "Moving truck with the tail lift down on a lawn beside a house, loaded with boxes before a Hamilton to Kāwhia move",
        caption: "On site in Hamilton with the tail lift down and the load packed in.",
      },
      {
        src: "/work/hamilton-to-kawhia-move-boxes-on-the-tail-lift.webp",
        alt: "Boxes stacked on the lowered tail lift of a moving truck at the end of a narrow driveway",
        caption: "Boxes lined up on the tail lift at the end of a narrow driveway.",
      },
      {
        src: "/work/hamilton-to-kawhia-move-packed-with-boxes-and-fishing-rods.webp",
        alt: "Inside a moving truck: stacked boxes, fishing rods, a spirit level, a hand trolley and a roller track",
        caption: "Boxes, fishing rods, a spirit level and a hand trolley packed in around the roller track.",
      },
      {
        src: "/work/hamilton-to-kawhia-move-loaded-with-boxes-and-gym-gear.webp",
        alt: "Rear of a moving truck packed with boxes, a slow cooker, a fan and a cross trainer",
        caption: "Boxes, a slow cooker, a fan and a cross trainer, with straps on hand for the road.",
      },
    ],
    planningTitle: "How to plan a Hamilton to Kāwhia move",
    planningPoints: [
      "Confirm access at both ends: driveway width, gates, overhanging trees and where the truck can park.",
      "Pack cartons to a manageable weight and label each one by room.",
      "Tell us about long or awkward items such as fishing rods, tools and gym equipment so they travel safely along the truck wall.",
      "Allow extra time for a rural drive of about 81 kilometres each way.",
      "Check the weather and cover mattresses and upholstery for the coastal drive.",
    ],
    checklistTitle: "Hamilton to Kāwhia moving day checklist",
    checklistItems: [
      "Keep keys, documents, medication and valuables with you, not in the truck.",
      "Label cartons by room so unloading in Kāwhia is quick.",
      "Disconnect appliances and empty the freezer the day before.",
      "Clear a path from the door to the truck at both ends.",
      "Confirm the pick-up time and your Kāwhia address with the crew.",
    ],
    faq: [
      {
        question: "Do you do Hamilton to Kāwhia moves?",
        answer: "Yes. We move households between Hamilton and Kāwhia, loading in Hamilton and unloading at your Kāwhia address. If you are in Pirongia, Ōpārau or somewhere else along the way, tell us and we will quote for it.",
      },
      {
        question: "How far is Hamilton from Kāwhia?",
        answer: "About 81 kilometres by road, which Google Maps put at around an hour and twenty-seven minutes by car on the day of our recent move. A loaded truck takes longer.",
      },
      {
        question: "Can you move fishing gear, tools and gym equipment?",
        answer: "Yes. Our recent Kāwhia load included fishing rods, a spirit level and a cross trainer alongside cartons and appliances. Tell us about long or awkward items when you ask for a quote.",
      },
      {
        question: "Can you load from a narrow driveway?",
        answer: "Yes. A tail lift truck, a hand trolley and a plan for access mean we can load from tight driveways. Tell us about gates, trees and slopes when you book.",
      },
      {
        question: "How do I get a quote for a Hamilton to Kāwhia move?",
        answer: "Call us, email us or use the quote form with your Hamilton pick-up and Kāwhia drop-off addresses and a rough list of items, and we will reply with a clear price.",
      },
    ],
  },
  {
    slug: "4-bedroom-house-move-mokau-to-waikura-valley",
    date: "2026-11-23",
    keyword: "4 bedroom house movers Mokau",
    city: "Mokau",
    image: "/blog/4-bedroom-house-move-mokau-to-waikura-valley-crew-loading-in-rain.jpeg",
    imageAlt:
      "Move Mate Relocations crew member loading the truck in the rain during a 4 bedroom house move from Mokau to Waikura Valley",
    imagePosition: "50% 28%",
    keywords: [
      "Mokau to Waikura Valley furniture movers",
      "Mokau furniture movers",
      "Waikura Valley furniture movers",
      "Mokau to Waikura Valley house movers",
      "Mokau to Waikura Valley removalists",
      "4 bedroom house movers Mokau",
      "4 bedroom house move Waikura Valley",
      "house movers Mokau",
      "removalists Mokau",
      "rural furniture movers New Zealand",
      "affordable furniture movers Waikato",
      "furniture movers in the rain NZ",
      "cheap house movers Mokau",
      "furniture removal Mokau",
    ],
    title:
      "4 Bedroom House Move from Mokau to Waikura Valley: On Time, Rain or Shine",
    description:
      "How Move Mate Relocations moved a 4 bedroom house from Mokau to Waikura Valley in heavy rain: on time, zero damaged items and a cost-effective rate.",
    intro:
      "Rain was forecast, the roads were wet, and the client had a full 4 bedroom house to move from Mokau to Waikura Valley. We loaded on time, arrived on time and delivered every item undamaged, at a rate that kept the move affordable.",
    stats: [
      { label: "Job", value: "4 bedroom house" },
      { label: "Route", value: "Mokau to Waikura Valley" },
      { label: "Pick-up", value: "3 hours" },
      { label: "Travel to destination", value: "7 hours" },
      { label: "Damaged items", value: "0" },
      { label: "Conditions", value: "Heavy rain" },
    ],
    sections: [
      {
        heading: "Moving a 4 bedroom house from Mokau to Waikura Valley",
        paragraphs: [
          "A 4 bedroom house means beds, wardrobes, couches, a dining setup, appliances and dozens of boxes. Add a rural route and rainy weather and most people expect delays. This move was a good reminder of why careful planning matters more than the forecast.",
          "Our Move Mate Relocations team picked up in Mokau and delivered to Waikura Valley on the day we promised, with the whole house loaded, secured and unloaded as planned.",
        ],
      },
      {
        heading: "Rain could not stop us",
        paragraphs: [
          "It rained throughout the move. Rather than pausing, we adjusted: furniture blankets went on first, items were wrapped before they left the house, and our crew kept a steady loading rhythm so nothing sat exposed longer than it had to.",
          "The result was a move that finished on time, with every box, mattress and piece of furniture arriving dry and undamaged.",
        ],
      },
      {
        heading: "3 hours to pick up, 7 hours to your new home",
        paragraphs: [
          "Pick-up took about 3 hours, and the drive to the Waikura Valley destination took about 7 hours. We arrived at the new site on schedule, even on a narrow, wet country road.",
          "Clear timing matters when you are moving a family. You should know when the truck will be loaded, when it will arrive and when you can start settling in.",
        ],
      },
      {
        heading: "Zero damaged items",
        paragraphs: [
          "Every item was blanket-wrapped or boxed, then secured in the truck with ratchet straps and load bars so nothing could shift on the road. That is how a rainy move across rural roads ends with zero packages damaged.",
          "If you are comparing house movers in Mokau, ask how they secure the load. It makes the difference between a smooth delivery and a broken wardrobe.",
        ],
      },
      {
        heading: "Cost-effective house moving without cutting corners",
        paragraphs: [
          "Good service does not have to cost more. We kept this 4 bedroom move cost-effective through efficient loading, sensible truck planning and no unnecessary extras, while still delivering careful, reliable work.",
          "Every move is different, so we quote based on volume, distance and access. You will get a clear price before the truck arrives.",
        ],
      },
    ],
    gallery: [
      {
        src: "/blog/4-bedroom-house-move-mokau-to-waikura-valley-truck-in-rain.jpeg",
        alt: "Move Mate Relocations truck on a wet gravel country road on the way from Mokau to Waikura Valley",
        caption:
          "On the road: the truck on a narrow, wet country road, arriving at the new home right on schedule.",
      },
      {
        src: "/blog/4-bedroom-house-move-mokau-to-waikura-valley-secured-load.jpeg",
        alt: "Furniture and boxes secured with ratchet straps inside the Move Mate Relocations truck",
        caption:
          "Secured for the road: wrapped furniture and boxes strapped in place for a damage-free delivery.",
      },
    ],
    planningTitle: "How we keep a 4 bedroom house move on schedule in rainy weather",
    planningPoints: [
      "Plan the loading order so large furniture goes in first and boxes fill the gaps.",
      "Wrap furniture in blankets and keep boxes sealed before they leave the house.",
      "Secure every layer with ratchet straps so the load stays stable on wet, narrow roads.",
      "Check access at both ends, including gravel driveways and rural roads, before move day.",
    ],
    checklistTitle: "Rainy-day moving checklist",
    checklistItems: [
      "Seal and label every box by room so unloading is quick.",
      "Keep towels, keys and essentials in a bag you carry yourself.",
      "Clear a dry path from the door to the truck where you can.",
      "Confirm the pick-up time and the expected travel time with your movers.",
    ],
    faq: [
      {
        question: "Do you move houses in the rain?",
        answer:
          "Yes. Rain does not stop us. We use furniture blankets, wrap items before they leave the house and secure the load properly, so your belongings arrive dry and undamaged.",
      },
      {
        question: "How long does a 4 bedroom house move take?",
        answer:
          "It depends on volume, access and distance. On our Mokau to Waikura Valley job, pick-up took about 3 hours and the drive to the destination took about 7 hours.",
      },
      {
        question: "Do you service rural areas like Mokau and Waikura Valley?",
        answer:
          "Yes. We regularly handle rural and country-road moves and plan access and routes in advance.",
      },
      {
        question: "How do I get a quote for a 4 bedroom house move?",
        answer:
          "Call us, email us or fill in our quote form with your pick-up and drop-off locations and a rough list of items, and we will get back to you with a clear price.",
      },
    ],
  },
  {
    slug: "hamilton-furniture-movers",
    date: "2026-09-06",
    keyword: "Hamilton furniture movers",
    city: "Hamilton",
    image: "/house_relocation.jpeg",
    imageAlt: "Movers carrying furniture during a Hamilton house relocation",
    title: "Hamilton Furniture Movers: Reliable Local and Intercity Relocation",
    metaTitle: "Hamilton Furniture Movers & Removalists | Free Quote",
    metaDescription:
      "Hamilton furniture movers and removalists from Move Mate. Careful house, single-item and intercity moves with fixed, upfront pricing. Get a free quote today.",
    description:
      "Discover how Move Mate Relocations supports Hamilton families and businesses with careful furniture moving, packing, and stress-free delivery.",
    intro:
      "Hamilton moves often involve suburban access, shared driveways, and carefully timed handovers. Our Hamilton team plans around these details to reduce delays and protect your larger furniture pieces.",
    planningTitle: "How we plan Hamilton furniture moves",
    planningPoints: [
      "Site check for narrow entries, stair turns, and driveway loading space.",
      "Time-window planning to avoid school and commuter congestion in busy zones.",
      "Protective wrapping approach for timber furniture and soft upholstery.",
    ],
    checklistTitle: "Hamilton move-day checklist",
    checklistItems: [
      "Label fragile cartons by room and unloading priority.",
      "Reserve lift or parking access with your property manager early.",
      "Keep keys, chargers, and medicines in a personal essentials bag.",
    ],
    faq: [
      {
        question:
          "Do you handle heavy furniture in multi-level Hamilton homes?",
        answer:
          "Yes. We use a measured lifting and positioning approach for stairs, landings, and tight corners to move large items safely.",
      },
      {
        question: "Can you combine local and intercity delivery from Hamilton?",
        answer:
          "Yes. We can coordinate same-job local pickups and onward transport for intercity destinations when scheduled in advance.",
      },
    ],
  },
  {
    slug: "tauranga-furniture-movers",
    date: "2026-09-06",
    keyword: "Tauranga furniture movers",
    city: "Tauranga",
    image: "/furniture_removalists.jpeg",
    imageAlt: "Furniture removalists loading a truck in Tauranga",
    title: "Tauranga Furniture Movers: Safe, Affordable, and On-Time Service",
    metaTitle: "Tauranga Furniture Movers & Removalists | Free Quote",
    metaDescription:
      "Tauranga furniture movers and removalists. Safe, on-time home and office moves, including Auckland and Hamilton to Tauranga. Get a free quote from Move Mate.",
    description:
      "Looking for Tauranga furniture movers? Learn how our team handles home and office relocations with secure transport and flexible scheduling.",
    intro:
      "Tauranga relocations can include coastal humidity, apartment access constraints, and fast-changing traffic conditions. We prepare with route planning and furniture protection tailored to these local conditions.",
    planningTitle: "What makes Tauranga moves different",
    planningPoints: [
      "Moisture-aware wrapping for delicate finishes and fabric items.",
      "Loading sequence built for apartment lifts and restricted access times.",
      "Route planning around port-side and peak-hour congestion points.",
    ],
    checklistTitle: "Tauranga pre-move essentials",
    checklistItems: [
      "Disconnect and secure appliances at least one day before loading.",
      "Pack balcony and outdoor items separately for faster unloading.",
      "Confirm property access codes and lift booking windows.",
    ],
    faq: [
      {
        question: "Do you move office furniture in Tauranga CBD?",
        answer:
          "Yes. We support office relocations and can plan after-hours or staged moves to reduce operational downtime.",
      },
      {
        question: "Can you move single large items in Tauranga?",
        answer:
          "Yes. We provide single-item moving for couches, beds, dining sets, and other oversized furniture.",
      },
    ],
  },
  {
    slug: "huntly-furniture-movers",
    date: "2026-09-06",
    keyword: "Huntly furniture movers",
    city: "Huntly",
    image: "/single_item_movers.jpeg",
    imageAlt: "Movers handling a single large item in Huntly",
    title: "Huntly Furniture Movers: Trusted Moving Support for Every Home",
    metaTitle: "Huntly Movers & Removalists | Free Quote - Move Mate",
    metaDescription:
      "Huntly movers and removalists you can rely on. House, furniture and single-item moves with clear pricing. Call or get a free quote.",
    description:
      "Need Huntly furniture movers you can rely on? Explore our approach to careful loading, transport, and setup for a smooth moving day.",
    intro:
      "Huntly customers often need practical, budget-conscious moving support with clear communication and predictable timing. Our team focuses on efficient loading and careful transport for both short and long-haul moves.",
    planningTitle: "Our Huntly moving approach",
    planningPoints: [
      "Simple, transparent planning based on inventory and property layout.",
      "Secure tie-down methods for mixed loads and household essentials.",
      "Flexible scheduling for family and work commitments.",
    ],
    checklistTitle: "Huntly move preparation list",
    checklistItems: [
      "Group boxes by room and mark priority unpack items clearly.",
      "Defrost fridges and drain appliances before pickup day.",
      "Take quick photos of cable setups for easy reinstallation later.",
    ],
    faq: [
      {
        question: "Do you offer affordable moving options in Huntly?",
        answer:
          "Yes. We provide right-sized moving solutions so you only pay for the level of support your relocation needs.",
      },
      {
        question: "Can you help with packing and furniture placement?",
        answer:
          "Yes. We can assist with packing support and place major furniture where you need it at delivery.",
      },
    ],
  },
  {
    slug: "auckland-furniture-movers",
    date: "2026-09-06",
    keyword: "Auckland furniture movers",
    city: "Auckland",
    image: "/office_relocation.jpeg",
    imageAlt: "Office relocation team moving equipment in Auckland",
    title: "Auckland Furniture Movers: Professional Solutions for Busy Moves",
    metaTitle: "Auckland Furniture Movers & Removalists | Free Quote",
    metaDescription:
      "Auckland furniture movers and removalists for homes, offices and single items, plus Auckland to Waikato and Tauranga moves. Get a free Move Mate quote.",
    description:
      "Move Mate Relocations helps Auckland customers relocate homes, offices, and single furniture items with efficient logistics and friendly service.",
    intro:
      "Auckland moves require tight coordination around traffic, limited parking, and building access rules. We manage timing, handling, and logistics so your move stays efficient in a high-demand city environment.",
    planningTitle: "Auckland moving logistics we prioritize",
    planningPoints: [
      "Pickup and delivery slots aligned with access and parking restrictions.",
      "Smart load sequencing for multi-stop or split-delivery relocations.",
      "Careful wrapping and handling for premium furniture and electronics.",
    ],
    checklistTitle: "Auckland moving checklist",
    checklistItems: [
      "Request loading-zone access from building management early.",
      "Pack room-by-room and keep high-value items documented.",
      "Prepare a first-night box with essentials for immediate setup.",
    ],
    faq: [
      {
        question: "Do you handle same-day Auckland furniture moves?",
        answer:
          "When scheduling allows, yes. We can organize responsive move windows for urgent local relocations.",
      },
      {
        question: "Can you relocate both residential and commercial furniture?",
        answer:
          "Yes. We regularly support household and office furniture relocation projects across Auckland.",
      },
    ],
  },
  {
    slug: "te-kauwhata-movers-and-removalists",
    date: "2026-12-07",
    keyword: "Te Kauwhata movers",
    keywords: [
      "Te Kauwhata removalists",
      "Te Kauwhata moving company",
      "Te Kauwhata house movers",
    ],
    city: "Te Kauwhata",
    image: "/house_relocation.jpeg",
    imageAlt: "Movers carrying furniture during a house move in Te Kauwhata",
    title: "Te Kauwhata Movers & Removalists: Local Help for Every Move",
    metaTitle: "Te Kauwhata Movers & Removalists | Free Quote - Move Mate",
    metaDescription:
      "Te Kauwhata movers and removalists based right here in town. House, furniture and single-item moves with clear pricing. Call or get a free quote.",
    description:
      "Looking for Te Kauwhata movers and removalists? Move Mate is based in Te Kauwhata and handles house, furniture and single-item moves with care.",
    intro:
      "Move Mate Relocations is based in Te Kauwhata, so moving locally or leaving the district is something we plan for every week. Whether you are moving within town, heading to Hamilton or Auckland, or arriving in the area, we keep pricing clear and the day running to time.",
    planningTitle: "How we plan Te Kauwhata moves",
    planningPoints: [
      "A quick inventory and a look at access, driveways and rural or lifestyle-block properties before we quote.",
      "Careful wrapping and secure tie-down so furniture arrives in the condition it left.",
      "Flexible start times that work around work, school and settlement dates.",
    ],
    checklistTitle: "Te Kauwhata move preparation list",
    checklistItems: [
      "Confirm truck access and parking at both addresses, including gravel or steep driveways.",
      "Pack and label boxes by room, and keep essentials in a first-night box.",
      "Disconnect and drain appliances like washing machines and fridges before pickup.",
    ],
    faq: [
      {
        question: "Are you local to Te Kauwhata?",
        answer:
          "Yes. Our base is in Te Kauwhata, so we are close by for quotes and short local moves.",
      },
      {
        question: "Do you move more than just houses?",
        answer:
          "Yes. We also handle single large items, furniture, offices and warehouses, as well as longer intercity moves.",
      },
      {
        question: "How do I get a price?",
        answer:
          "Call us, email us or use the quote form with your pick-up and drop-off locations and a rough list of items, and we will reply with a clear price.",
      },
    ],
  },
  {
    slug: "taupiri-movers-and-removalists",
    date: "2026-12-07",
    keyword: "Taupiri movers",
    keywords: [
      "Taupiri removalists",
      "Taupiri moving company",
      "Taupiri house movers",
    ],
    city: "Taupiri",
    image: "/house_relocation.jpeg",
    imageAlt: "Movers carrying furniture during a house move near Taupiri",
    title: "Taupiri Movers & Removalists: Careful, Clearly Priced Moves",
    metaTitle: "Taupiri Movers & Removalists | Free Quote - Move Mate",
    metaDescription:
      "Taupiri movers and removalists. House, furniture and single-item moves with clear pricing and careful handling. Call or get a free quote from Move Mate.",
    description:
      "Looking for Taupiri movers and removalists? Move Mate handles house, furniture and single-item moves in and out of Taupiri with care.",
    intro:
      "Taupiri sits between Huntly and Hamilton, so moves here are often short hops along the Waikato or longer trips north and south. We plan each one around your access, timing and the items being moved, and keep the price clear from the start.",
    planningTitle: "How we plan Taupiri moves",
    planningPoints: [
      "A quick inventory and a check of access, driveways and parking at both addresses before we quote.",
      "Careful wrapping and secure tie-down so furniture arrives in the condition it left.",
      "Flexible start times that work around work, school and settlement dates.",
    ],
    checklistTitle: "Taupiri move preparation list",
    checklistItems: [
      "Confirm truck access and parking at both addresses, including narrow or steep driveways.",
      "Pack and label boxes by room, and keep essentials in a first-night box.",
      "Disconnect and drain appliances like washing machines and fridges before pickup.",
    ],
    faq: [
      {
        question: "Do you service Taupiri?",
        answer:
          "Yes. We move households and furniture in and out of Taupiri, including trips to Huntly, Hamilton and Auckland.",
      },
      {
        question: "Do you move more than just houses?",
        answer:
          "Yes. We also handle single large items, furniture, offices and warehouses, as well as longer intercity moves.",
      },
      {
        question: "How do I get a price?",
        answer:
          "Call us, email us or use the quote form with your pick-up and drop-off locations and a rough list of items, and we will reply with a clear price.",
      },
    ],
  },
  {
    slug: "putaruru-movers-and-removalists",
    date: "2026-12-07",
    keyword: "Putaruru movers",
    keywords: [
      "Putaruru removalists",
      "Putaruru moving company",
      "Putaruru house movers",
    ],
    city: "Putaruru",
    image: "/intercity_relocation.jpeg",
    imageAlt: "Movers loading a truck for a move out of Putaruru",
    title: "Putaruru Movers & Removalists: Careful, Clearly Priced Moves",
    metaTitle: "Putaruru Movers & Removalists | Free Quote - Move Mate",
    metaDescription:
      "Putaruru movers and removalists. House, furniture and single-item moves with clear pricing and careful handling. Call or get a free quote from Move Mate.",
    description:
      "Looking for Putaruru movers and removalists? Move Mate handles house, furniture and single-item moves from Putaruru, locally and over longer distances.",
    intro:
      "Putaruru moves often involve longer distances to Hamilton, Tauranga or further afield, as well as rural and lifestyle properties. We plan the route, loading order and timing so your furniture arrives safely and on schedule.",
    planningTitle: "How we plan Putaruru moves",
    planningPoints: [
      "A quick inventory and a check of rural or lifestyle-block access, driveways and parking before we quote.",
      "Secure loading order and tie-down for longer trips, so furniture arrives in the condition it left.",
      "Flexible start times that work around work, school and settlement dates.",
    ],
    checklistTitle: "Putaruru move preparation list",
    checklistItems: [
      "Confirm truck access and parking at both addresses, including narrow or steep driveways.",
      "Pack and label boxes by room, and keep essentials in a first-night box.",
      "Disconnect and drain appliances like washing machines and fridges before pickup.",
    ],
    faq: [
      {
        question: "Do you service Putaruru?",
        answer:
          "Yes. We move households and furniture in and out of Putaruru, including trips to Hamilton, Tauranga and Auckland.",
      },
      {
        question: "Do you move more than just houses?",
        answer:
          "Yes. We also handle single large items, furniture, offices and warehouses, as well as longer intercity moves.",
      },
      {
        question: "How do I get a price?",
        answer:
          "Call us, email us or use the quote form with your pick-up and drop-off locations and a rough list of items, and we will reply with a clear price.",
      },
    ],
  },
  {
    slug: "ngaruawahia-movers-and-removalists",
    date: "2026-12-07",
    keyword: "Ngaruawahia movers",
    keywords: [
      "Ngaruawahia removalists",
      "Ngaruawahia moving company",
      "Ngaruawahia house movers",
    ],
    city: "Ngaruawahia",
    image: "/furniture_removalists.jpeg",
    imageAlt: "Furniture removalists loading a truck for a move in Ngaruawahia",
    title: "Ngaruawahia Movers & Removalists: Careful, Clearly Priced Moves",
    metaTitle: "Ngaruawahia Movers & Removalists | Free Quote - Move Mate",
    metaDescription:
      "Ngaruawahia movers and removalists. House, furniture and single-item moves with clear pricing and careful handling. Call or get a free quote from Move Mate.",
    description:
      "Looking for Ngaruawahia movers and removalists? Move Mate handles house, furniture and single-item moves in and out of Ngaruawahia with care.",
    intro:
      "Ngaruawahia is a short drive from Hamilton and Huntly, and we regularly plan moves in and out of town. We look at access, timing and the items being moved, and keep the price clear from the start.",
    planningTitle: "How we plan Ngaruawahia moves",
    planningPoints: [
      "A quick inventory and a check of access, driveways and parking at both addresses before we quote.",
      "Careful wrapping and secure tie-down so furniture arrives in the condition it left.",
      "Flexible start times that work around work, school and settlement dates.",
    ],
    checklistTitle: "Ngaruawahia move preparation list",
    checklistItems: [
      "Confirm truck access and parking at both addresses, including narrow or steep driveways.",
      "Pack and label boxes by room, and keep essentials in a first-night box.",
      "Disconnect and drain appliances like washing machines and fridges before pickup.",
    ],
    faq: [
      {
        question: "Do you service Ngaruawahia?",
        answer:
          "Yes. We move households and furniture in and out of Ngaruawahia, including trips to Hamilton, Huntly and Auckland.",
      },
      {
        question: "Do you move more than just houses?",
        answer:
          "Yes. We also handle single large items, furniture, offices and warehouses, as well as longer intercity moves.",
      },
      {
        question: "How do I get a price?",
        answer:
          "Call us, email us or use the quote form with your pick-up and drop-off locations and a rough list of items, and we will reply with a clear price.",
      },
    ],
  },
];

/** Newest first; entries with the same date keep the order they are listed in. */
export const seoBlogs: SeoBlog[] = [...blogEntries].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const seoBlogBySlug = new Map(seoBlogs.map((item) => [item.slug, item]));

export const SITE_URL = "https://movematerelocations.co.nz";

export const blogPath = (slug: string) => `/blog/${slug}/`;
