/**
 * Voltava logo as inline SVG (no fonts, no raster). Size it from CSS: `height: 32px; width: auto`.
 * Props: variant "full" (stacked) | "lockup" (mark + name, for headers) | "wordmark" | "mark";
 *        tone "light" (for light backgrounds) | "dark" (for dark backgrounds); className; title.
 */
import { useId } from "react";
import { MARK, WORD, TAGLINE, BOLT } from "./logoShapes";

const TONES = {
  light: {
    ink: "#0A1410",
    accent: "#3E8E22",
    tag: "#2F7D14",
    line: "rgba(10,20,16,.28)",
    stops: [["0", "#84B331"], [".38", "#5E9A27"], [".72", "#2F7A22"], ["1", "#1A5A1E"]],
  },
  dark: {
    ink: "#FFFFFF",
    accent: "#7CE82F",
    tag: "#7CE82F",
    line: "rgba(255,255,255,.3)",
    stops: [["0", "#B4F26B"], [".38", "#86D63A"], [".72", "#4FA82C"], ["1", "#2F8A24"]],
  },
};

const TAG_K = 1.65; // tagline scale: cap height 20 -> 33 (0.33 of the wordmark)
const FULL_MARK_K = 301 / MARK.w;

// Mark drawn at its own coordinates; parent <g> positions and scales it.
function Mark({ gid }) {
  return (
    <g fill={`url(#${gid})`}>
      <path d={MARK.left} />
      <path d={MARK.right} />
      <path d={MARK.bolt} />
    </g>
  );
}

function Word({ t }) {
  return (
    <>
      <path d={WORD.ink} fill={t.ink} fillRule="evenodd" />
      <path d={WORD.tri} fill={t.accent} />
    </>
  );
}

// ENERGY SYSTEMS, wide-tracked and centred under the wordmark.
function Tagline({ t, clipId }) {
  const w = TAGLINE.w * TAG_K;
  return (
    <g transform={`translate(${(WORD.w - w) / 2} 139) scale(${TAG_K})`}>
      <clipPath id={clipId}>
        <rect x="-4" y="0" width={TAGLINE.w + 8} height={TAGLINE.cap} />
      </clipPath>
      <g clipPath={`url(#${clipId})`} fill="none" stroke={t.tag} strokeWidth={TAGLINE.stroke}>
        {TAGLINE.glyphs.map((g, i) => (
          <path key={i} d={g.d} transform={`translate(${g.x} 0) scale(${TAGLINE.sx} 1)`} />
        ))}
      </g>
    </g>
  );
}

const markAt = (x, y, k) => `translate(${x} ${y}) scale(${k}) translate(${-MARK.box.split(" ")[0]} ${-MARK.box.split(" ")[1]})`;

export default function Logo({ variant = "full", tone = "light", className, title = "Voltava Energy Systems" }) {
  const t = TONES[tone] ?? TONES.light;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gid = `vg${uid}`;
  const cid = `vc${uid}`;

  const grad = (
    <defs>
      <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="0" y1="22" x2="0" y2="752">
        {t.stops.map(([o, c]) => (
          <stop key={o} offset={o} stopColor={c} />
        ))}
      </linearGradient>
    </defs>
  );

  let box;
  let body;
  if (variant === "mark") {
    box = MARK.box;
    body = <Mark gid={gid} />;
  } else if (variant === "wordmark") {
    box = `0 -3 ${WORD.w} 176`;
    body = (
      <>
        <Word t={t} />
        <Tagline t={t} clipId={cid} />
      </>
    );
  } else if (variant === "lockup") {
    box = "0 0 500 110";
    body = (
      <>
        <g transform={markAt(0, 0, 110 / MARK.h)}>
          <Mark gid={gid} />
        </g>
        <g transform="translate(167 33) scale(.44)">
          <Word t={t} />
        </g>
      </>
    );
  } else {
    // full: mark over wordmark over tagline, closed by a hairline + bolt divider
    box = `0 -292 ${WORD.w} 542`;
    const mid = WORD.w / 2;
    body = (
      <>
        <g transform={markAt(mid - 150.5, -290, FULL_MARK_K)}>
          <Mark gid={gid} />
        </g>
        <Word t={t} />
        <Tagline t={t} clipId={cid} />
        <g stroke={t.line} strokeWidth="1.6">
          <path d={`M16 222.6H${mid - 48}M${mid + 48} 222.6H${WORD.w - 16}`} />
        </g>
        <path d={BOLT} fill={t.tag} transform={`translate(${mid - 12} 199.6)`} />
      </>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={box}
      role="img"
      aria-label={title}
      className={className}
      style={{ display: "block" }}
    >
      {grad}
      {body}
    </svg>
  );
}
