// Voltava electric scooters. Plain data; the images are transparent cutouts in /media/scooters (AI concept renders).
// Only facts visible on the renders are stated here (colour, delivery box, backrest). Specs and prices are
// not published yet: pages say so and send people to a test ride / WhatsApp.
export const scooters = [
  {
    slug: "city",
    seo: { title: "Voltava CITY Electric Scooter | Daily Commute in Delhi NCR", description: "Planned model — Voltava CITY: a nimble royal blue electric scooter for the daily ride to work, college and market. Price and specs at launch. Ask about a test ride in Delhi NCR." },
    story: { title: "Made for the city's rhythm.", word: "rhythm" },
    scene: "sea",
    headline: { lines: ["Ride electric.", "Ride"], word: "Voltava.", kind: "brush" },
    swatch: "#1f4fd8",
    name: "CITY",
    tagline: "The everyday city rider",
    colour: "Royal blue",
    accent: "#1f4fd8",
    image: "/media/scooters/city.webp",
    w: 1115,
    h: 1024,
    forWho: "Daily commute",
    blurb: "A friendly, nimble scooter for the daily ride to work, college and market.",
  },
  {
    slug: "lite",
    seo: { title: "Voltava LITE Electric Scooter | Light, White and Easy", description: "Planned model — Voltava LITE: a light, bright pearl white electric scooter that is easy to park and easy to ride. Price and specs at launch. Ask about a test ride in Delhi NCR." },
    story: { title: "Light enough to love.", word: "love" },
    scene: "clay",
    headline: { lines: ["Light on the road.", "Easy on"], word: "you.", kind: "plain" },
    swatch: "#eef0ee",
    name: "LITE",
    tagline: "Light, white and easy",
    colour: "Pearl white",
    accent: "#7cc62a",
    image: "/media/scooters/lite.webp",
    w: 1085,
    h: 1024,
    forWho: "Easy everyday riding",
    blurb: "A light, bright scooter that is easy to park, easy to ride and easy to love.",
  },
  {
    slug: "cargo",
    seo: { title: "Voltava CARGO Electric Scooter for Delivery Riders", description: "Planned model — Voltava CARGO: an electric scooter for deliveries with a front crash guard, a big rear box and a centre stand. Price and specs at launch. Ask about a test ride in Delhi NCR." },
    story: { title: "Built for the last mile.", word: "last mile" },
    scene: "dusk",
    headline: { lines: ["Deliver more.", "Worry"], word: "less.", kind: "script" },
    swatch: "#1f4fd8",
    name: "CARGO",
    tagline: "Built for deliveries",
    colour: "Blue and black",
    accent: "#1f4fd8",
    image: "/media/scooters/cargo.webp",
    w: 1114,
    h: 1024,
    forWho: "Daily deliveries",
    blurb: "A work scooter with a front crash guard, a big rear delivery box and a centre stand.",
  },
  {
    slug: "max",
    seo: { title: "Voltava MAX Electric Scooter | Comfort for Two", description: "Planned model — Voltava MAX: a roomy midnight navy electric scooter with a long seat and a passenger backrest. Price and specs at launch. Ask about a test ride in Delhi NCR." },
    story: { title: "Room for two, and then some.", word: "two" },
    scene: "paper",
    headline: { lines: ["Room to ride.", "Room for"], word: "two.", kind: "plain" },
    swatch: "#1b2a5c",
    name: "MAX",
    tagline: "Comfort for two",
    colour: "Midnight navy",
    accent: "#1b2a5c",
    image: "/media/scooters/max.webp",
    w: 1138,
    h: 1024,
    forWho: "Comfortable rides",
    blurb: "A roomy navy scooter with a long seat and a passenger backrest for relaxed rides.",
  },
];

// Scene = the layered backdrop a model sits in (one art style per scooter). Layers, back to front: bg, clouds, ghost word, ground, [scooter], groundFront.
// ghost: "text" = faded model name in CSS, "script" = the name in a flowing script, "baked" = lettering already painted into bg.
// tone: colour of the hero copy ("light" text on dark scenes, "ink" text on pale scenes).
export const scenes = {
  sea: { bg: "bg-sea", ground: "ground", clouds: "cloud", ghost: "text", tone: "light" },
  // sparks = tiny golden specks [left %, top %] that twinkle in the sky
  dusk: { bg: "bg-dusk", ground: "ground-dusk", clouds: "cloud-dusk", ghost: "script", tone: "light", sparks: [[8, 14], [21, 30], [34, 9], [47, 22], [58, 12], [71, 27], [83, 11], [92, 33], [14, 46], [64, 40]] },
  clay: { bg: "bg-clay", ground: "ground-clay", clouds: "cloud-clay", ghost: "baked", tone: "ink" },
  paper: { bg: "bg-paper", ground: "ground-paper", clouds: "cloud-paper", ghost: "baked", tone: "ink" },
};

export const clouds = [
  { n: 1, left: 3, top: 8, w: 24, depth: 14, dur: 70 },
  { n: 2, left: 66, top: 5, w: 26, depth: 10, dur: 90 },
  { n: 3, left: 38, top: 24, w: 12, depth: 7, dur: 60 },
  { n: 4, left: 78, top: 30, w: 22, depth: 18, dur: 80 },
  { n: 5, left: 14, top: 40, w: 16, depth: 12, dur: 100 },
];
