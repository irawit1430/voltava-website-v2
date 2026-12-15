"use client";

/**
 * IndustriesShowcase: tab list + large photo card that crossfades between industries (client island of IndustriesSection).
 * Props: items [{ slug, href, title, subtitle, text, chips[], iconName, image, products[{ title, href }] }].
 * Tabs are real buttons (role=tab, roving tabindex, arrow keys / Home / End). Reduced motion: the global rule makes swaps instant.
 */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import styles from "./IndustriesSection.module.css";

// The data has no picture descriptions; these describe what each (AI concept) render actually shows.
const IMAGE_ALT = {
  "electric-mobility": "An electric three-wheeler and an electric scooter parked on a tree-lined city street",
  "fleet-operators": "White electric delivery vans plugged into DC fast chargers at a fleet depot at sunset",
  "energy-storage": "Wall-mounted battery storage cabinets and inverters along a clean utility room wall",
  "renewable-energy": "Rooftop solar panels under a clear blue sky with a city skyline behind",
  "industrial-applications": "Outdoor equipment cabinet at the foot of a telecom tower at sunset",
};

const pad = (n) => String(n).padStart(2, "0");

export default function IndustriesShowcase({ items }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const list = useRef(null);
  const n = items.length;

  const select = (i, focus) => {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const next = step ? (active + step + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  // In the horizontal (mobile) scroller, keep the selected chip centred
  useEffect(() => {
    const el = tabs.current[active];
    const box = list.current;
    if (!el || !box || box.scrollWidth <= box.clientWidth) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
  }, [active]);

  return (
    <div className={styles.showcase}>
      <div className={styles.tabs} role="tablist" aria-label="Industries served" ref={list} onKeyDown={onKeyDown}>
        {items.map((it, i) => (
          <button
            key={it.slug}
            ref={(el) => { tabs.current[i] = el; }}
            id={`ind-tab-${it.slug}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`ind-panel-${it.slug}`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => select(i)}
          >
            <span className={styles.tabNum}>{pad(i + 1)}</span>
            <Icon name={it.iconName} size={20} className={styles.tabIcon} />
            <span className={styles.tabText}>
              <span className={styles.tabTitle}>{it.title}</span>
              <span className={styles.tabSub}>{it.subtitle}</span>
            </span>
            <Icon name="ArrowRight" size={18} className={styles.tabArrow} />
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <div className={styles.photos}>
          {items.map((it, i) => (
            <Image
              key={it.slug}
              src={it.image}
              alt={i === active ? IMAGE_ALT[it.slug] ?? it.title : ""}
              width={1536}
              height={1024}
              sizes="(min-width: 900px) 62vw, calc(100vw - 48px)"
              loading="lazy"
              fetchPriority={i === 0 ? undefined : "low"}
              className={`${styles.photo} ${i === active ? styles.on : ""}`}
            />
          ))}
          <span className={`${styles.tag} ${styles.tagIdx}`}>
            {pad(active + 1)} / {pad(n)}
          </span>
          <span className={`${styles.tag} ${styles.tagNote}`}>Concept render</span>
        </div>

        <div className={styles.captions}>
          {items.map((it, i) => (
            <div
              key={it.slug}
              id={`ind-panel-${it.slug}`}
              role="tabpanel"
              aria-labelledby={`ind-tab-${it.slug}`}
              className={styles.panel}
              data-active={i === active || undefined}
            >
              <div className={styles.glass}>
                <div className={styles.capHead}>
                  <p className={styles.capKicker}>{it.subtitle}</p>
                  <h3 className={styles.capTitle}>{it.title}</h3>
                </div>
                <p className={styles.capText}>{it.text}</p>
                <ul className={styles.proof} aria-label="Highlights">
                  {it.chips.map((c) => (
                    <li key={c} className="chip">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.actions}>
                <div className={styles.prods}>
                  <span className={styles.prodsLabel}>Products</span>
                  <ul>
                    {it.products.map((p) => (
                      <li key={p.href}>
                        <Link href={p.href} className={styles.prod}>
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button href={it.href} variant="dark" size="sm" className={styles.explore}>
                  Explore<span className="sr-only"> {it.title}</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
