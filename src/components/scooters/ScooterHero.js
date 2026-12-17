"use client";

/**
 * ScooterHero: layered, parallax hero stage. Every scooter has its own scene (art style, ghost word, copy tone) from src/data/scooters.
 * Props: models (items of src/data/scooters; several = the model switcher on the home page, one = a fixed model),
 *        product (true on /scooters/[slug]: no switcher, the page <h1> names the scooter).
 * Parallax: pointer position -> --mx / --my (-0.5..0.5), scroll through the stage -> --sy (0..1). Each layer moves by its own
 * depth in CSS (Scene.module.css), so nothing re-renders. Off for prefers-reduced-motion.
 */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import energy from "@/app/energy.module.css";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { SceneBack, SceneFront } from "./Scene";
import { scooters, scenes } from "@/data/scooters";
import styles from "./ScooterHero.module.css";

const pad = (n) => String(n).padStart(2, "0");

export default function ScooterHero({ models = scooters, product = false }) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(null); // the scene we are cross-fading away from
  const stage = useRef(null);
  const m = models[i];
  const many = models.length > 1;
  const { tone } = scenes[m.scene];
  const { lines, word, kind } = m.headline;

  const go = (j) => {
    if (j === i) return;
    setPrev(m);
    setI(j);
  };

  useEffect(() => {
    if (!prev) return;
    const t = setTimeout(() => setPrev(null), 950);
    return () => clearTimeout(t);
  }, [prev]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const scroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--sy", Math.min(Math.max(-r.top / r.height, 0), 1).toFixed(3));
      });
    };
    // clouds can be picked up and moved (they stay where they are dropped, until the model changes)
    let held = null;
    const grab = (e) => {
      const c = e.target.closest?.("[data-cloud]");
      if (!c) return;
      held = { c, x: e.clientX, y: e.clientY, gx: Number(c.dataset.gx || 0), gy: Number(c.dataset.gy || 0) };
      c.dataset.drag = "";
      try {
        c.setPointerCapture(e.pointerId);
      } catch {} // synthetic / already-ended pointers
    };
    const carry = (e) => {
      if (!held) return;
      const gx = held.gx + e.clientX - held.x;
      const gy = held.gy + e.clientY - held.y;
      held.c.dataset.gx = gx;
      held.c.dataset.gy = gy;
      held.c.style.setProperty("--gx", gx);
      held.c.style.setProperty("--gy", gy);
    };
    const drop = () => {
      if (held) delete held.c.dataset.drag;
      held = null;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", grab);
    el.addEventListener("pointermove", carry);
    el.addEventListener("pointerup", drop);
    el.addEventListener("pointercancel", drop);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", grab);
      el.removeEventListener("pointermove", carry);
      el.removeEventListener("pointerup", drop);
      el.removeEventListener("pointercancel", drop);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const fade = prev !== null || i !== 0;

  if (product) {
    return (
      <section className={energy.hero} aria-label={`Voltava ${m.name}`}>
        <div className={energy.wrap}>
          <div>
            <p className={energy.tag}>Voltava {m.name} · {m.forWho}</p>
            <h1><span className="sr-only">Voltava {m.name} electric scooter: </span>
              {lines[0]}<br />{lines[1]} <em>{word}</em>
            </h1>
            <p>{m.blurb}</p>
            <div className={energy.actions}>
              <Link href="/contact?interest=test-ride" className={energy.cta}>Book a test ride</Link>
              <Link href="/scooters">All scooters →</Link>
            </div>
          </div>
          <figure className={energy.visual}>
            <Image src={m.image} width={m.w} height={m.h} alt={`Voltava ${m.name} in ${m.colour}`} priority />
            <figcaption>{m.name} · {m.tagline} · Concept render</figcaption>
          </figure>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.hero} aria-label={product ? `Voltava ${m.name}` : "Voltava electric scooters"}>
      <div ref={stage} className={styles.stage} data-scene={m.scene} data-tone={tone} style={{ "--accent": m.accent }}>
        {/* ---- layers, back to front ---- */}
        {prev && <SceneBack key={`back-${prev.slug}`} m={prev} />}
        <SceneBack key={`back-${m.slug}`} m={m} fade={fade} priority={i === 0} />

        <div key={m.slug} className={styles.rider} style={{ aspectRatio: `${m.w} / ${m.h}` }}>
          <Image
            src={m.image}
            alt={`Voltava ${m.name} electric scooter, ${m.colour.toLowerCase()} (concept render)`}
            width={m.w}
            height={m.h}
            priority
            sizes="(min-width: 1000px) 46vw, 90vw"
            className={styles.scooter}
          />
        </div>

        {prev && <SceneFront key={`front-${prev.slug}`} m={prev} />}
        <SceneFront key={`front-${m.slug}`} m={m} fade={fade} />

        {/* soft tint so the copy stays readable (only on the dark scenes) */}
        <div className={styles.scrim} aria-hidden="true" />

        {/* ---- copy and controls ---- */}
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <i aria-hidden="true" /> {m.forWho}
          </p>
          <h1 key={m.slug} className={styles.title}>
            {product && <span className="sr-only">Voltava {m.name} electric scooter: </span>}
            {lines[0]} <br />
            {lines[1]}{" "}
            {kind === "brush" ? (
              <>
                <span className="sr-only">{word}</span>
                <span className={styles.brush} aria-hidden="true" />
              </>
            ) : (
              <span className={`${styles.word} ${styles[kind]}`}>{word}</span>
            )}
          </h1>
          <p className={styles.sub}>{m.blurb}</p>
          <div className={styles.actions}>
            <Button href="/contact?interest=test-ride">Book a test ride</Button>
            {product ? (
              <Link className={styles.glass} href="/scooters">
                All scooters <Icon name="ArrowRight" size={16} />
              </Link>
            ) : (
              <Link className={styles.glass} href={`/scooters/${m.slug}`}>
                Explore {m.name} <Icon name="ArrowRight" size={16} />
              </Link>
            )}
          </div>
        </div>

        <div className={styles.label}>
          <span>Essential electric scooter</span>
          <b>
            {m.name} · {m.tagline}
          </b>
        </div>

        <div className={styles.picker}>
          {many ? (
            <>
              <div className={styles.cards} role="tablist" aria-label="Choose a scooter">
                {models.map((s, j) => (
                  <button
                    key={s.slug}
                    type="button"
                    role="tab"
                    aria-selected={j === i}
                    className={styles.card}
                    onClick={() => go(j)}
                  >
                    <Image src={s.image} alt="" width={160} height={150} />
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
              <div className={styles.pager}>
                <b key={i}>
                  {pad(i + 1)}
                  <small>/{pad(models.length)}</small>
                </b>
                <button type="button" aria-label="Previous scooter" onClick={() => go((i + models.length - 1) % models.length)}>
                  <Icon name="ArrowRight" size={16} style={{ transform: "scaleX(-1)" }} />
                </button>
                <button type="button" aria-label="Next scooter" onClick={() => go((i + 1) % models.length)}>
                  <Icon name="ArrowRight" size={16} />
                </button>
              </div>
            </>
          ) : (
            <div className={styles.now}>
              <Image src={m.image} alt="" width={96} height={88} />
              <p>
                <b>{m.name}</b>
                <span>{m.forWho}</span>
              </p>
            </div>
          )}
        </div>

        <p className={styles.concept}>Concept renders</p>
      </div>
    </section>
  );
}
