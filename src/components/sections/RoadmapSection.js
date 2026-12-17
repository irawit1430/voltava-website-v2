"use client";

/**
 * RoadmapSection (home 08): Now / Next / Later as a horizontal timeline on desktop and a vertical one on phones.
 * A lime line draws from "Now" toward "Next" when the timeline scrolls into view; "Later" is dashed and quieter.
 * Directional only: the data carries no dates and none are shown. Data: roadmap in src/data/home.
 * Client component only for the in-view flag that starts the line draw (under reduced motion it snaps to the end state).
 */
import Link from "next/link";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { roadmap } from "@/data/home";
import styles from "./RoadmapSection.module.css";

function Item({ item }) {
  const inner = (
    <>
      <span className={styles.icon}>
        <Icon name={item.iconName} size={20} />
      </span>
      <div className={styles.itemBody}>
        <h4 className={styles.itemTitle}>{item.title}</h4>
        <p className={styles.itemText}>{item.text}</p>
      </div>
      {item.href && <Icon name="ArrowUpRight" size={18} className={styles.go} />}
    </>
  );
  return item.href ? (
    <Link href={item.href} className={`${styles.item} ${styles.link}`}>
      {inner}
    </Link>
  ) : (
    <div className={styles.item}>{inner}</div>
  );
}

export default function RoadmapSection() {
  const { index, label, title, text, note, horizons } = roadmap;
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { once: true, margin: "0px 0px -20% 0px" });

  return (
    <section className={`section bp-grid ${styles.section}`} id="roadmap">
      <div className="container">
        <Reveal>
          <SectionHead index={index} label={label} title={title} lead={text} />
        </Reveal>

        <div ref={stageRef} className={styles.stage} data-in={inView}>
          <ol className={styles.horizons}>
            {horizons.map((h, n) => (
              <Reveal as="li" key={h.id} i={n} step={0.14} className={styles.horizon} data-tone={h.id}>
                <span className={styles.node} aria-hidden="true" />
                <header className={styles.hHead}>
                  <p className={styles.kicker}>
                    <span>{String(n + 1).padStart(2, "0")}</span>
                    {h.title}
                  </p>
                  <h3 className={styles.hLabel}>{h.label}</h3>
                  <p className={styles.hText}>{h.text}</p>
                </header>
                <ul className={styles.items}>
                  {h.items.map((item) => (
                    <li key={item.title}>
                      <Item item={item} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>

        <p className={styles.note}>
          <Icon name="Info" size={14} />
          {note}
        </p>
      </div>
    </section>
  );
}
