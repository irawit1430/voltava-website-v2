"use client";

/**
 * SubNav: sticky section index for a product page with scrollspy.
 * items: [{ id, label }], each id is a section id on the page. On narrow screens the pill scrolls sideways and keeps the active item centred.
 */
import { useEffect, useRef, useState } from "react";
import styles from "./productDetail.module.css";

export default function SubNav({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  const rail = useRef(null);
  const lockUntil = useRef(0); // after a click, ignore the spy while the page scrolls there

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return;
        const hit = entries.filter((e) => e.isIntersecting).map((e) => e.target.id);
        if (hit.length) setActive(hit[hit.length - 1]);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const r = rail.current;
    const el = r?.querySelector('[aria-current="true"]');
    if (!r || !el || r.scrollWidth <= r.clientWidth) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    r.scrollTo({ left: el.offsetLeft - (r.clientWidth - el.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav className={styles.subnav} aria-label="On this page">
      <ul className={styles.rail} ref={rail}>
        {items.map((it, n) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className={styles.railLink}
              aria-current={active === it.id ? "true" : undefined}
              onClick={() => {
                setActive(it.id);
                lockUntil.current = Date.now() + 900;
              }}
            >
              <span className={styles.railIdx}>{String(n + 1).padStart(2, "0")}</span>
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
