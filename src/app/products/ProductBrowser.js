"use client";

/**
 * ProductBrowser: filter pills (All + product families) over the product grid.
 * Cards re-flow with framer-motion layout animation; MotionConfig reducedMotion="user" turns the movement off for reduced-motion visitors
 * (the filter still works, cards simply swap).
 */
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { productFamilies, productList } from "@/data/products";
import { productsPage } from "@/data/pages";
import ProductCard from "./ProductCard";
import styles from "./products.module.css";

const ALL = {
  id: "all",
  label: productsPage.allLabel,
  title: "The full range",
  text: `${productFamilies.map((f) => f.title).join(", ").replace(/, ([^,]*)$/, " and $1")} electronics, designed and built in India.`,
  slugs: productList.map((p) => p.slug),
};
const FILTERS = [ALL, ...productFamilies];

export default function ProductBrowser() {
  const [active, setActive] = useState(ALL.id);
  const current = FILTERS.find((f) => f.id === active) ?? ALL;
  const visible = productList.filter((p) => current.slugs.includes(p.slug));

  return (
    <section className={styles.browse} id="range" aria-label="Product range">
      <div className="container">
        <MotionConfig reducedMotion="user">
          <div className={styles.toolbar}>
            <div className={styles.toolText}>
              <p className="eyebrow">01 / Product range</p>
              <p className={styles.famLine} aria-live="polite">
                <strong>{current.title}.</strong> {current.text}
                <span className={styles.count}>
                  {" "}
                  Showing {visible.length} of {productList.length}
                </span>
              </p>
            </div>
            <div className={styles.pills} role="group" aria-label="Filter products by family">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" className={styles.pill} aria-pressed={active === f.id} onClick={() => setActive(f.id)}>
                  {active === f.id && (
                    <motion.span layoutId="pill-bg" className={styles.pillBg} transition={{ type: "spring", stiffness: 520, damping: 42 }} />
                  )}
                  <span className={styles.pillLabel}>{f.label}</span>
                  <span className={styles.pillCount}>{f.slugs.length}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.ul layout className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <motion.li
                  key={p.slug}
                  layout
                  className={styles.item}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProductCard product={p} index={productList.indexOf(p)} priority={productList.indexOf(p) < 3} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </MotionConfig>
      </div>
    </section>
  );
}
