import ScooterHero from "@/components/scooters/ScooterHero";
import RangeSection from "@/components/scooters/RangeSection";
import RideYourDay from "@/components/scooters/RideYourDay";
import PickYourRide from "@/components/scooters/PickYourRide";
import BatteryPeople from "@/components/scooters/BatteryPeople";
import Faq from "@/components/scooters/Faq";
import TestRideCTA from "@/components/scooters/TestRideCTA";
import JsonLd from "@/components/seo/JsonLd";
import { homeFaq } from "@/data/faq";
import { scooters } from "@/data/scooters";
import { pageSeo, seo } from "@/data/site";
import { scooterList, website } from "@/lib/seo";

const { title, description } = pageSeo.home;

export const metadata = {
  title: { absolute: title },
  description,
  keywords: [...seo.keywords, "Voltava electric scooter", "electric scooter Delhi NCR", "electric scooty"],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: seo.siteName,
    locale: seo.locale,
    type: "website",
    images: [{ url: "/media/og/og-home.jpg", width: 1200, height: 630, alt: "Voltava electric scooters CITY, LITE, CARGO and MAX" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/media/og/og-home.jpg"] },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[website, scooterList(scooters)]} />
      <ScooterHero />
      <RangeSection />
      <RideYourDay />
      <PickYourRide />
      <BatteryPeople />
      <Faq items={homeFaq} index="05" label="Good to know" title={<>Questions, <span className="hl">answered</span>.</>} />
      <TestRideCTA />
    </>
  );
}
