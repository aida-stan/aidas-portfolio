import type { Metadata } from "next";
import { CatalinaGeruCover } from "@/components/sections/catalina-geru/Cover";
import { CatalinaGeruHero } from "@/components/sections/catalina-geru/Hero";
import { CatalinaGeruHeroShowcase } from "@/components/sections/catalina-geru/HeroShowcase";
import { CatalinaGeruIntroduction } from "@/components/sections/catalina-geru/Introduction";
import { CatalinaGeruDesignProcess } from "@/components/sections/catalina-geru/DesignProcess";
import { CatalinaGeruGoals } from "@/components/sections/catalina-geru/Goals";
import { CatalinaGeruProblem } from "@/components/sections/catalina-geru/Problem";
import { CatalinaGeruQuickJump } from "@/components/sections/catalina-geru/QuickJump";
import { CatalinaGeruResearchProcess } from "@/components/sections/catalina-geru/ResearchProcess";
import { CatalinaGeruStrategy } from "@/components/sections/catalina-geru/Strategy";
import { CatalinaGeruImplementation } from "@/components/sections/catalina-geru/Implementation";
import { CatalinaGeruRefinement } from "@/components/sections/catalina-geru/Refinement";
import { CatalinaGeruSuccessMetricsResults } from "@/components/sections/catalina-geru/SuccessMetricsResults";
import { CatalinaGeruClientExperience } from "@/components/sections/catalina-geru/ClientExperience";
import { CatalinaGeruLearningsChallenges } from "@/components/sections/catalina-geru/LearningsChallenges";
import { CatalinaGeruNextSteps } from "@/components/sections/catalina-geru/NextSteps";
import { CatalinaGeruOtherCaseStudies } from "@/components/sections/catalina-geru/OtherCaseStudies";
import { CatalinaGeruUsabilityTesting } from "@/components/sections/catalina-geru/UsabilityTesting";
import { CatalinaGeruWireframing } from "@/components/sections/catalina-geru/Wireframing";
import { SectionSeparator } from "@/components/ui/SectionSeparator";

export const metadata: Metadata = {
  title: "Catalina Geru Jewelry — Case Study | Aida Stan",
  description:
    "End-to-end redesign and brand refresh of an accessible e-commerce website for an emerging jewelry brand.",
};

export default function CatalinaGeruCaseStudyPage() {
  return (
    <main>
      <CatalinaGeruCover />
      <CatalinaGeruHero />
      <CatalinaGeruQuickJump liveSiteHref="https://catalinageru.ro" />
      <SectionSeparator
        hideOnDesktop
        className="py-0 px-0 lg:py-0 lg:px-0"
      />
      <CatalinaGeruIntroduction />
      <CatalinaGeruHeroShowcase />
      <SectionSeparator />
      <CatalinaGeruProblem />
      <CatalinaGeruGoals />
      <CatalinaGeruDesignProcess />
      <CatalinaGeruResearchProcess />
      <CatalinaGeruStrategy />
      <CatalinaGeruWireframing />
      <CatalinaGeruUsabilityTesting />
      <CatalinaGeruRefinement />
      <CatalinaGeruImplementation />
      <CatalinaGeruSuccessMetricsResults />
      <CatalinaGeruNextSteps />
      <CatalinaGeruLearningsChallenges />
      <CatalinaGeruClientExperience />
      <CatalinaGeruOtherCaseStudies />
    </main>
  );
}
