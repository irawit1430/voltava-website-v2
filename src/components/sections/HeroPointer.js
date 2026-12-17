"use client";

/** HeroPointer: writes the pointer position to --mx / --my (-0.5..0.5) on the hero so CSS can parallax the lineup. No re-render, off on touch and reduced motion. */
import { useEffect } from "react";

export default function HeroPointer() {
  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!(hero instanceof HTMLElement) || matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    hero.addEventListener("pointermove", move);
    return () => {
      hero.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
