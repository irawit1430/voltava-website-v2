"use client";

/**
 * Reveal: fades and rises 24px into place once, when scrolled into view. Motion is off under prefers-reduced-motion.
 * Props: as (tag, default "div"), delay (s), i + step (stagger: delay += i * step, step defaults to 0.08), y (px, default 24),
 *        duration (s), className, ...native props. Stagger a group with <Reveal i={index}>.
 */
import { motion, MotionConfig } from "framer-motion";

export default function Reveal({ as = "div", delay = 0, i = 0, step = 0.08, y = 24, duration = 0.8, className = undefined, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <MotionConfig reducedMotion="user">
      <Tag
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration, delay: delay + i * step, ease: [0.16, 1, 0.3, 1] }}
        {...rest}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
}
