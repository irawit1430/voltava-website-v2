"use client";

/**
 * IndustryNav: compact sticky anchor pills for the industry rows. Highlights the row under the reading line.
 * Props: items [{ slug, title }], label (aria-label).
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./IndustryNav.module.css";

export default function IndustryNav({ items, label }) {
  const [active, setActive] = useState(null);
  const box = useRef(null);

  // The row crossing a thin band near the upper third of the viewport is "current"
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.slug)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // On narrow screens the pills scroll sideways: keep the current one centred (never scrolls the page itself)
  useEffect(() => {
    const el = box.current;
    const cur = el?.querySelector('[aria-current="location"]');
    if (!el || !cur || el.scrollWidth <= el.clientWidth) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: cur.offsetLeft - (el.clientWidth - cur.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
  }, [active]);

  return (
    <nav className={styles.wrap} aria-label={label}>
      <ul className={styles.pills} ref={box}>
        {items.map((it, i) => (
          <li key={it.slug}>
            <Link href={`#${it.slug}`} className={styles.pill} aria-current={active === it.slug ? "location" : undefined}>
              <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
              {it.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
