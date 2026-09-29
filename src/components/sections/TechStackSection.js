// Home section 04: technology stack. Server component; the interactive diagram + cards are a client island.
import { techStack } from "@/data/home";
import SectionHead from "@/components/ui/SectionHead";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import TechStackDiagram from "./TechStackDiagram";
import styles from "./TechStackSection.module.css";

export default function TechStackSection() {
  const { index, label, title, text, items, architecture, cta } = techStack;
  return (
    <section id="technology" aria-label={label} className={`section section--mint ${styles.section}`}>
      <div className="container">
        <SectionHead index={index} label={label} title={title} lead={text} />
        <TechStackDiagram index={index} arch={architecture} items={items} />
        <Reveal className={styles.cta}>
          <Button href={cta.href} variant="dark">
            {cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
