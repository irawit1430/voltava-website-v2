// Dot-matrix map of India for the fleet dashboard. Plain module (no React): pure functions, safe to run at module load.
// Everything here is decoration for the illustrative dashboard; the outline is a hand-simplified silhouette as drawn on Indian maps.

// [lng, lat], clockwise from the north tip.
export const INDIA = [
  // Jammu & Kashmir, Ladakh
  [74.4, 37.0], [75.7, 36.6], [76.9, 36.0], [77.9, 35.5], [79.1, 35.9], [80.3, 35.4],
  [79.5, 33.6], [78.7, 32.4], [78.7, 31.3], [79.4, 30.7], [80.3, 30.5], [81.0, 30.2],
  // Uttarakhand to Bihar along the Nepal border, then round Sikkim
  [80.1, 28.8], [81.5, 28.2], [83.0, 27.5], [84.6, 27.1], [86.0, 26.6], [87.4, 26.4], [88.15, 26.45],
  [88.05, 27.1], [88.4, 27.9], [88.75, 28.1], [88.95, 27.4], [89.05, 26.8],
  // south of Bhutan, then the Arunachal frontier
  [90.5, 26.85], [92.0, 26.85], [91.7, 27.8], [92.5, 27.9], [93.4, 28.6], [94.4, 29.0], [95.2, 29.3], [96.1, 29.4], [96.6, 28.7], [97.3, 28.3],
  // Myanmar border: Nagaland, Manipur, Mizoram
  [97.2, 27.6], [96.4, 27.3], [95.5, 26.8], [95.2, 26.0], [94.6, 25.4], [94.6, 24.4], [94.1, 23.8], [93.4, 23.0], [93.2, 22.2], [92.9, 22.0],
  // Bangladesh border: Mizoram, Tripura, Meghalaya, Assam, Cooch Behar
  [92.4, 22.6], [92.3, 23.2], [91.7, 22.95], [91.2, 23.5], [91.3, 24.2], [92.3, 24.4], [92.6, 24.9],
  [92.0, 25.15], [91.0, 25.15], [90.2, 25.2], [89.85, 25.4], [89.8, 25.9], [89.85, 26.1], [89.2, 26.2], [88.75, 26.6],
  // West Bengal border, Sundarbans
  [88.6, 26.0], [88.4, 25.4], [88.1, 24.9], [88.1, 24.6], [88.6, 24.0], [88.75, 23.0], [88.95, 22.6], [89.05, 21.8],
  // east coast, north to south
  [88.6, 21.6], [88.1, 21.7], [87.5, 21.6], [87.0, 21.4], [86.9, 20.9], [86.7, 20.3], [85.9, 19.8], [85.1, 19.4], [84.4, 18.7], [83.5, 17.85],
  [82.3, 16.95], [81.5, 16.2], [80.85, 15.75], [80.15, 15.2], [80.05, 14.4], [80.3, 13.6], [80.38, 13.05], [79.9, 11.9], [79.85, 10.7],
  [79.85, 10.3], [79.3, 9.3], [78.2, 8.9], [77.55, 8.1],
  // west coast, south to north
  [76.95, 8.5], [76.55, 8.9], [76.3, 9.5], [76.2, 9.95], [75.95, 10.6], [75.7, 11.25], [75.3, 11.9], [74.95, 12.5], [74.75, 12.9], [74.65, 13.35],
  [74.5, 13.95], [74.1, 14.8], [73.75, 15.5], [73.45, 16.05], [73.25, 17.0], [72.85, 18.65], [72.75, 19.0], [72.7, 19.95], [72.8, 20.6],
  [72.65, 21.1], [72.6, 21.7], [72.6, 22.25], [72.2, 22.2], [72.1, 21.75], [72.2, 21.25], [71.75, 21.0], [71.0, 20.7], [70.35, 20.9], [69.75, 21.45],
  [68.95, 22.25], [69.05, 22.5], [69.9, 22.6], [70.3, 22.95], [69.6, 22.85], [68.7, 23.25], [68.5, 23.7], [68.2, 23.7],
  // Pakistan border, Sir Creek to Punjab
  [68.6, 24.15], [69.6, 24.25], [70.1, 24.7], [70.2, 25.6], [69.95, 26.6], [70.3, 27.4], [70.7, 27.85], [71.7, 28.4], [73.2, 29.2],
  [74.0, 30.4], [74.6, 30.95], [74.85, 31.6], [75.3, 32.3], [74.4, 32.9],
  // Jammu & Kashmir, west
  [73.75, 33.6], [73.4, 34.2], [73.1, 34.9], [73.6, 35.6], [74.0, 36.2],
];

// px per degree. Longitude is squeezed by ~cos(20 deg) so India is not stretched sideways.
const KX = 18.8;
const KY = 20;

export function makeProjector(bounds) {
  const [lat0, lat1] = bounds.lat;
  const [lng0, lng1] = bounds.lng;
  return {
    width: Math.round((lng1 - lng0) * KX),
    height: Math.round((lat1 - lat0) * KY),
    project: (lat, lng) => [(lng - lng0) * KX, (lat1 - lat) * KY],
  };
}

// Ray-casting point-in-polygon, polygon as [x, y][]
export function inside(x, y, poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

// Push vehicle markers apart (Delhi / Gurugram / Noida share a few pixels) while keeping the cluster centred on the real place.
function declutter(points, minDist, rounds = 40) {
  const p = points.map((q) => [...q]);
  for (let r = 0; r < rounds; r++) {
    for (let a = 0; a < p.length; a++) {
      for (let b = a + 1; b < p.length; b++) {
        let dx = p[b][0] - p[a][0];
        let dy = p[b][1] - p[a][1];
        let d = Math.hypot(dx, dy);
        if (d >= minDist) continue;
        if (d < 0.01) {
          dx = 1;
          dy = 0;
          d = 1;
        }
        const push = (minDist - d) / 2;
        p[a][0] -= (dx / d) * push;
        p[a][1] -= (dy / d) * push;
        p[b][0] += (dx / d) * push;
        p[b][1] += (dy / d) * push;
      }
    }
  }
  return p.map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
}

/**
 * Build the map once: an SVG path of grid dots inside the India outline, a second path of "hot" dots close to vehicles,
 * and the (decluttered) marker position of every vehicle.
 * Dots are drawn as zero-length dashes with round caps along horizontal runs, so ~1300 dots cost ~150 path segments.
 */
export function buildMap(bounds, vehicles, { step = 9, hotRadius = 2.6 } = {}) {
  const { width, height, project } = makeProjector(bounds);
  const poly = INDIA.map(([lng, lat]) => project(lat, lng));
  const marks = declutter(vehicles.map((v) => project(v.lat, v.lng)), 11);

  let runs = "";
  let hot = "";
  let count = 0;
  const ox = step / 2;
  const oy = step / 2;
  for (let y = oy; y < height; y += step) {
    let start = null;
    let last = null;
    for (let x = ox; x <= width; x += step) {
      const on = inside(x, y, poly);
      if (on) {
        count++;
        if (start === null) start = x;
        last = x;
        if (marks.some(([mx, my]) => Math.hypot(mx - x, my - y) <= hotRadius * step)) hot += `M${x} ${y}h.01`;
      }
      if ((!on || x + step > width) && start !== null) {
        runs += `M${start} ${y}H${last + 0.01}`;
        start = null;
      }
    }
  }
  return { width, height, step, dots: runs, hot, count, marks };
}
