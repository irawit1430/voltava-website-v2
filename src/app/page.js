import HeroSection from "@/components/sections/HeroSection";
import BrandIntroSection from "@/components/sections/BrandIntroSection";
import ProductEcosystemSection from "@/components/sections/ProductEcosystemSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import TechStackSection from "@/components/sections/TechStackSection";
import WhyVoltavaSection from "@/components/sections/WhyVoltavaSection";
import EngineeringSection from "@/components/sections/EngineeringSection";
import FleetIntelligenceSection from "@/components/sections/FleetIntelligenceSection";
import RoadmapSection from "@/components/sections/RoadmapSection";
import InsightsSection from "@/components/sections/InsightsSection";
import CTASection from "@/components/sections/CTASection";
import { pageSeo, seo } from "@/data/site";

export const metadata = {
  title: { absolute: pageSeo.home.title },
  description: pageSeo.home.description,
  keywords: seo.keywords,
  alternates: { canonical: "/" },
};

// Section order follows the client brief (section 4 "Homepage Structure").
export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <ProductEcosystemSection />
      <IndustriesSection />
      <TechStackSection />
      <WhyVoltavaSection />
      <EngineeringSection />
      <FleetIntelligenceSection />
      <RoadmapSection />
      <InsightsSection />
      <CTASection />
    </>
  );
}
