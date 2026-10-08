/**
 * RideYourDay (home 02): two big painted scenes (LITE by the sea, CARGO at dusk) with a short caption each.
 * Server component. Images are AI concept illustrations, no people.
 */
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import styles from "./RideYourDay.module.css";

const scenes = [
  {
    slug: "lite",
    src: "/media/scooters/card-lite.webp",
    w: 1500,
    h: 1000,
    alt: "Voltava LITE electric scooter parked on a sunny seaside promenade (concept illustration)",
    kicker: "Easy weekends",
    title: "Sunny-side rides",
    text: "Light, bright and easy to park.",
  },
  {
    slug: "cargo",
    src: "/media/scooters/scene-cargo.webp",
    w: 1122,
    h: 1402,
    alt: "Voltava CARGO electric scooter with a delivery box at sunset above a town (concept illustration)",
    kicker: "Deliveries till dusk",
    title: "Built for the last mile",
    text: "A big box, a crash guard, a centre stand.",
  },
];

export default function RideYourDay() {
  return (
    <section className={styles.section} id="ride-your-day" aria-label="Ride your day">
      <div className="container">
        <SectionHead
          index="02"
          label="Ride your day"
          title={
            <>
              From first light to <span className="hl">last drop</span>.
            </>
          }
        />
        <div className={styles.grid}>
          {scenes.map((s, n) => (
            <Reveal key={s.slug} i={n} className={styles.cell}>
              <Link href={`/scooters/${s.slug}`} className={styles.card}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  sizes="(min-width: 900px) 58vw, 94vw"
                  className={styles.img}
                />
                <span className={styles.shade} aria-hidden="true" />
                <span className={styles.kicker}>{s.kicker}</span>
                <span className={styles.caption}>
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </span>
                <span className={styles.arrow}>
                  <Icon name="ArrowUpRight" size={20} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
