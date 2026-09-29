/**
 * Marquee: endless CSS-only ticker that pauses on hover/focus. Under prefers-reduced-motion it becomes a static wrapped list.
 * Props: items (array of nodes), speed (seconds per loop, default 40), reverse (bool), gap (px, default 48), className.
 * Pass enough items to be wider than the viewport; the list is rendered twice for a seamless loop (copy is aria-hidden).
 */
import styles from "./Marquee.module.css";

export default function Marquee({ items, speed = 40, reverse = false, gap = 48, className = "" }) {
  const list = (hidden) => (
    <ul className={styles.list} aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
  return (
    <div className={`${styles.marquee} ${reverse ? styles.reverse : ""} ${className}`} style={{ "--dur": `${speed}s`, "--gap": `${gap}px` }}>
      <div className={styles.track}>
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
