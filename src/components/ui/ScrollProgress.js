"use client";

/**
 * ScrollProgress: 3px lime bar across the top of the viewport showing page scroll progress.
 * No props. Already mounted once in the root layout: do not add it to pages.
 */
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import styles from "./ScrollProgress.module.css";

export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div className={styles.bar} style={{ scaleX: reduce ? scrollYProgress : smooth }} aria-hidden="true" />;
}
