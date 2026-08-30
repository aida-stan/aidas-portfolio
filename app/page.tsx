import { About } from "@/components/sections/About";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { DailyTools } from "@/components/sections/DailyTools";
import { DesignPhilosophy } from "@/components/sections/DesignPhilosophy";
import { ExperiencedIn } from "@/components/sections/ExperiencedIn";
import { HomeHero } from "@/components/sections/HomeHero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Contact } from "@/components/sections/Contact";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <DailyTools />
      <CaseStudies />
      <SelectedWork />
      <ExperiencedIn />
      <About />
      <DesignPhilosophy />
      <Testimonials />
      <Contact />
    </main>
  );
}
