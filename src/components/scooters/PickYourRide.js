"use client";

/**
 * PickYourRide (home 03): "What will you ride for?" Four answers, one recommended scooter.
 * Client island (one piece of state). Answers are the scooters' own `forWho` lines from src/data/scooters.
 */
import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { scooters } from "@/data/scooters";
import styles from "./PickYourRide.module.css";

export default function PickYourRide() {
  const [i, setI] = useState(0);
  const m = scooters[i];

  return (
    <section className={styles.section} id="find-yours" aria-label="Find your scooter">
      <div className="container">
        <div className={styles.layout}>
          <Reveal className={styles.left}>
            <SectionHead
              index="03"
              label="Find yours"
              title={
                <>
                  What will you <span className="hl">ride for</span>?
                </>
              }
            />
            <div className={styles.answers} role="group" aria-label="What will you ride for?">
              {scooters.map((s, j) => (
                <button
                  key={s.slug}
                  type="button"
                  className={styles.answer}
                  aria-pressed={j === i}
                  onClick={() => setI(j)}
                >
                  <span className={styles.num}>{String(j + 1).padStart(2, "0")}</span>
                  <span className={styles.label}>{s.forWho}</span>
                  <span className={styles.tick} aria-hidden="true" />
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className={styles.result} style={{ "--accent": m.accent }} aria-live="polite">
            <span className={styles.ghost} aria-hidden="true">
              {m.name}
            </span>
            <div key={m.slug} className={styles.swap}>
              <Image
                src={m.image}
                alt={`Voltava ${m.name} electric scooter, ${m.colour.toLowerCase()} (concept render)`}
                width={m.w}
                height={m.h}
                sizes="(min-width: 1000px) 34vw, 86vw"
                className={styles.img}
              />
              <div className={styles.copy}>
                <p className={styles.tag}>We suggest</p>
                <h3 className={styles.name}>Voltava {m.name}</h3>
                <p className={styles.blurb}>{m.blurb}</p>
                <div className={styles.actions}>
                  <Button href="/contact?interest=test-ride">Ask about a test ride</Button>
                  <Button href={`/scooters/${m.slug}`} variant="ghost">
                    See {m.name}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
