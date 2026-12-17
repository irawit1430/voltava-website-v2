/**
 * Faq: questions as native <details> (crawlable text, no JS) plus matching FAQPage JSON-LD.
 * Props: items [{ q, a }], index / label / title (SectionHead), id. Server component.
 */
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import JsonLd from "@/components/seo/JsonLd";
import { faqPage } from "@/lib/seo";
import styles from "./Faq.module.css";

export default function Faq({ items, index = undefined, label = "Good to know", title, id = "faq" }) {
  return (
    <section className={styles.section} id={id} aria-label="Frequently asked questions">
      <JsonLd data={faqPage(items)} />
      <div className="container">
        <div className={styles.layout}>
          <SectionHead index={index} label={label} title={title} />
          <Reveal className={styles.list}>
            {items.map((f) => (
              <details key={f.q} className={styles.item}>
                <summary>
                  <span>{f.q}</span>
                  <Icon name="Plus" size={20} className={styles.plus} />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
