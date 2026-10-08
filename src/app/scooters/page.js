import Image from "next/image";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import ModelBlock from "@/components/scooters/ModelBlock";
import TestRideCTA from "@/components/scooters/TestRideCTA";
import { scooters } from "@/data/scooters";
import { pageSeo, seo } from "@/data/site";
import s from "./scooters.module.css";

const { title, description } = pageSeo.scooters;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/scooters" },
  openGraph: { title, description, url: "/scooters", siteName: seo.siteName, locale: seo.locale, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function ScootersPage() {
  return (
    <>
      <PageHero
        eyebrow="Voltava electric scooters"
        title={{ before: "One brand,", accent: "four scooters" }}
        text="CITY for the commute, LITE for easy riding, CARGO for deliveries and MAX for comfort."
        actions={
          <>
            <Button href="/contact?interest=test-ride">Book a test ride</Button>
            <Button href="#city" variant="ghost">
              Meet the range
            </Button>
          </>
        }
        visual={
          <div className={s.lineup}>
            {scooters.map((m) => (
              <Image key={m.slug} src={m.image} alt="" width={m.w} height={m.h} priority sizes="(min-width: 1000px) 24vw, 44vw" />
            ))}
          </div>
        }
      />

      <section className={s.models} aria-label="All Voltava scooters">
        <div className="container">
          {scooters.map((m, i) => (
            <ModelBlock key={m.slug} s={m} flip={i % 2 === 1} />
          ))}
          <p className={s.note}>Concept renders. Final colours, specs and pricing will be shared at launch.</p>
        </div>
      </section>

      <TestRideCTA />
    </>
  );
}
