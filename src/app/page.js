import ScooterHero from "@/components/scooters/ScooterHero";
import RangeSection from "@/components/scooters/RangeSection";
import RideYourDay from "@/components/scooters/RideYourDay";
import PickYourRide from "@/components/scooters/PickYourRide";
import BatteryPeople from "@/components/scooters/BatteryPeople";
import TestRideCTA from "@/components/scooters/TestRideCTA";
import { pageSeo, seo } from "@/data/site";

export const metadata = {
  title: { absolute: pageSeo.home.title },
  description: pageSeo.home.description,
  keywords: [...seo.keywords, "Voltava electric scooter", "electric scooter Delhi NCR"],
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <ScooterHero />
      <RangeSection />
      <RideYourDay />
      <PickYourRide />
      <BatteryPeople />
      <TestRideCTA />
    </>
  );
}
