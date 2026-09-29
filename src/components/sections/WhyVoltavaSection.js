// Home section 05: why Voltava. Server component (Counter and Reveal are the client bits).
import { whyVoltava } from "@/data/home";
import SectionHead from "@/components/ui/SectionHead";
import Button from "@/components/ui/Button";
import Counter from "@/components/ui/Counter";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import styles from "./WhyVoltavaSection.module.css";

const pad = (n) => String(n).padStart(2, "0");
const ACCENT = 2; // the lime tile (the 100K+ packs target): the one figure worth leading with

// Faint PCB traces behind the stats: 45-degree bends, via rings, a few live (lime) pads. Decorative.
function CircuitArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 640 560" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 96H112L152 136H300" />
        <path d="M0 232H84L124 192H236L276 232H430" />
        <path d="M0 372H60L100 412H210V520" />
        <path d="M640 64H524L484 104H372" />
        <path d="M640 268H556L516 308H404V448" />
        <path d="M640 452H580L548 484H470" />
        <path d="M300 0V56L340 96H452" />
        <path d="M150 560V478L190 438H330" />
        <path d="M212 232V300H320" />
        <rect x="392" y="170" width="112" height="80" rx="10" />
        <path d="M410 170v-10M436 170v-10M462 170v-10M488 170v-10M410 250v10M436 250v10M462 250v10M488 250v10" />
      </g>
      <g stroke="currentColor" strokeWidth="1.4">
        <circle cx="300" cy="136" r="5" />
        <circle cx="430" cy="232" r="5" />
        <circle cx="210" cy="520" r="5" />
        <circle cx="372" cy="64" r="5" />
        <circle cx="404" cy="448" r="5" />
        <circle cx="470" cy="484" r="5" />
        <circle cx="452" cy="96" r="5" />
        <circle cx="330" cy="438" r="5" />
        <circle cx="320" cy="300" r="5" />
      </g>
      <g fill="#7ce82f">
        <circle cx="300" cy="136" r="2.4" />
        <circle cx="404" cy="448" r="2.4" />
        <circle cx="452" cy="96" r="2.4" />
        <circle cx="330" cy="438" r="2.4" />
      </g>
    </svg>
  );
}

export default function WhyVoltavaSection() {
  const { index, label, title, text, bullets, stats, statsNote, cta } = whyVoltava;
  return (
    <section id="why-voltava" aria-label={label} className={`section section--white ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.left}>
          <SectionHead
            index={index}
            label={label}
            title={
              <>
                {title.before} <span className="hl">{title.accent}</span>
              </>
            }
            lead={text}
          />
          <ul className={styles.bullets}>
            {bullets.map((b, i) => (
              <Reveal as="li" key={b} i={i} step={0.07} y={14} className={styles.bullet}>
                <span className={styles.check}>
                  <Icon name="Check" size={14} strokeWidth={3} />
                </span>
                {b}
              </Reveal>
            ))}
          </ul>
          <Button href={cta.href} variant="dark" className={styles.cta}>
            {cta.label}
          </Button>
        </div>

        <div className={styles.right}>
          <CircuitArt className={styles.art} />
          <ul className={styles.stats}>
            {stats.map((s, i) => (
              <Reveal as="li" key={s.label} i={i} step={0.07} className={styles.tile} data-accent={i === ACCENT || undefined}>
                <span className={styles.idx}>
                  {pad(i + 1)}
                  {s.target && <span className={styles.tag}>Target</span>}
                </span>
                <span className={styles.figure}>
                  <Counter value={s.value} className={styles.num} />
                  {s.suffix && <span className={styles.suffix}>{s.suffix}</span>}
                </span>
                <span className={styles.statLabel}>{s.label}</span>
              </Reveal>
            ))}
          </ul>
          {statsNote && <p className={styles.note}>{statsNote}</p>}
        </div>
      </div>
    </section>
  );
}
