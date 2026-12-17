/**
 * BrandIntroSection: home section 01. Editorial statement with highlighted phrases, tagline, four pillars as a bento
 * and the values row. Server component (Reveal / SpotlightCard are client islands). Copy from brandIntro in src/data/home.
 */
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { brandIntro } from "@/data/home";
import styles from "./BrandIntroSection.module.css";

// Phrases inside the statement that get the lime marker. A phrase that is not in the copy is simply ignored.
const KEY_PHRASES = ["Indian energy electronics company", "smart BMS", "monitored, protected and optimized as one system"];

const VALUE_ICONS = { Safe: "ShieldCheck", Reliable: "Gauge", Sustainable: "Sun", "Future Ready": "Rocket" };

function Emphasis({ text, phrases }) {
  const re = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return text.split(re).map((part, i) =>
    phrases.includes(part) ? (
      <mark key={i} className={styles.mark}>
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

// Small line-art per pillar (decorative, top right of each tile)
const ART = {
  "indian-engineering": (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="60" cy="60" r="56" opacity=".5" />
      <circle cx="60" cy="60" r="38" opacity=".7" />
      <circle cx="60" cy="60" r="20" />
      <path d="M60 0v120M0 60h120" opacity=".35" />
      <circle cx="60" cy="60" r="4" fill="var(--volt)" stroke="none" />
    </svg>
  ),
  "product-first": (
    <svg viewBox="0 0 120 84" fill="none" stroke="currentColor" strokeWidth="1">
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <rect key={n} x={(n % 3) * 42} y={Math.floor(n / 3) * 44} width="36" height="36" rx="8" fill={n === 0 ? "var(--volt)" : "none"} stroke={n === 0 ? "none" : "currentColor"} />
      ))}
    </svg>
  ),
  "embedded-systems": (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="30" y="30" width="60" height="60" rx="8" />
      <rect x="44" y="44" width="32" height="32" rx="4" opacity=".7" />
      <circle cx="60" cy="60" r="4" fill="var(--volt)" stroke="none" />
      {[42, 54, 66, 78].map((p) => (
        <path key={p} d={`M${p} 30V14M${p} 90v16M30 ${p}H14M90 ${p}h16`} opacity=".55" />
      ))}
    </svg>
  ),
  reliability: (
    <svg viewBox="0 0 120 84" fill="none" stroke="currentColor" strokeWidth="1">
      {[0, 1, 2, 3, 4].map((n) => (
        <rect key={n} x={n * 6} y={n * 17} width={120 - n * 12} height="11" rx="5.5" fill={n === 0 ? "var(--volt)" : "none"} stroke={n === 0 ? "none" : "currentColor"} opacity={1 - n * 0.12} />
      ))}
    </svg>
  ),
};

// Bento spans on a 12-column grid (desktop): wide-narrow / narrow-wide
const SPAN = [styles.s7, styles.s5, styles.s5, styles.s7];

export default function BrandIntroSection() {
  const b = brandIntro;
  return (
    <section className={`section ${styles.section}`} aria-labelledby="brand-intro-title">
      {/* business-card diagonal: a lime stroke and a hairline running across the section */}
      <div className={styles.slash} aria-hidden="true">
        <i />
        <i />
      </div>

      <div className="container">
        <div className={styles.top}>
          <Reveal className={styles.lede}>
            <p className="eyebrow">
              {b.index} / {b.label}
            </p>
            <h2 id="brand-intro-title" className={styles.title}>
              {b.title}
            </h2>
            <p className={styles.tagline}>{b.tagline}</p>
            <Button href={b.cta.href} variant="ghost" size="sm">
              {b.cta.label}
            </Button>
          </Reveal>

          <Reveal className={styles.statementWrap} delay={0.12}>
            <p className={styles.statement}>
              <Emphasis text={b.statement} phrases={KEY_PHRASES} />
            </p>
          </Reveal>
        </div>

        <ul className={styles.bento}>
          {b.pillars.map((p, i) => (
            <Reveal as="li" key={p.id} i={i} className={`${styles.cell} ${SPAN[i] || styles.s6}`}>
              <SpotlightCard className={styles.card}>
                <span className={styles.art} aria-hidden="true">
                  {ART[p.id]}
                </span>
                <div className={styles.cardTop}>
                  <span className={styles.icon}>
                    <Icon name={p.iconName} size={22} />
                  </span>
                  <span className={styles.num} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <p className={styles.cardText}>{p.text}</p>
                </div>
                <p className={styles.proof}>
                  {p.proof.split(" · ").map((part) => (
                    <span key={part}>{part}</span>
                  ))}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>

        <Reveal className={styles.values}>
          <p className={styles.valuesLabel}>Values</p>
          <ul className={styles.valueList}>
            {b.values.map((v) => (
              <li key={v} className={styles.value}>
                <span className={styles.valueIcon}>
                  <Icon name={VALUE_ICONS[v] || "Check"} size={16} strokeWidth={2} />
                </span>
                {v}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
