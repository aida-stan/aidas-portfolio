import type { Metadata } from "next";
import { HorisonMarketingCover } from "@/components/sections/horison-marketing/Cover";
import { HorisonMarketingHero } from "@/components/sections/horison-marketing/Hero";
import { HorisonMarketingIntroduction } from "@/components/sections/horison-marketing/Introduction";
import { HorisonMarketingProblem } from "@/components/sections/horison-marketing/Problem";
import { HorisonMarketingGoals } from "@/components/sections/horison-marketing/Goals";
import { HorisonMarketingDesignProcess } from "@/components/sections/horison-marketing/DesignProcess";
import { HorisonMarketingUiLibrariesAndFrameworks } from "@/components/sections/horison-marketing/UiLibrariesAndFrameworks";
import { HorisonMarketingFinalDesigns } from "@/components/sections/horison-marketing/FinalDesigns";
import { HorisonMarketingDesignDecisionsUpClose } from "@/components/sections/horison-marketing/DesignDecisionsUpClose";
import { HorisonMarketingNextSteps } from "@/components/sections/horison-marketing/NextSteps";
import { HorisonMarketingLearningsChallenges } from "@/components/sections/horison-marketing/LearningsChallenges";
import { HorisonMarketingClientExperience } from "@/components/sections/horison-marketing/ClientExperience";
import { HorisonMarketingOtherCaseStudies } from "@/components/sections/horison-marketing/OtherCaseStudies";
import { SectionSeparator } from "@/components/ui/SectionSeparator";
import {
  CaseStudyStickyNav,
  type CaseStudyStickyNavItem,
} from "@/components/ui/CaseStudyStickyNav";

const stickyNavItems: CaseStudyStickyNavItem[] = [
  { label: "Introduction", href: "#introduction" },
  { label: "Problem", href: "#problem" },
  { label: "Goals", href: "#goals" },
  { label: "Process", href: "#process" },
  { label: "Final designs", href: "#final-designs" },
  { label: "Next steps", href: "#next-steps" },
  { label: "Learnings", href: "#learnings" },
  { label: "Testimonial", href: "#client-experience" },
];

export const metadata: Metadata = {
  title: "Horison Marketing — Case Study",
  description:
    "Replacing fragmented Google Sheets with a scalable platform for AI-assisted fulfillment, QA, and client collaboration",
};

export default function HorisonMarketingCaseStudyPage() {
  return (
    <main>
      <CaseStudyStickyNav items={stickyNavItems} />
      <HorisonMarketingCover />
      <HorisonMarketingHero />
      <HorisonMarketingIntroduction />
      <HorisonMarketingProblem />
      <HorisonMarketingGoals />
      <HorisonMarketingDesignProcess />
      <HorisonMarketingUiLibrariesAndFrameworks />
      <HorisonMarketingFinalDesigns />
      <HorisonMarketingDesignDecisionsUpClose />
      <SectionSeparator />
      <HorisonMarketingNextSteps />
      <HorisonMarketingLearningsChallenges />
      <HorisonMarketingClientExperience />
      <HorisonMarketingOtherCaseStudies />
    </main>
  );
}
