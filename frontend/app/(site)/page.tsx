import { Hero } from "@/components/home/Hero";
import { FeatureCards } from "@/components/home/FeatureCards";
import { AboutSection } from "@/components/home/AboutSection";
import { OffersSection } from "@/components/home/OffersSection";
import { StepsSection } from "@/components/home/StepsSection";
import { BlogSection } from "@/components/home/BlogSection";
import { InterfacesSection } from "@/components/home/InterfacesSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="mt-[3.125rem]">
        <FeatureCards />
      </div>
      <div className="mt-[3.125rem]">
        <AboutSection />
      </div>
      <OffersSection />
      <div className="mt-0">
        <StepsSection />
      </div>
      <BlogSection />
      <InterfacesSection />
    </>
  );
}
