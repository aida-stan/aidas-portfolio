import type { Metadata } from "next";
import { CopyThatCover } from "@/components/sections/copy-that/Cover";
import { CopyThatHero } from "@/components/sections/copy-that/Hero";
import { CopyThatIntroduction } from "@/components/sections/copy-that/Introduction";
import { CopyThatGoals } from "@/components/sections/copy-that/Goals";
import { CopyThatDesignProcess } from "@/components/sections/copy-that/DesignProcess";
import { CopyThatWhatIPrioritized } from "@/components/sections/copy-that/WhatIPrioritized";
import { CopyThatDesignDirection } from "@/components/sections/copy-that/DesignDirection";
import { CopyThatDesignPrinciples } from "@/components/sections/copy-that/DesignPrinciples";
import { CopyThatFinalDesigns } from "@/components/sections/copy-that/FinalDesigns";
import { CopyThatNextSteps } from "@/components/sections/copy-that/NextSteps";
import { CopyThatLearningsChallenges } from "@/components/sections/copy-that/LearningsChallenges";
import { CopyThatClientExperience } from "@/components/sections/copy-that/ClientExperience";
import { CopyThatOtherCaseStudies } from "@/components/sections/copy-that/OtherCaseStudies";
import { CopyThatProblem } from "@/components/sections/copy-that/Problem";
import { CopyThatProjectEntranceAnimation } from "@/components/sections/copy-that/ProjectEntranceAnimation";
import { SectionSeparator } from "@/components/ui/SectionSeparator";

export const metadata: Metadata = {
  title: "Copy That! Checkout Redesign — Case Study | Aida Stan",
  description:
    "Redesign checkout pages for visual quality and cohesion, improve clarity, hierarchy, overall flow & conversion",
};

export default function CopyThatCaseStudyPage() {
  return (
    <main>
      <CopyThatCover />
      <CopyThatHero />
      <CopyThatIntroduction />
      <CopyThatProjectEntranceAnimation />
      <SectionSeparator />
      <CopyThatProblem />
      <CopyThatGoals />
      <CopyThatDesignProcess />
      <CopyThatWhatIPrioritized />
      <CopyThatDesignDirection />
      <CopyThatDesignPrinciples />
      <CopyThatFinalDesigns />
      <SectionSeparator />
      <CopyThatNextSteps />
      <CopyThatLearningsChallenges />
      <CopyThatClientExperience />
      <CopyThatOtherCaseStudies />
    </main>
  );
}
