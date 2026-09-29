"use client";

/**
 * Anatomy: "Inside the BMS". The flagship BMS render with four hotspots; hovering/tapping a hotspot or a step opens what sits behind it.
 * Props: index ("06"), view (engineeringCapability.anatomy: title, text, steps[{ id, label, title, text, chips[] }]) in the same order as SPOTS.
 * Replaces the old 3D exploded view: image only, no WebGL.
 */
import { useState } from "react";
import Image from "next/image";
import Frame from "@/components/ui/Frame";
import styles from "./Anatomy.module.css";

// Hotspot centres as % of the 1254px square render (72v-120a-smart-bms.webp), same order as the steps:
// enclosure (cooling fins), power stage (HV connectors), control board (lid), cell-sense (signal connector)
const SPOTS = [
  { x: 47, y: 22 },
  { x: 70, y: 62 },
  { x: 61, y: 44 },
  { x: 37, y: 66 },
];
const pad = (n) => String(n).padStart(2, "0");

export default function Anatomy({ index, view }) {
  const [active, setActive] = useState(0);
  const { steps } = view;

  return (
    <div className={styles.wrap}>
      <div className={`container ${styles.inner}`}>
        <Frame label={`FIG. ${index} / ANATOMY`} className={styles.plate}>
          <div className={styles.stage}>
            <div className={styles.canvas}>
              <Image
                src="/media/products/72v-120a-smart-bms.webp"
                alt="Voltava 72V 120A Smart BMS, concept render, with four numbered points on the enclosure, power connectors, lid and signal connector"
                width={1254}
                height={1254}
                sizes="(min-width: 1000px) 640px, 92vw"
                className={styles.img}
              />
              {SPOTS.map((p, i) => (
                <button
                  key={steps[i].id}
                  type="button"
                  className={styles.spot}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  data-on={i === active || undefined}
                  aria-pressed={i === active}
                  aria-label={`${pad(i + 1)} ${steps[i].title}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span>{i + 1}</span>
                </button>
              ))}
            </div>
            <p className={styles.hud} aria-hidden="true">
              {pad(active + 1)} / {pad(steps.length)} · {steps[active].label}
            </p>
          </div>
        </Frame>

        <div className={styles.side}>
          <header className={styles.head}>
            <h3 className={styles.title}>{view.title}</h3>
            <p className={styles.lead}>{view.text}</p>
          </header>

          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li
                key={s.id}
                className={styles.step}
                data-state={i === active ? "on" : undefined}
              >
                <h4 className={styles.stepHead}>
                  <button
                    type="button"
                    className={styles.stepBtn}
                    aria-expanded={i === active}
                    onClick={() => setActive(i)}
                  >
                    <span className={styles.stepNum}>{pad(i + 1)}</span>
                    <span className={styles.stepTitle}>{s.title}</span>
                  </button>
                </h4>
                <div className={styles.body}>
                  <div className={styles.bodyIn}>
                    <p className={styles.stepText}>{s.text}</p>
                    <ul className={styles.chips}>
                      {s.chips.map((c) => (
                        <li key={c} className="chip">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
