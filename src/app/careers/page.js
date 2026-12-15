import Button from "@/components/ui/Button";
import CtaBand from "@/components/ui/CtaBand";
import DeviceScreen from "@/components/ui/DeviceScreen";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { careersPage as c } from "@/data/pages";
import { contact, pageSeo, ogDefault } from "@/data/site";
import Openings from "./Openings";
import styles from "./careers.module.css";

const { title, description } = pageSeo.careers;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/careers" },
  openGraph: { title, description, url: "/careers", siteName: "Voltava Energy", locale: "en_IN", type: "website", images: ogDefault },
};

const noteHref = `${contact.email.href}?subject=Speculative%20application`;

// Splits "Why Join Voltava" into ["Why Join ", "Voltava"] so the last word takes the lime highlight
const splitLast = (text) => {
  const at = text.lastIndexOf(" ");
  return at < 0 ? ["", text] : [text.slice(0, at + 1), text.slice(at + 1)];
};

export default function CareersPage() {
  const [perksLead, perksAccent] = splitLast(c.perksTitle);
  const [openLead, openAccent] = splitLast(c.openingsTitle);

  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Button href="#openings">Explore future roles</Button>
            <Button href={noteHref} variant="ghost">
              {c.speculative.cta.label}
            </Button>
          </>
        }
        visual={
          // quick index of the potential roles; each row jumps to (and opens) its card below
          <DeviceScreen title="Future opportunities" label={null}>
            <ol className={styles.index}>
              {c.openings.map((o, i) => (
                <li key={o.id}>
                  <a href={`#${o.id}`}>
                    <span className={styles.indexNo}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.indexText}>
                      <strong>{o.title}</strong>
                      <span>
                        {o.team} · {o.location}
                      </span>
                    </span>
                    <Icon name="ArrowUpRight" size={18} className={styles.indexArrow} />
                  </a>
                </li>
              ))}
            </ol>
          </DeviceScreen>
        }
      />

      {/* 01 / perks */}
      <section className="section section--white" aria-labelledby="perks-title">
        <div className="container">
          <Reveal>
            <SectionHead
              index="01"
              label="Perks"
              title={
                <span id="perks-title">
                  {perksLead}
                  <span className="hl">{perksAccent}</span>
                </span>
              }
            />
          </Reveal>
          <ul className={styles.perks}>
            {c.perks.map((p, i) => (
              <Reveal as="li" key={p.title} i={i % 3} className={styles.perk}>
                <span className={styles.perkIcon}>
                  <Icon name={p.iconName} size={22} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 / openings */}
      <section id="openings" className={`section section--mint ${styles.openings}`} aria-labelledby="openings-title">
        <div className="container">
          <Reveal>
            <SectionHead
              index="02"
              label="Openings"
              title={
                <span id="openings-title">
                  {openLead}
                  <span className="hl">{openAccent}</span>
                </span>
              }
            />
          </Reveal>
          <Openings openings={c.openings} email={contact.email.display} applyLabel={c.applyCta.label} />
        </div>
      </section>

      <CtaBand
        eyebrow="03 / Open application"
        title={c.speculative.title}
        text={c.speculative.text}
        primary={{ label: c.speculative.cta.label, href: noteHref }}
        secondary={{ label: "Use the Contact Form", href: "/contact?interest=careers" }}
        lines={[
          { label: "Email", value: contact.email.display, href: contact.email.href },
          { label: "WhatsApp", value: contact.whatsapp.display, href: contact.whatsapp.href },
        ]}
      />
    </>
  );
}
