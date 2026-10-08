// /scooters/[slug]: one page per scooter, each in its own art style (scene) from @/data/scooters.
import { notFound } from "next/navigation";
import ScooterHero from "@/components/scooters/ScooterHero";
import ModelDetails from "@/components/scooters/ModelDetails";
import RangeSection from "@/components/scooters/RangeSection";
import TestRideCTA from "@/components/scooters/TestRideCTA";
import { scooters } from "@/data/scooters";
import { seo } from "@/data/site";

export function generateStaticParams() {
  return scooters.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = scooters.find((s) => s.slug === slug);
  if (!m) return {};
  const title = `Voltava ${m.name} Electric Scooter | ${m.tagline}`;
  const description = `${m.blurb} Voltava ${m.name}, ${m.colour.toLowerCase()}. Book a test ride in Delhi NCR.`;
  const url = `/scooters/${slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: seo.siteName, locale: seo.locale, type: "website", images: [{ url: m.image, width: m.w, height: m.h, alt: `Voltava ${m.name}` }] },
    twitter: { card: "summary_large_image", title, description, images: [m.image] },
  };
}

export default async function ScooterPage({ params }) {
  const { slug } = await params;
  const m = scooters.find((s) => s.slug === slug);
  if (!m) notFound();
  return (
    <>
      <ScooterHero models={[m]} product />
      <ModelDetails m={m} />
      <RangeSection exclude={m.slug} />
      <TestRideCTA />
    </>
  );
}
