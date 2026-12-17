/**
 * CtaBand: the big rounded lime panel that closes every inner page (and matches the home CTA).
 * Props:
 *   eyebrow    optional mono label above the title
 *   title      string | node (h2)
 *   text       supporting paragraph
 *   primary    { label, href }  -> dark Button
 *   secondary  { label, href, external? } -> ghost Button (http(s) links open in a new tab automatically)
 *   lines      optional [{ label, value, href }] direct-contact chips (e.g. Call / Email); icon is picked from the label
 *   id         optional section id
 * Server component. It supplies its own vertical padding and the .container, so drop it straight between the last section and the footer.
 * Accepts the shape of `cta` in src/data/home directly: <CtaBand {...cta} />.
 */
import Button from "./Button";
import Icon from "./Icon";
import Reveal from "./Reveal";
import styles from "./CtaBand.module.css";

const iconFor = (label = "") => {
  const l = label.toLowerCase();
  if (/(call|phone|tel)/.test(l)) return "Phone";
  if (/(mail)/.test(l)) return "Mail";
  if (/(whatsapp|chat)/.test(l)) return "MessageCircle";
  if (/(visit|address|location)/.test(l)) return "MapPin";
  return "ArrowUpRight";
};

// Faint PCB traces + a bolt outline, drawn once as a watermark behind the panel content
function Watermark() {
  return (
    <svg className={styles.mark} viewBox="0 0 640 420" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 372H132L182 322H330L372 364H474L516 322H640" />
        <path d="M128 0V96L170 138H300L344 94H428V34" />
        <path d="M580 0V84L536 128H436" />
        <path d="M36 226H108L150 268H266" />
        <path d="M640 236H566L530 200H478" />
        <path d="M232 322V268" />
        {/* bolt */}
        <path d="M356 70L268 226h72l-30 122 112-170h-74z" strokeWidth="2" />
      </g>
      <g fill="var(--volt)" stroke="currentColor" strokeWidth="1.5">
        {[
          [132, 372],
          [330, 322],
          [516, 322],
          [428, 34],
          [300, 138],
          [436, 128],
          [108, 226],
          [266, 268],
          [478, 200],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" />
        ))}
      </g>
    </svg>
  );
}

export default function CtaBand({ eyebrow = undefined, title, text, primary, secondary = undefined, lines = undefined, id = undefined }) {
  const hasLines = lines?.length > 0;
  return (
    <section className={styles.section} id={id}>
      <div className="container">
        <Reveal y={32} className={`${styles.panel} ${hasLines ? styles.split : ""}`}>
          <Watermark />
          <div className={styles.body}>
            {eyebrow && <p className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</p>}
            <h2 className={`h2 ${styles.title}`}>{title}</h2>
            {text && <p className={styles.text}>{text}</p>}
            {(primary || secondary) && (
              <div className={styles.actions}>
                {primary && (
                  <Button href={primary.href} variant="dark">
                    {primary.label}
                  </Button>
                )}
                {secondary && (
                  <Button href={secondary.href} variant="ghost">
                    {secondary.label}
                  </Button>
                )}
              </div>
            )}
          </div>
          {hasLines && (
            <ul className={styles.lines}>
              {lines.map((l) => {
                const inner = (
                  <>
                    <span className={styles.lineIcon}>
                      <Icon name={iconFor(l.label)} size={18} />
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
          )}
        </Reveal>
      </div>
    </section>
  );
}
