"use client";

/**
 * Openings: expandable role cards (accessible disclosure: button + aria-expanded/aria-controls).
 * Props: openings [{ id, title, team, location, type, text, skills[] }], email (Apply goes to mailto:<email>?subject=Career%20enquiry: <title>), applyLabel.
 * Content stays in the DOM when collapsed (visibility:hidden keeps it out of the tab order). A #<role id> hash opens that role.
 */
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import styles from "./careers.module.css";

export default function Openings({ openings, email, applyLabel = "Apply" }) {
  // the first role starts open so the affordance is obvious
  const [open, setOpen] = useState(() => new Set(openings.slice(0, 1).map((o) => o.id)));

  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (openings.some((o) => o.id === id)) setOpen((prev) => new Set(prev).add(id));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [openings]);

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <ul className={styles.jobs}>
      {openings.map((o, i) => {
        const isOpen = open.has(o.id);
        return (
          <Reveal as="li" key={o.id} i={Math.min(i, 3)} id={o.id} className={`${styles.job} ${isOpen ? styles.jobOpen : ""}`}>
            <h3 className={styles.jobHeading}>
              <button
                type="button"
                id={`${o.id}-btn`}
                className={styles.jobBtn}
                aria-expanded={isOpen}
                aria-controls={`${o.id}-panel`}
                onClick={() => toggle(o.id)}
              >
                <span className={styles.jobNo}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.jobTitle}>{o.title}</span>
                <span className={styles.meta}>
                  <span className={`${styles.pill} ${styles.pillTeam}`}>
                    <Icon name="Layers" size={13} />
                    {o.team}
                  </span>
                  <span className={styles.pill}>
                    <Icon name="MapPin" size={13} />
                    {o.location}
                  </span>
                  <span className={styles.pill}>
                    <Icon name="Clock" size={13} />
                    {o.type}
                  </span>
                </span>
                <span className={styles.toggle} aria-hidden="true">
                  <Icon name="Plus" size={18} />
                </span>
              </button>
            </h3>
            <div id={`${o.id}-panel`} role="region" aria-labelledby={`${o.id}-btn`} className={styles.panel}>
              <div className={styles.panelClip}>
                <div className={styles.panelBody}>
                  <p className={styles.jobText}>{o.text}</p>
                  <ul className={styles.skills} aria-label={`Skills for ${o.title}`}>
                    {o.skills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <Button href={`mailto:${email}?subject=Career%20enquiry:%20${encodeURIComponent(o.title)}`} variant="dark" size="sm">
                    {applyLabel}
                    <span className="sr-only"> for {o.title}</span>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
