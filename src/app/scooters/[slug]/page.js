// /scooters/[slug]: one page per scooter, each in its own art style (scene) from @/data/scooters.
import { notFound } from "next/navigation";
import ScooterHero from "@/components/scooters/ScooterHero";
import ModelDetails from "@/components/scooters/ModelDetails";
import RangeSection from "@/components/scooters/RangeSection";
import Faq from "@/components/scooters/Faq";
import TestRideCTA from "@/components/scooters/TestRideCTA";
import JsonLd from "@/components/seo/JsonLd";
import { modelFaq } from "@/data/faq";
import { scooters } from "@/data/scooters";
import { seo } from "@/data/site";
import { breadcrumbs, scooterEntity } from "@/lib/seo";

export function generateStaticParams() {
  return scooters.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = scooters.find((s) => s.slug === slug);
  if (!m) return {};
  const { title, description } = m.seo;
  const url = `/scooters/${slug}`;
  const image = { url: `/media/og/og-${slug}.jpg`, width: 1200, height: 630, alt: `Voltava ${m.name} electric scooter (concept render)` };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: seo.siteName, locale: seo.locale, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function ScooterPage({ params }) {
  const { slug } = await params;
  const m = scooters.find((s) => s.slug === slug);
  if (!m) notFound();
  return (
    <>
      <JsonLd
        data={[
          scooterEntity(m),
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Scooters", path: "/scooters" },
            { name: `Voltava ${m.name}`, path: `/scooters/${m.slug}` },
          ]),
        ]}
      />
      <ScooterHero models={[m]} product />
      <ModelDetails m={m} />
      <Faq items={modelFaq(m)} label={`About the ${m.name}`} title={<>Quick answers about the <span className="hl">{m.name}</span>.</>} id="faq" />
      <RangeSection exclude={m.slug} />
      <TestRideCTA />
    </>
  );
}
