/**
 * PageHero: first section of every inner page (blueprint grid, mint + blue glow, mono eyebrow, display h1 with one lime-highlighted word).
 * Props:
 *   eyebrow  string, e.g. "Our Products" (rendered as the mono lime-square label)
 *   title    { before, accent, after? } (accent gets the .hl swash); a plain string/node also works
 *   text     lead paragraph (node)
 *   actions  node, usually one or two <Button>s
 *   visual   node shown in a right column at >=1000px (below the copy on narrower screens); give it its own height / aspect-ratio
 *   crumbs   [{ label, href }], last item is the current page (its href is ignored); rendered as a breadcrumb nav above the eyebrow
 *   align    "left" (default) | "center" (a `visual` then sits below the copy)
 * Server component. The entrance is pure CSS (no JS needed) and is skipped under prefers-reduced-motion (globals.css collapses durations).
 * The section already clears the floating header (padding-top: calc(var(--nav-space) + 40px)); do not add your own.
 */
import Link from "next/link";
import styles from "./PageHero.module.css";

export default function PageHero({ eyebrow, title, text, actions = undefined, visual = undefined, crumbs = undefined, align = "left", className = "" }) {
  const isObj = title && typeof title === "object" && !("props" in title) && ("before" in title || "accent" in title);
  const heading = isObj ? (
    <>
      {title.before}
      {title.accent && (
        <>
          {title.before ? " " : ""}
          <span className="hl">{title.accent}</span>
        </>
      )}
      {title.after && <> {title.after}</>}
    </>
  ) : (
    title
  );

  return (
    <section className={`${styles.hero} bp-grid ${align === "center" ? styles.center : ""} ${visual ? styles.withVisual : ""} ${className}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          {crumbs?.length > 0 && (
            <nav className={`${styles.crumbs} ${styles.rise}`} aria-label="Breadcrumb" style={{ "--i": 0 }}>
              <ol>
                {crumbs.map((c, i) => {
                  const last = i === crumbs.length - 1;
                  return (
                    <li key={`${c.label}-${i}`}>
                      {last || !c.href ? (
                        <span aria-current={last ? "page" : undefined}>{c.label}</span>
                      ) : (
                        <Link href={c.href}>{c.label}</Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
          {eyebrow && (
            <p className={`eyebrow ${styles.rise}`} style={{ "--i": 1 }}>
              {eyebrow}
            </p>
          )}
          <h1 className={`display ${styles.title} ${styles.rise}`} style={{ "--i": 2 }}>
            {heading}
          </h1>
          {text && (
            <p className={`lead ${styles.text} ${styles.rise}`} style={{ "--i": 3 }}>
              {text}
            </p>
          )}
          {actions && (
            <div className={`${styles.actions} ${styles.rise}`} style={{ "--i": 4 }}>
              {actions}
            </div>
          )}
        </div>
        {visual && (
          <div className={`${styles.visual} ${styles.rise}`} style={{ "--i": 3 }}>
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}
