/**
 * ProductEcosystemSection: home section 02. Bento of the six products (flagship 2x2), protocol bus row and a CTA.
 * Server component (Reveal, SpotlightCard and ProductImage are client islands). Copy from productEcosystem in src/data/home.
 */
import Link from "next/link";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ProductImage from "@/components/ui/ProductImage";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { productEcosystem as pe } from "@/data/home";
import productData, { productFamilies } from "@/data/products";
import styles from "./ProductEcosystemSection.module.css";

const familyLabel = (id) => productFamilies.find((f) => f.id === id)?.label || id;

// The flagship tile carries a short spec readout, taken from the product data (never retyped here).
const SPEC_LABELS = ["Nominal Voltage", "Max Continuous Current", "Peak Current", "Operating Temp"];
const specsFor = (slug) => (productData[slug]?.specs || []).filter((s) => SPEC_LABELS.includes(s.label));

function ProductCard({ item, priority }) {
  const big = item.featured;
  const specs = big ? specsFor(item.slug) : [];
  return (
    <SpotlightCard as="article" className={`pad0 ${styles.card} ${big ? styles.big : ""}`}>
      <div className={styles.media}>
        <ProductImage
          src={item.image}
          alt={`${item.title}, concept render`}
          width={1200}
          height={big ? 900 : 780}
          priority={priority}
          sizes={big ? "(min-width: 1100px) 840px, 100vw" : "(min-width: 1100px) 410px, (min-width: 700px) 50vw, 100vw"}
        />
        {big && <span className={styles.flag}>Flagship</span>}
        {big && <span className={styles.concept}>Concept render</span>}
      </div>

      <div className={styles.body}>
        <div className={styles.copy}>
          <p className={styles.meta}>
            <span className={styles.family}>{familyLabel(item.family)}</span>
            {item.purpose}
          </p>
          <h3 className={styles.title}>
            <Link href={item.href} className={styles.stretch}>
              {item.title}
            </Link>
          </h3>
          <p className={styles.blurb}>{item.blurb}</p>
          <ul className={styles.chips}>
            {item.chips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        {specs.length > 0 && (
          <dl className={styles.specs}>
            {specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <span className={styles.foot} aria-hidden="true">
          View details
          <span className={styles.go}>
            <Icon name="ArrowUpRight" size={18} strokeWidth={2} />
          </span>
        </span>
      </div>
    </SpotlightCard>
  );
}

export default function ProductEcosystemSection() {
  return (
    <section className={`section section--mint ${styles.section}`} id="products">
      <div className="container">
        <Reveal>
          <SectionHead index={pe.index} label={pe.label} title={pe.title} lead={pe.text} />
        </Reveal>

        <div className={styles.grid}>
          {pe.items.map((item, i) => (
            <Reveal key={item.slug} i={i} step={0.07} className={`${styles.cell} ${item.featured ? styles.bigCell : ""}`}>
              <ProductCard item={item} priority={false} />
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.bus}>
          <div className={styles.busCopy}>
            <p className={styles.busLabel}>Shared protocols</p>
            <ul className={styles.protocols}>
              {pe.protocols.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <Button href={pe.cta.href} variant="dark">
            {pe.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
