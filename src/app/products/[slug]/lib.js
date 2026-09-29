// Small pure helpers for the product detail page. No React, safe to import from server and client files.
import productData, { productList } from "@/data/products";
import { industriesPage } from "@/data/pages";

/** "72V 120A Smart BMS" -> { before: "72V 120A", accent: "Smart BMS" }; two-word titles keep one accent word. */
export function splitTitle(title) {
  const words = title.split(" ");
  const n = words.length >= 3 ? 2 : 1;
  return { before: words.slice(0, -n).join(" "), accent: words.slice(-n).join(" ") };
}

/** [min, max] in degrees C parsed from the "Operating Temp" spec ("-20°C to 70°C"), or null when the product has none. */
export function tempRange(specs) {
  const value = specs.find((s) => /operating temp/i.test(s.label))?.value;
  const m = value && /(-?\d+)\s*°?\s*C?\s*to\s*(-?\d+)/i.exec(value);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

/** Cell count from the Nominal Voltage spec ("72V (20S)" -> 20), or null. */
export function cellCount(specs) {
  const value = specs.find((s) => /nominal voltage/i.test(s.label))?.value;
  const m = value && /(\d+)\s*S\b/.exec(value);
  return m ? Number(m[1]) : null;
}

/** Three other products: same family first, then the rest in range order. */
export function relatedProducts(slug) {
  const me = productList.find((p) => p.slug === slug);
  const others = productList.filter((p) => p.slug !== slug);
  return [...others.filter((p) => p.family === me?.family), ...others.filter((p) => p.family !== me?.family)].slice(0, 3);
}

/** Industry pages that list this product (anchors on /industries). */
export const industriesFor = (slug) => industriesPage.items.filter((i) => i.products.some((p) => p.slug === slug));

// Focal points (percent of the 1254px render) for the two close-up crops in the gallery. Neutral captions on purpose.
export const CROPS = {
  "72v-120a-smart-bms": [{ x: 57, y: 33 }, { x: 60, y: 76 }],
  "72v-200a-premium-bms": [{ x: 55, y: 36 }, { x: 52, y: 72 }],
  "48v-ess-smart-bms": [{ x: 55, y: 36 }, { x: 44, y: 64 }],
  "battery-telematics-unit": [{ x: 60, y: 40 }, { x: 64, y: 72 }],
  "dc-fast-chargers": [{ x: 42, y: 38 }, { x: 68, y: 52 }],
  "ems-controller": [{ x: 48, y: 52 }, { x: 40, y: 78 }],
};

export const specValue = (slug, label) => productData[slug].specs.find((s) => s.label === label)?.value;
