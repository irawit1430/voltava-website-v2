/**
 * Gauge: circular 0-100 ring readout in pure SVG (tabular numerals, arc sweeps in on load with pure CSS).
 * Props: value (0-100, clamped), size (px, default 120), label (small mono caption under the number, e.g. "SOC"), unit (default "%"),
 *        color (arc colour; default var(--ds-accent, var(--green)): lime inside <DeviceScreen>, green on the light page),
 *        thickness (ring width in viewBox units, default 8), className, ...native svg props.
 * Text colours follow --ds-text / --ds-muted / --ds-line when present (inside DeviceScreen), else --ink / --muted / --line-2.
 * Accessible: role="img" with aria-label "SOC: 72%". Server component.
 */
import styles from "./Gauge.module.css";

const R = 50; // ring radius in the 120 x 120 viewBox

export default function Gauge({ value = 0, size = 120, label, unit = "%", color = undefined, thickness = 8, className = "", style = undefined, ...rest }) {
  const v = Math.min(100, Math.max(0, Number(value) || 0));
  const shown = Number.isInteger(v) ? v : v.toFixed(1);
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label={`${label ? `${label}: ` : ""}${shown}${unit}`}
      className={`${styles.gauge} ${className}`}
      style={{ ...(color ? { "--g-color": color } : null), "--g-v": v, ...style }}
      {...rest}
    >
      <circle className={styles.track} cx="60" cy="60" r={R} fill="none" strokeWidth={thickness} />
      <circle
        className={styles.arc}
        cx="60"
        cy="60"
        r={R}
        fill="none"
        strokeWidth={thickness}
        strokeLinecap={v > 0 ? "round" : "butt"}
        pathLength="100"
        strokeDasharray={`${v} 100`}
        transform="rotate(-90 60 60)"
      />
      <text className={styles.value} x="60" y={label ? 62 : 68} textAnchor="middle">
        {shown}
        {unit && (
          <tspan className={styles.unit} dx="1">
            {unit}
          </tspan>
        )}
      </text>
      {label && (
        <text className={styles.label} x="60" y="82" textAnchor="middle">
          {label}
        </text>
      )}
    </svg>
  );
}
