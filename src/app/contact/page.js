import Image from "next/image";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { contactPage as c } from "@/data/pages";
import { contact, pageSeo, ogDefault } from "@/data/site";
import ContactForm from "./ContactForm";
import styles from "./contact.module.css";

const { title, description } = pageSeo.contact;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", siteName: "Voltava Energy Systems", locale: "en_IN", type: "website", images: ogDefault },
};

// Direct lines. The address is plain text: no map, no office hours (neither exists in the data).
const lines = [
  { icon: "Phone", label: "Call", value: contact.phone.display, href: contact.phone.href },
  { icon: "Mail", label: "Email", value: contact.email.display, href: contact.email.href },
  { icon: "MapPin", label: "Address", value: contact.address.display },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Button href={contact.whatsapp.href}>{contact.whatsapp.display}</Button>
            <Button href={contact.phone.href} variant="ghost">
              Call {contact.phone.display}
            </Button>
          </>
        }
      />

      <section className={`section ${styles.main}`}>
        <div className="container">
          <div className={styles.layout}>
            <Reveal className={styles.formCard}>
              <ContactForm />
            </Reveal>

            <aside className={styles.side} aria-label="Other ways to reach us">
              <Reveal i={1} className={styles.wa}>
                <span className={styles.waIcon}>
                  <Icon name="MessageCircle" size={26} />
                </span>
                <h2 className={styles.waTitle}>{contact.whatsapp.display}</h2>
                <p className={styles.waText}>
                  Message us directly on {contact.phone.display}. Share your pack, vehicle or site details and we will pick it up from there.
                </p>
                <Button href={contact.whatsapp.href} variant="dark">
                  Open WhatsApp
                </Button>
              </Reveal>

              <Reveal i={2} as="ul" className={styles.lines}>
                {lines.map((l) => {
                  const inner = (
                    <>
                      <span className={styles.lineIcon}>
                        <Icon name={l.icon} size={20} />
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
              </Reveal>

              <Reveal i={3} className={styles.person}>
                <Image src={contact.person.photo} alt="" width={96} height={96} sizes="48px" className={styles.avatar} />
                <p>
                  <strong>{contact.person.name}</strong>
                  <span>{contact.person.role}</span>
                </p>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
