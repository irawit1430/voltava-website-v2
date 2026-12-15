/**
 * RangeSection (home 01): the four scooters as tall rounded cards, each with its giant ghost name behind the cutout.
 * Server component. Data: scooters in src/data/scooters. Each card links to its block on /scooters.
 */
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { scooters } from "@/data/scooters";
import styles from "./RangeSection.module.css";

export default function RangeSection({ exclude }) {
  const list = exclude ? scooters.filter((s) => s.slug !== exclude) : scooters;
  return (
    <section className={styles.section} id="range" aria-label="The Voltava scooter range">
      <div className="container">
        <SectionHead
          index={exclude ? undefined : "01"}
          label={exclude ? "More scooters" : "The range"}
          title={
            exclude ? (
              <>
                Meet the <span className="hl">rest of the range</span>.
              </>
            ) : (
              <>
                Four scooters. One for <span className="hl">every street</span>.
              </>
            )
          }
          lead={exclude ? undefined : "Pick the one that fits your day: the commute, the market run, the delivery round or the long, comfortable ride."}
        />

        <ul className={`${styles.grid} ${exclude ? styles.three : ""}`}>
          {list.map((s, n) => (
            <Reveal as="li" key={s.slug} i={n}>
              <Link href={`/scooters/${s.slug}`} className={styles.card} style={{ "--accent": s.accent }}>
                <span className={styles.ghost} aria-hidden="true">
                  {s.name}
                </span>
                <Image
                  src={s.image}
                  alt=""
                  width={s.w}
                  height={s.h}
                  sizes="(min-width: 1100px) 24vw, (min-width: 640px) 44vw, 90vw"
                  className={styles.img}
                />
                <span className={styles.meta}>
                  <span className={styles.for}>{s.forWho}</span>
                  <strong className={styles.name}>Voltava {s.name}</strong>
                  <span className={styles.tag}>{s.tagline}</span>
                  <span className={styles.go}>
                    Meet {s.name} <Icon name="ArrowRight" size={16} />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <p className={styles.note}>Concept renders. Specs and pricing will be shared at launch.</p>
      </div>
    </section>
  );
}
