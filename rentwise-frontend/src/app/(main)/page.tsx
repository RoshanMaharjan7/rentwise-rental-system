import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { AboutUsSection } from "@/components/home/AboutUsSection";
import { ContactUsSection } from "@/components/home/ContactUsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <AboutUsSection />
      <ContactUsSection />
    </main>
  );
}
