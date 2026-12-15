/**
 * ModelBlock: one scooter on /scooters (id = slug, so /scooters#city works). Tinted stage with the ghost name + cutout, copy beside it.
 * Props: s (item of src/data/scooters), flip (stage on the right at >= 900px). Server component.
 */
import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./ModelBlock.module.css";

export default function ModelBlock({ s, flip = false }) {
  return (
    <article id={s.slug} className={`${styles.block} ${flip ? styles.flip : ""}`} data-scene={s.scene} style={{ "--accent": s.accent }}>
      <Reveal className={styles.stage}>
        <span className={styles.ghost} aria-hidden="true">
          {s.name}
        </span>
        <Image
          src={s.image}
          alt={`Voltava ${s.name} electric scooter, ${s.colour.toLowerCase()} (concept render)`}
          width={s.w}
          height={s.h}
          sizes="(min-width: 900px) 46vw, 92vw"
          className={styles.img}
        />
      </Reveal>

      <Reveal delay={0.1} className={styles.body}>
        <p className="eyebrow">{s.forWho}</p>
        <h2 className={styles.name}>Voltava {s.name}</h2>
        <p className={styles.tag}>{s.tagline}</p>
        <p className={styles.blurb}>{s.blurb}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Colour</dt>
            <dd>
              <i style={{ background: s.swatch }} aria-hidden="true" />
              {s.colour}
            </dd>
          </div>
          <div>
            <dt>Specs and price</dt>
            <dd>Shared at launch</dd>
          </div>
        </dl>
        <div className={styles.actions}>
          <Button href={`/scooters/${s.slug}`}>Explore {s.name}</Button>
          <Button href="/contact?interest=test-ride" variant="ghost">
            Ask about a test ride
          </Button>
        </div>
      </Reveal>
    </article>
  );
}
