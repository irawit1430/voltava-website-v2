/**
 * Frame: hairline "instrument" frame with corner ticks and an optional mono caption.
 * Props: label (string, e.g. "FIG. 01 / BMS CORE"), as (tag, default "div"), className, ...native props.
 * On a non-default background set --frame-bg so the caption knockout matches (e.g. style={{ "--frame-bg": "var(--bg-mint)" }}).
 */
import styles from "./Frame.module.css";

export default function Frame({ as: Tag = /** @type {"div" | "article" | "section"} */ ("div"), label, className = "", children, ...rest }) {
  return (
    <Tag className={`${styles.frame} ${className}`} {...rest}>
      <i className={`${styles.tick} ${styles.tl}`} aria-hidden="true" />
      <i className={`${styles.tick} ${styles.tr}`} aria-hidden="true" />
      <i className={`${styles.tick} ${styles.bl}`} aria-hidden="true" />
      <i className={`${styles.tick} ${styles.br}`} aria-hidden="true" />
      {label && <span className={styles.label}>{label}</span>}
      {children}
    </Tag>
  );
}
