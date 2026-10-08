/**
 * Footer: light mint site footer. Brand + tagline + socials, link columns, contact strip, legal bar and a giant faint VOLTAVA wordmark
 * bleeding off the bottom. No props; server component.
 */
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ArrowUp } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { WORD } from "@/components/ui/logoShapes";
import { brand, taglines, footer as footerData, liveSocials } from "@/data/site";
import { CONTACT } from "./nav";
import styles from "./Footer.module.css";

// Link columns, blurb, socials and legal links come from @/data/site (single source; real anchors, no dead "#" links).
const socialIcons = {
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
    </svg>
  ),
  youtube: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 9.71a8.5 8.5 0 00-.91-4.13 2.92 2.92 0 00-1.72-1A78.36 78.36 0 0012 4.27a78.45 78.45 0 00-8.34.3 2.87 2.87 0 00-1.46.74c-.9.83-1 2.25-1.1 3.45a48.29 48.29 0 000 6.48 9.55 9.55 0 00.3 2 3.14 3.14 0 00.71 1.36 2.86 2.86 0 001.49.78 45.18 45.18 0 006.5.33c3.5.05 6.57 0 10.2-.46a2.86 2.86 0 001.49-.78 2.93 2.93 0 00.7-1.33 8.38 8.38 0 00.56-3.88 8 8 0 000-.67zM9.74 14.85V8.66l5.92 3.11c-1.66.92-3.85 1.96-5.92 3.08z" />
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
};

const contactItems = [
  { Icon: Phone, label: "Call", value: CONTACT.phone, href: CONTACT.tel },
  { Icon: Mail, label: "Email", value: CONTACT.email, href: CONTACT.mailto },
  { Icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: CONTACT.whatsapp, external: true },
  { Icon: MapPin, label: "Visit", value: CONTACT.address },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" aria-label={`${brand.name}, home`} className={styles.logoLink}>
              <Logo variant="lockup" className={styles.logo} />
            </Link>
            <p className={styles.tagline}>{taglines.primary}</p>
            <p className={styles.desc}>{footerData.blurb}</p>
            {liveSocials.length > 0 && (
              <ul className={styles.socials}>
                {liveSocials.map((s) => (
                  <li key={s.id}>
                    <a href={s.href} className={styles.social} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                      {socialIcons[s.id]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {footerData.groups.map(({ title, links }) => (
            <nav key={title} className={styles.col} aria-label={title}>
              <h2 className={styles.colTitle}>{title}</h2>
              <ul>
                {links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className={styles.link} prefetch={link.href.includes("?") ? false : undefined}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <ul className={styles.contact}>
          {contactItems.map(({ Icon, label, value, href, external }) => {
            const body = (
              <>
                <span className={styles.icon}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className={styles.contactLabel}>{label}</span>
                  <span className={styles.contactValue}>{value}</span>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a href={href} className={styles.contactItem} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {body}
                  </a>
                ) : (
                  <div className={styles.contactItem}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} {brand.legalName} All rights reserved.</p>
          <div className={styles.legal}>
            {footerData.legal.filter((l) => l.href).map((l) => (
              <Link key={l.label} href={l.href}>
                {l.label}
              </Link>
            ))}
            <a href="#" className={styles.topLink}>
              Back to top <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Oversized outlined wordmark, cropped by the footer's bottom edge */}
      <svg className={styles.giant} viewBox={`0 -2 ${WORD.w} 104`} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="footer-word" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7ce82f" stopOpacity=".34" />
            <stop offset=".85" stopColor="#7ce82f" stopOpacity="0" />
          </linearGradient>
        </defs>
      <path d={WORD.ink} fill="url(#footer-word)" fillRule="evenodd" stroke="#2f7d14" strokeOpacity=".3" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
    </footer>
  );
}
