/**
 * HeroSection: home hero, a centred "poster". Giant headline, the product family standing in front of it (transparent cutouts of the studio renders
 * on a soft stage), spec callouts pinned to the flagship BMS, then an info bar with the pitch and CTAs.
 * Server component; HeroPointer is the only client part (pointer parallax via CSS variables, no re-render).
 * Copy comes from src/data/home, callout values from the product data so they can never disagree with the product page.
 */
import Image from "next/image";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";
import { hero, productEcosystem, techStack } from "@/data/home";
import productData from "@/data/products";
import HeroPointer from "./HeroPointer";
import styles from "./HeroSection.module.css";

// Quiet capability ticker: the shared protocols, then the short embedded/algorithm tags from the technology stack.
const TICKS = [
  ...productEcosystem.protocols,
  ...techStack.items
    .flatMap((i) => i.chips)
    .filter((c) => c.length <= 12 && !productEcosystem.protocols.includes(c)),
];

// The lineup: transparent cutouts in /media/hero. w/h = intrinsic size (layout is driven by the CSS classes).
const LINEUP = [
  { key: "telematics", w: 1100, h: 1067, priority: true },
  { key: "charger", w: 665, h: 1175, priority: true },
  { key: "bms", w: 1100, h: 782, priority: true },
];

const bms = productData["72v-120a-smart-bms"].specs;
const spec = (label) => bms.find((s) => s.label === label)?.value ?? "";

// Callouts on the BMS: anchor (a) and label (l) as % of the BMS box.
const CALLOUTS = [
  { text: spec("Operating Temp"), a: [51, 12], l: [88, 6] },
  {
    text: `${spec("Nominal Voltage")} · ${spec("Max Continuous Current")}`,
    a: [67, 70],
    l: [84, 103],
  },
  {
    text: spec("Communication").split(", ").join(" · "),
    a: [36, 77],
    l: [6, 100],
  },
];

export default function HeroSection() {
  const { headline } = hero;
  return (
    <section className={`${styles.hero} bp-grid`} data-hero>
      <HeroPointer />
      <div className={styles.glow} aria-hidden="true" />

      <div className={`container ${styles.top}`}>
        <p className={`eyebrow ${styles.eyebrow}`}>{hero.eyebrow}</p>
        <h1 className={`display ${styles.title}`}>
          <span className={styles.l1}>{headline.lead}</span>{" "}
          <span className="hl">{headline.accent}</span>
        </h1>
        <p className={styles.sub}>{hero.subheadline}</p>
        <div className={styles.actions}>
          <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="ghost">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </div>

      <div className={styles.stage} role="img" aria-label={hero.visualAlt}>
        <span className={styles.halo} aria-hidden="true" />
        <span className={`${styles.ring} ${styles.ring1}`} aria-hidden="true" />
        <span className={`${styles.ring} ${styles.ring2}`} aria-hidden="true" />
        {LINEUP.map(({ key, w, h, priority }) => (
          <div key={key} className={`${styles.slot} ${styles[key]}`}>
            <Image
              src={`/media/hero/${key}.webp`}
              alt=""
              width={w}
              height={h}
              priority={priority}
              sizes="(min-width: 1000px) 40vw, 90vw"
              className={styles.img}
              draggable={false}
            />
          </div>
        ))}
        {/* callouts sit in their own box over the BMS (same size and position) so they float and parallax on their own */}
        <div className={styles.callBox} aria-hidden="true">
          <ul className={styles.callouts}>
            <svg
              className={styles.leaders}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {CALLOUTS.map((c) => (
                <line
                  key={c.text}
                  x1={c.a[0]}
                  y1={c.a[1]}
                  x2={c.l[0]}
                  y2={c.l[1]}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            {CALLOUTS.map((c) => (
              <li key={c.text}>
                <i
                  className={styles.dot}
                  style={{ left: `${c.a[0]}%`, top: `${c.a[1]}%` }}
                />
                <span
                  className={styles.tag}
                  style={{ left: `${c.l[0]}%`, top: `${c.l[1]}%` }}
                >
                  {c.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`container ${styles.barWrap}`}>
        <div className={styles.bar}>
          <p className={styles.pitch}>{hero.body}</p>
          <ul className={styles.strip}>
            {hero.featureStrip.map((f) => (
              <li key={f.text}>
                <span className={styles.ico}>
                  <Icon name={f.iconName} size={16} />
                </span>
                {f.text}
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.concept}>Concept renders</p>
      </div>

      <div className={styles.ticker}>
        <p className={styles.tickerLabel}>Protocols &amp; platforms</p>
        <Marquee
          className={styles.marquee}
          speed={58}
          gap={44}
          items={TICKS.map((t) => (
            <span key={t} className={styles.tick}>
              {t}
            </span>
          ))}
        />
      </div>
    </section>
  );
}
