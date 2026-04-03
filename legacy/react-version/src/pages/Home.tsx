import HeroSection from "../components/HeroSection";
import TargetAudience from "../components/TargetAudience";
import ServicesSection from "../components/ServicesSection";
import HowItWorks from "../components/HowItWorks";
import TestimonialsSection from "../components/TestimonialsSection";
import FinalCTA from "../components/FinalCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TargetAudience />
      <ServicesSection />
      <HowItWorks />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
