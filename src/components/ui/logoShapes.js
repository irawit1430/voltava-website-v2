/*
 * Voltava brand geometry, traced from the business card (plain data, no JSX, so
 * Logo.js, the footer wordmark and the static /public/brand SVGs share one source).
 * Wordmark units: cap height = 100, x runs left to right, baseline y = 100.
 */

// V-mark, in a 950 x 730 box. Two arms with a lightning-bolt cut-out between them.
export const MARK = {
  box: "12 22 950 730",
  w: 950,
  h: 730,
  left: "M15 22H205Q248 22 268 62L413 316L358 431L447 433V562L397 690Z",
  right: "M960 22H800Q757 22 737 62L563 332L636 339L420 722Q428 752 480 752H520Q556 752 578 730Z",
  bolt: "M508 200L490 365L557 368L470 528L476 405L402 405Z",
};

// Heavy geometric letters. Each takes the left x offset and returns a path.
const V = (x) => `M${x} 0h32l27 56.3l27-56.3h32L${x + 70} 100H${x + 48}Z`;
const A = (x) => `M${x + 48.5} 0H${x + 77.5}L${x + 126} 100H${x + 98.2}L${x + 63} 27.4L${x + 27.8} 100H${x}Z`;
const L = (x) => `M${x} 0h26v82h54v18H${x}Z`;
const T = (x) => `M${x} 0h96v18H${x + 61}V100H${x + 35}V18H${x}Z`;
const O = (x) =>
  `M${x} 50a59.25 51.5 0 1 0 118.5 0a59.25 51.5 0 1 0-118.5 0ZM${x + 21.5} 50a37.75 34.5 0 1 0 75.5 0a37.75 34.5 0 1 0-75.5 0Z`;
// Small triangular counter that sits inside each A (drawn in the brand green).
const TRI = (x) => `M${x + 63} 60.5L${x + 76.5} 84H${x + 49.5}Z`;

const X = { V1: 0, O: 125, L: 264, T: 343, A1: 418, V2: 526, A2: 631 };

export const WORD = {
  w: 757,
  ink: [V(X.V1), O(X.O), L(X.L), T(X.T), A(X.A1), V(X.V2), A(X.A2)].join(""),
  tri: TRI(X.A1) + TRI(X.A2),
};

// "ENERGY SYSTEMS" drawn as stroked glyphs (cap height 20, stroke 4.2) so the logo needs no font.
const GLYPHS = {
  E: [13.5, "M13.5 2.1H2.1V17.9H13.5M2.1 10H12"],
  N: [17, "M2.1 20V2.1L14.9 17.9V0"],
  R: [15.5, "M2.1 20V2.1H8.8C12.2 2.1 13.7 4.3 13.7 6.9C13.7 9.5 12.2 11.7 8.8 11.7H2.1M8.4 11.7L13.9 20"],
  G: [18, "M16 5.6C14.5 3.4 12.2 2.1 9.4 2.1C5 2.1 2.1 5.4 2.1 10C2.1 14.6 5 17.9 9.4 17.9C13.4 17.9 16 15.4 16 11.4V10.6H9.8"],
  Y: [17, "M0.6-3L8.5 10.6L16.4-3M8.5 10.6V20"],
  S: [15.5, "M13.7 5.6C12.8 3.5 11 2.1 8 2.1C4.9 2.1 2.9 3.7 2.9 5.9C2.9 8.2 4.8 9 8.2 9.8C11.6 10.6 13.4 11.6 13.4 14.1C13.4 16.3 11.1 17.9 8 17.9C5 17.9 3 16.5 2 14"],
  T: [16, "M0 2.1H16M8 2.1V20"],
  M: [21, "M2.1 20V2.1L10.5 13.4L18.9 2.1V20"],
};

const SX = 1.1; // glyphs are stretched 10% wide so verticals read heavier than horizontals
const TRACK = 11;
const SPACE = 2;
let cursor = 0;
export const TAGLINE = {
  glyphs: [...("ENERGY SYSTEMS")].flatMap((ch) => {
    if (ch === " ") {
      cursor += SPACE + TRACK;
      return [];
    }
    const [w, d] = GLYPHS[ch];
    const g = { x: cursor, d };
    cursor += w * SX + TRACK;
    return [g];
  }),
  w: cursor - TRACK,
  cap: 20,
  sx: SX,
  stroke: 4.2,
};

// Lightning bolt used as the divider ornament (46 tall).
export const BOLT = "M14 0L0 26H10L5 46L24 18H13L20 0Z";
