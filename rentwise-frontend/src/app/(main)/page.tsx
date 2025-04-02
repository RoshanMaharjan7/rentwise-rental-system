import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { AboutUsSection } from "@/components/home/AboutUsSection";
export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <AboutUsSection />
    </main>
  );
}
