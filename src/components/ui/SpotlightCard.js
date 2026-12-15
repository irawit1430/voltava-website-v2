"use client";

/**
 * SpotlightCard: white card whose border and surface light up green under the cursor.
 * Props: as (tag, default "div"), className, ...native props. The pointer position goes straight to CSS variables (no re-render).
 * Add `pad0` in className to drop the default padding; children sit above the glow.
 */
import styles from "./SpotlightCard.module.css";

export default function SpotlightCard({ as: Tag = /** @type {"div" | "article" | "section"} */ ("div"), className = "", children, ...rest }) {
  const onPointerMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag className={`${styles.card} ${className}`} {...rest} onPointerMove={onPointerMove}>
      {children}
    </Tag>
  );
}
