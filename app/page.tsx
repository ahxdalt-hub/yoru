import { ClosingSection } from "@/components/home/ClosingSection";
import { HeroSection } from "@/components/home/HeroSection";
import { InterestsSection } from "@/components/home/InterestsSection";
import { IntroSection } from "@/components/home/IntroSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { WorkShowcase } from "@/components/home/WorkShowcase";
import { Marquee } from "@/components/layout/Marquee";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <WorkShowcase />
      <Marquee />
      <PhilosophySection />
      <InterestsSection />
      <ClosingSection />
    </>
  );
}
