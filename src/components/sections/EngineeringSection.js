// Home section 06: engineering capability. Server component: capability list + the image-based "Inside the BMS" anatomy (client island).
import { engineeringCapability } from "@/data/home";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import Anatomy from "./Anatomy";
import styles from "./EngineeringSection.module.css";

const pad = (n) => String(n).padStart(2, "0");

export default function EngineeringSection() {
  const { index, label, title, text, items, anatomy } = engineeringCapability;
  return (
    <section id="engineering" aria-label={label} className={`section ${styles.section}`}>
      <div className="container">
        <SectionHead index={index} label={label} title={title} lead={text} />
        <ul className={styles.caps}>
          {items.map((it, i) => (
            <Reveal as="li" key={it.id} i={i % 3} step={0.09} className={styles.cap}>
              <div className={styles.capTop}>
                <span className={styles.capIcon}>
                  <Icon name={it.iconName} size={22} />
                </span>
                <span className={styles.capNum}>{pad(i + 1)}</span>
              </div>
              <h3 className={styles.capTitle}>{it.title}</h3>
              <p className={styles.capText}>{it.text}</p>
              <ul className={styles.specs} aria-label="Key skills">
                {it.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
      <Anatomy index={index} view={anatomy} />
    </section>
  );
}
