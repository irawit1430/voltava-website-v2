"use client";

/**
 * ThermalRange: horizontal thermometer showing the rated operating range on a fixed -40..100 C scale.
 * min / max come only from the product's "Operating Temp" spec. The fill sweeps in once when scrolled into view.
 */
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import styles from "./productDetail.module.css";

const LO = -40;
const HI = 100;
const TICKS = [-40, -20, 0, 20, 40, 60, 80, 100];
const pct = (t) => ((t - LO) / (HI - LO)) * 100;
const fmt = (t) => `${t < 0 ? "−" : ""}${Math.abs(t)}`;

export default function ThermalRange({ min, max }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className={`${styles.range} ${on ? styles.rangeOn : ""}`}>
      <div className={styles.rangeVals}>
        <div>
          <span className={styles.rangeLabel}>Min</span>
          <strong>
            {fmt(min)}
            <small>&deg;C</small>
          </strong>
        </div>
        <span className={styles.rangeIcon}>
          <Icon name="Thermometer" size={22} />
        </span>
        <div>
          <span className={styles.rangeLabel}>Max</span>
          <strong>
            {fmt(max)}
            <small>&deg;C</small>
          </strong>
        </div>
      </div>

      <div
        className={styles.tube}
        role="img"
        aria-label={`Operating range ${fmt(min)} to ${fmt(max)} degrees Celsius, on a scale from ${fmt(LO)} to ${HI} degrees`}
      >
        <span className={styles.fill} style={{ left: `${pct(min)}%`, width: `${pct(max) - pct(min)}%` }} />
      </div>
      <div className={styles.ticks} aria-hidden="true">
        {TICKS.map((t) => (
          <span key={t} style={{ left: `${pct(t)}%` }}>
            {fmt(t)}
          </span>
        ))}
      </div>
      <figcaption className={styles.rangeCap}>Rated operating range, read from the &ldquo;Operating Temp&rdquo; specification. Scale in &deg;C.</figcaption>
    </figure>
  );
}
