"use client";

/**
 * Header: floating white pill nav (fixed, top 16px). Shrinks on scroll; below 900px it becomes a hamburger + full-screen sheet.
 * No props. Pages need ~var(--nav-space) top padding so their first section clears it.
 * Sheet: body scroll lock, Escape closes, focus moves in and is trapped, aria-expanded on the toggle.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { NAV_LINKS, CONTACT } from "./nav";
import styles from "./Header.module.css";

const isActive = (pathname, href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Remember which page the menu was opened on: navigating elsewhere closes it without an effect
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const rootRef = useRef(null);
  const toggleRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    sheetRef.current?.querySelector("a")?.focus({ preventScroll: true });

    const close = () => setOpenOn(null);
    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
        toggleRef.current?.focus();
      } else if (e.key === "Tab") {
        // Trap focus between the visible header controls and the sheet links
        const items = [...rootRef.current.querySelectorAll("a[href], button")].filter((el) => el.offsetParent !== null);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = (e) => e.matches && close();

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header ref={rootRef} className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${open ? styles.open : ""}`}>
        <div className={styles.bar}>
          <Link href="/" className={styles.brand} aria-label="Voltava Energy Systems, home">
            <Logo variant="lockup" className={styles.logo} />
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link key={link.href} href={link.href} className={`${styles.link} ${active ? styles.active : ""}`} aria-current={active ? "page" : undefined}>
                  {active && <motion.span layoutId="nav-active" className={styles.indicator} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className={styles.label}>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <Button href="/contact" size="sm" className={styles.cta}>
            Get in Touch
          </Button>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span className={styles.bars} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>

        <div id="mobile-menu" ref={sheetRef} className={styles.sheet} inert={!open}>
          <nav className={styles.sheetNav} aria-label="Mobile">
            <ol>
              {NAV_LINKS.map((link, i) => (
                <li key={link.href} style={{ "--i": i }}>
                  <Link href={link.href} className={styles.sheetLink} aria-current={isActive(pathname, link.href) ? "page" : undefined}>
                    <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <div className={styles.sheetFoot} style={{ "--i": NAV_LINKS.length }}>
            <Button href="/contact">Get in Touch</Button>
            <a href={CONTACT.tel}>{CONTACT.phone}</a>
            <a href={CONTACT.mailto}>{CONTACT.email}</a>
          </div>
        </div>
      </header>
    </MotionConfig>
  );
}
