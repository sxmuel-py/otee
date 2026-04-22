import { FeaturedCars } from "@/components/cars/featured-cars";
import { FinancingSection } from "@/components/home/financing-section";
import { HeroSection } from "@/components/home/hero-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TrustStrip } from "@/components/home/trust-strip";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { FinalCta } from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <FeaturedCars />
      <WhyChooseSection />
      <FinancingSection />
      <TestimonialsSection />
      <FinalCta />
    </>
  );
}
