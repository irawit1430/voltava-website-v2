// Home section 03: industries served. Server component; the interactive showcase is a small client island.
import { industries } from "@/data/home";
import { productList } from "@/data/products";
import SectionHead from "@/components/ui/SectionHead";
import Button from "@/components/ui/Button";
import IndustriesShowcase from "./IndustriesShowcase";
import styles from "./IndustriesSection.module.css";

const productTitle = Object.fromEntries(productList.map((p) => [p.slug, p.title]));

export default function IndustriesSection() {
  const { index, label, title, text, cta } = industries;
  // Only what the client island needs crosses the boundary (product slugs resolved to titles + links)
  const items = industries.items.map(({ productSlugs, ...it }) => ({
    ...it,
    products: productSlugs.map((slug) => ({ title: productTitle[slug], href: `/products/${slug}` })),
  }));

  return (
    <section id="industries" aria-label={label} className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.top}>
          <SectionHead className={styles.topHead} index={index} label={label} title={title} lead={text} />
          <Button href={cta.href} variant="ghost" className={styles.topCta}>
            {cta.label}
          </Button>
        </div>
        <IndustriesShowcase items={items} />
      </div>
    </section>
  );
}
