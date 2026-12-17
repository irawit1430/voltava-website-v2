/**
 * CTASection (home 10): the closing moment. A big lime panel with generous type, direct-contact chips and the Voltava V used as a
 * window: the macro-PCB loop plays inside the mark (CSS mask from /brand/voltava-mark.svg). Server component (VideoLoop and Reveal are
 * client islands). Data: cta in src/data/home, contact.address in src/data/site. Ink on lime throughout (>= 4.5:1).
 */
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import VideoLoop from "@/components/ui/VideoLoop";
import { cta } from "@/data/home";
import { contact } from "@/data/site";
import styles from "./CTASection.module.css";

const ACCENT = "Smarter Energy Future"; // highlighted inside cta.title when present

const lines = [
  ...cta.lines.map((l) => ({ ...l, icon: /mail/i.test(l.label) ? "Mail" : "Phone" })),
  { label: "Visit", value: contact.address.display, href: null, icon: "MapPin" },
];

function Title({ text }) {
  const at = text.indexOf(ACCENT);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className={styles.accent}>{ACCENT}</span>
      {text.slice(at + ACCENT.length)}
    </>
  );
}

export default function CTASection() {
  return (
    <section className={styles.section} id="cta">
      <div className="container">
        <Reveal y={40} duration={1} className={styles.panel}>
          {/* the V as a window onto the energy-flow loop (poster only under reduced motion) */}
          <div className={styles.visual}>
            <VideoLoop
              alt="" src="/media/video/energy-flow.mp4"
              poster="/media/video/energy-flow-poster.webp"
              className={styles.vwin}
            />
          </div>

          <div className={styles.copy}>
            <p className={`eyebrow ${styles.eyebrow}`}>{cta.eyebrow}</p>
            <h2 className={styles.title}>
              <Title text={cta.title} />
            </h2>
            <p className={styles.text}>{cta.text}</p>
            <div className={styles.actions}>
              <Button href={cta.primary.href} variant="dark">
                {cta.primary.label}
              </Button>
              <Button href={cta.secondary.href} variant="ghost">
                {cta.secondary.label}
              </Button>
            </div>
          </div>

          <ul className={styles.lines}>
            {lines.map((l) => {
              const inner = (
                <>
                  <span className={styles.lineIcon}>
                    <Icon name={l.icon} size={18} />
                  </span>
                  <span className={styles.lineText}>
                    <span className={styles.lineLabel}>{l.label}</span>
                    <span className={styles.lineValue}>{l.value}</span>
                  </span>
                  {l.href && <Icon name="ArrowUpRight" size={18} className={styles.lineArrow} />}
                </>
              );
              return (
                <li key={l.label}>
                  {l.href ? (
                    <a className={styles.line} href={l.href}>
                      {inner}
                    </a>
                  ) : (
                    <div className={styles.line}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
