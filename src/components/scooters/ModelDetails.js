/**
 * ModelDetails: the themed panel under a scooter's hero on /scooters/[slug]. Same art style as the hero (data-scene), made of the scene's own
 * assets: sky colour, one cloud, the ground strip along the bottom, a story line set in the scene's lettering, and three close-up crops of the render.
 * Props: m (item of src/data/scooters). Server component.
 */
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { scenes } from "@/data/scooters";
import styles from "./ModelDetails.module.css";

// close-ups of the cutout: [background-position x, y in %, zoom]. All four renders share the same three-quarter pose.
const CROPS = [
  [14, 14, 2.6], // front: headlamp and handlebar
  [96, 46, 2.3], // seat and rear
  [4, 94, 2.8], // front wheel and disc brake
];

export default function ModelDetails({ m }) {
  const sc = scenes[m.scene];
  const { title, word } = m.story;
  const at = title.indexOf(word);
  return (
    <section className={styles.section} data-scene={m.scene} aria-label={`More about the Voltava ${m.name}`}>
      <div className="container">
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/scooters">Scooters</Link>
            </li>
            <li aria-current="page">Voltava {m.name}</li>
          </ol>
        </nav>
        <div className={styles.panel}>
          <Image src={`/media/scooters/${sc.clouds}-2.webp`} alt="" width={900} height={400} className={styles.cloud} />
          <div className={styles.ground}>
            <Image src={`/media/scooters/${sc.ground}.webp`} alt="" fill sizes="100vw" className={styles.groundImg} />
          </div>

          <Reveal className={styles.copy}>
            <h2 className={styles.title}>
              {title.slice(0, at)}
              <span className={styles.word}>{word}</span>
              {title.slice(at + word.length)}
            </h2>
            <dl className={styles.facts}>
              <div>
                <dt>Colour</dt>
                <dd>
                  <i style={{ background: m.swatch }} aria-hidden="true" />
                  {m.colour}
                </dd>
              </div>
              <div>
                <dt>Specs and price</dt>
                <dd>Shared at launch</dd>
              </div>
            </dl>
            <div className={styles.actions}>
              <Button href="/contact?interest=test-ride">Ask about a test ride</Button>
              <Button href="/scooters" variant="ghost">
                Compare all four
              </Button>
            </div>
          </Reveal>

          <ul className={styles.tiles}>
            {CROPS.map(([x, y, z], n) => (
              <Reveal as="li" key={n} i={n} delay={0.1}>
                <div
                  className={styles.tile}
                  role="img"
                  aria-label={`Close-up of the Voltava ${m.name}`}
                  style={{ backgroundImage: `url(${m.image})`, backgroundPosition: `${x}% ${y}%`, backgroundSize: `${z * 100}% auto` }}
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
