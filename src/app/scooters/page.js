import Image from "next/image";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import ModelBlock from "@/components/scooters/ModelBlock";
import TestRideCTA from "@/components/scooters/TestRideCTA";
import { scooters } from "@/data/scooters";
import JsonLd from "@/components/seo/JsonLd";
import { pageSeo, seo } from "@/data/site";
import { breadcrumbs, scooterList } from "@/lib/seo";
import s from "./scooters.module.css";

const { title, description } = pageSeo.scooters;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/scooters" },
  openGraph: { title, description, url: "/scooters", siteName: seo.siteName, locale: seo.locale, type: "website", images: [{ url: "/media/og/og-scooters.jpg", width: 1200, height: 630, alt: "Voltava electric scooters CITY, LITE, CARGO and MAX" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/media/og/og-scooters.jpg"] },
};

export default function ScootersPage() {
  return (
    <>
      <JsonLd data={[scooterList(scooters), breadcrumbs([{ name: "Home", path: "/" }, { name: "Scooters", path: "/scooters" }])]} />
      <PageHero
        eyebrow="Voltava electric scooters"
        title={{ before: "One brand,", accent: "four scooters" }}
        text="Concept models in development. CITY for the commute, LITE for easy riding, CARGO for deliveries and MAX for comfort."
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
