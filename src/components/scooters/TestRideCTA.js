/**
 * TestRideCTA (home 05, and the close of /scooters): a sunset-sky panel with the whole line-up standing in a row.
 * Server component. Primary action = test-ride enquiry (contact form preselects "Ask about a test ride"), second = WhatsApp.
 */
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { scooters } from "@/data/scooters";
import { contact } from "@/data/site";
import styles from "./TestRideCTA.module.css";

export default function TestRideCTA() {
  return (
    <section className={styles.section} id="test-ride" aria-label="Ask about a test ride">
      <div className="container">
        <Reveal y={36} duration={1} className={styles.panel}>
          <Image
            src="/media/scooters/sky.webp"
            alt=""
            fill
            sizes="100vw"
            className={styles.sky}
          />
          <div className={styles.copy}>
            <p className={`eyebrow ${styles.eyebrow}`}>Test ride</p>
            <h2 className={`h2 ${styles.title}`}>Interested in a future test ride?</h2>
            <div className={styles.actions}>
              <Button href="/contact?interest=test-ride" variant="dark">
                Ask about a test ride
              </Button>
              <Button href={contact.whatsapp.href} variant="ghost">
                WhatsApp us
              </Button>
            </div>
          </div>
          <ul className={styles.lineup}>
            {scooters.map((s) => (
              <li key={s.slug} style={{ "--w": s.w / s.h }}>
                <Link href={`/scooters/${s.slug}`} aria-label={`Voltava ${s.name}`}>
                  <Image src={s.image} alt="" width={s.w} height={s.h} sizes="(min-width: 1000px) 22vw, 44vw" />
                  <span>{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
