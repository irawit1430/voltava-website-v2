"use client";

/**
 * Counter: counts up to `value` once when scrolled into view (the final number is server-rendered).
 * Props: value (number), prefix, suffix, decimals (default 0), duration (s, default 1.6), className.
 * Shows the final value straight away under prefers-reduced-motion. Numbers are grouped Indian style (en-IN).
 */
import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

const fmt = (n, decimals) => n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export default function Counter({ value, prefix = "", suffix = "", decimals = 0, duration = 1.6, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!inView) {
      el.textContent = fmt(0, decimals); // start from zero once hydrated; SSR keeps the real number for no-JS and SEO
      return;
    }
    const run = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = fmt(v, decimals);
      },
    });
    return () => run.stop();
  }, [inView, value, decimals, duration]);

  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      <span ref={ref}>{fmt(value, decimals)}</span>
      {suffix}
    </span>
  );
}
