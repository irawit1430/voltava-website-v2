/**
 * Sparkline: tiny smooth trend line in pure SVG.
 * Props: data (number[]), width (default 120), height (default 36), stroke (any CSS colour / var(); default var(--ds-accent, var(--green))
 *        so it is lime inside <DeviceScreen> and green on the light page), fill (true = soft area gradient in the stroke colour,
 *        or a colour string for a different one; default off), strokeWidth (1.75), dot (true = marker on the last point, default true),
 *        label (accessible name; default "Trend from X to Y"), className, ...native svg props.
 * Server component. Scale with CSS (width: 100%; height: auto) if needed: the viewBox keeps the aspect ratio.
 * Flat data draws a centred flat line; fewer than 2 points renders nothing.
 */
import { useId } from "react";

// Catmull-Rom -> cubic Bezier, with control-point y clamped to the segment so the curve never overshoots the data
function smooth(pts) {
  let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const lo = Math.min(p1[1], p2[1]);
    const hi = Math.max(p1[1], p2[1]);
    const clamp = (y) => Math.min(hi, Math.max(lo, y));
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, clamp(p1[1] + (p2[1] - p0[1]) / 6)];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, clamp(p2[1] - (p3[1] - p1[1]) / 6)];
    d += ` C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d;
}

export default function Sparkline({
  data,
  width = 120,
  height = 36,
  stroke = "var(--ds-accent, var(--green))",
  fill = false,
  strokeWidth = 1.75,
  dot = true,
  label,
  className,
  ...rest
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const vals = (data || []).filter((v) => Number.isFinite(v));
  if (vals.length < 2) return null;

  const r = dot ? strokeWidth * 1.9 : 0;
  const pad = Math.max(strokeWidth, r + 1) + 1; // keep line and dot inside the viewBox
  const min = Math.min(...vals);
  const range = Math.max(...vals) - min;
  const pts = vals.map((v, i) => [
    pad + (i * (width - pad * 2)) / (vals.length - 1),
    range === 0 ? height / 2 : height - pad - ((v - min) / range) * (height - pad * 2),
  ]);
  const line = smooth(pts);
  const last = pts[pts.length - 1];
  const areaColor = typeof fill === "string" ? fill : "currentColor";
  const name = label || `Trend from ${vals[0]} to ${vals[vals.length - 1]}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={name}
      className={className}
      style={{ color: stroke, overflow: "visible" }}
      {...rest}
    >
      {fill && (
        <>
          <defs>
            <linearGradient id={`spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: areaColor, stopOpacity: 0.32 }} />
              <stop offset="1" style={{ stopColor: areaColor, stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path d={`${line} L${last[0].toFixed(2)} ${height} L${pts[0][0].toFixed(2)} ${height} Z`} fill={`url(#spark-${uid})`} stroke="none" />
        </>
      )}
      <path d={line} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      {dot && (
        <>
          <circle cx={last[0]} cy={last[1]} r={r * 1.9} fill="currentColor" opacity="0.18" />
          <circle cx={last[0]} cy={last[1]} r={r} fill="currentColor" />
        </>
      )}
    </svg>
  );
}
