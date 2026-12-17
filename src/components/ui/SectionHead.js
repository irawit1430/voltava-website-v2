/**
 * SectionHead: mono index label, display h2 and lead paragraph (the site-wide section header pattern).
 * Props: index ("01"), label ("Product ecosystem"), title (node), lead (node), align "left" | "center", as (heading tag, default "h2"), className.
 * Renders "01 / PRODUCT ECOSYSTEM" with the lime square; pass only `label` for an unnumbered eyebrow.
 */
import styles from "./SectionHead.module.css";

export default function SectionHead({ index = undefined, label, title, lead = undefined, align = "left", as: Heading = /** @type {import("react").ElementType} */ ("h2"), className = "" }) {
  return (
    <div className={`${styles.head} ${align === "center" ? styles.center : ""} ${className}`}>
      {label && <p className="eyebrow">{index ? `${index} / ${label}` : label}</p>}
      <Heading className="h2">{title}</Heading>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
