import type { ReactNode } from "react";

import {
  DesignProcessImage,
  designProcessStepLinkClassName,
  type DesignProcessHotspot,
} from "@/components/ui/DesignProcessImage";
import { cn } from "@/lib/utils";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const designProcessImage = {
  src: "/images/copy-that/design-process/design-process.png",
  alt: "Five-step design process from rapid audit through competitive research, content restructuring, visual system, and responsive design",
  width: 2240,
  height: 922,
} as const;

function Highlight({ children }: { children: ReactNode }) {
  return <span className="font-bold">{children}</span>;
}

const processSteps = [
  {
    id: "rapid-audit",
    number: "1.",
    shortTitle: "Rapid Audit",
    title: "Rapid Audit & Funnel Context",
    icon: "/images/copy-that/design-process/icon-search.svg",
    iconWidth: 24,
    iconHeight: 43,
    description: (
      <>
        <p>
          I reviewed the existing pages and the wider funnel to understand{" "}
          <Highlight>what users had seen before arriving here</Highlight> and
          what they needed at this stage.
        </p>
        <p>
          Because I already knew the audience and the brand well, I could skip
          basic discovery and focus on the biggest gaps. One key insight: users
          reached the higher-ticket page days after applying, so the page had to{" "}
          <Highlight>reconfirm the offer and rebuild excitement</Highlight>{" "}
          before purchase.
        </p>
      </>
    ),
  },
  {
    id: "competitive-research",
    number: "2.",
    shortTitle: "Competitive Research",
    title: "Focused Competitive Research",
    icon: "/images/copy-that/design-process/icon-lightbulb.svg",
    iconWidth: 18,
    iconHeight: 45,
    description: (
      <>
        <p>
          I spent around three hours reviewing landing pages from both direct
          competitors and other industries, looking at{" "}
          <Highlight>
            structure, social proof, CTA placement, visual storytelling, and
            asset ideas
          </Highlight>
          .
        </p>
        <p>
          The goal was not exhaustive research. I stopped once patterns became
          repetitive and moved into design while the research was still useful.
        </p>
      </>
    ),
  },
  {
    id: "content-restructuring",
    number: "3.",
    shortTitle: "Content Restructuring",
    title: "Content Restructuring",
    icon: "/images/copy-that/design-process/icon-puzzle.svg",
    iconWidth: 26,
    iconHeight: 46,
    description: (
      <>
        <p>
          The brief gave me freedom to{" "}
          <Highlight>restructure, cut, emphasize, and add content</Highlight>,
          so I treated the existing copy as a starting point rather than a fixed
          structure.
        </p>
        <p>
          I introduced a VSL above the fold, moved social proof earlier, added a
          satisfaction guarantee, and broke dense “what’s included” content into{" "}
          <Highlight>
            smaller, more scannable sections supported by visuals
          </Highlight>
          .
        </p>
      </>
    ),
  },
  {
    id: "visual-system",
    number: "4.",
    shortTitle: "Visual System & Assets",
    title: "Visual System & Asset Creation",
    icon: "/images/copy-that/design-process/icon-test-tube.svg",
    iconWidth: 26,
    iconHeight: 43,
    description: (
      <>
        <p>
          With only brand colors provided, I created a lightweight system for{" "}
          <Highlight>
            typography, spacing, buttons, cards, imagery, backgrounds, and
            reusable content patterns
          </Highlight>
          .
        </p>
        <p>
          I also created the visual assets needed to make the offer feel more
          tangible, including product mockups, lesson previews, illustrations,
          device mockups, and thumbnails.
        </p>
      </>
    ),
  },
  {
    id: "responsive-design",
    number: "5.",
    shortTitle: "Responsive Design",
    title: "Responsive Design & Handoff",
    icon: "/images/copy-that/design-process/icon-sparkles.svg",
    iconWidth: 26,
    iconHeight: 43,
    description: (
      <>
        <p>
          I designed desktop first, then adapted for mobile while keeping
          Kajabi’s{" "}
          <Highlight>speed and customization constraints</Highlight> in mind.
          Layouts stayed intentionally simple and image-heavy sections were
          optimized for performance.
        </p>
        <p>
          Given the 16-hour limit, I deliberately skipped separate wireframes,
          extensive documentation, formal testing, and a full design system.
          After one round of feedback and clarification, the designs were ready
          for implementation.
        </p>
      </>
    ),
  },
] as const;

const processHotspots: readonly DesignProcessHotspot[] = [
  { href: "#rapid-audit", label: "Rapid Audit", left: 0, top: 14, width: 22, height: 36 },
  { href: "#competitive-research", label: "Competitive Research", left: 14, top: 52, width: 28, height: 42 },
  { href: "#content-restructuring", label: "Content Restructuring", left: 34, top: 8, width: 30, height: 41 },
  { href: "#visual-system", label: "Visual System & Assets creation", left: 48, top: 51, width: 42, height: 44 },
  { href: "#responsive-design", label: "Responsive Design", left: 72, top: 10, width: 28, height: 38 },
];

function MobileDesignProcessTimeline() {
  return (
    <div className="relative -mx-5 pl-20 pr-5 lg:hidden">
      <div
        aria-hidden
        className="absolute top-2.75 bottom-7 left-11 border-l-2 border-dashed border-accent-700"
      />

      <ol className="flex list-none flex-col gap-12">
        {processSteps.map((step) => (
          <li key={step.shortTitle} className="relative">
            <span
              aria-hidden
              className="absolute top-2 -left-11.25 size-4.75 rounded-full bg-accent-700"
            />
            <a
              href={`#${step.id}`}
              className={cn("flex items-start gap-2", designProcessStepLinkClassName)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={step.icon}
                alt=""
                width={step.iconWidth}
                height={step.iconHeight}
                aria-hidden
                className="h-11 w-auto shrink-0"
              />
              <h3 className="font-cursive text-4xl text-gray-800">
                {step.shortTitle}
              </h3>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProcessStepDetail({
  id,
  number,
  title,
  icon,
  iconWidth,
  iconHeight,
  description,
}: (typeof processSteps)[number]) {
  return (
    <li
      id={id}
      className="relative flex min-h-28 list-none items-start gap-6 lg:min-h-0"
    >
      <p
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 text-[128px] leading-none font-bold text-gray-200 lg:static lg:text-5xl"
      >
        {number}
      </p>
      <div className="relative flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start gap-2 lg:gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={icon}
            alt=""
            width={iconWidth}
            height={iconHeight}
            aria-hidden
            className="h-8 w-auto shrink-0 lg:h-11"
          />
          <h3 className="font-cursive text-[32px] text-gray-900 lg:text-4xl">
            {title}
          </h3>
        </div>
        <div className="flex flex-col gap-4.5 body-copy">
          {description}
        </div>
      </div>
    </li>
  );
}

export function CopyThatDesignProcess() {
  return (
    <section id="process" className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="overflow-visible bg-accent-50 py-6 lg:py-10">
        <div className={containerClassName}>
          <div className="flex flex-col gap-2">
            <p className="text-xl font-medium text-accent-900">
              A lean process built for speed
            </p>
            <div className="relative flex flex-col overflow-visible lg:flex-row lg:items-center lg:gap-2">
              <h2 className="title-band-full">
                <span className="lg:hidden">
                  The design
                  <br />
                  process
                </span>
                <span className="hidden lg:inline">The design process</span>
              </h2>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/copy-that/design-process/process-sparkle.svg"
                alt=""
                width={36}
                height={69}
                aria-hidden
                className="pointer-events-none absolute -top-2.5 left-63.5 h-16 w-9 max-w-none lg:relative lg:top-auto lg:left-auto lg:h-16.25 lg:shrink-0"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`flex flex-col gap-14 pt-8 lg:gap-16 lg:pt-12 ${containerClassName}`}
      >
        <MobileDesignProcessTimeline />

        <DesignProcessImage
          src={designProcessImage.src}
          alt={designProcessImage.alt}
          width={designProcessImage.width}
          height={designProcessImage.height}
          sizes="(max-width: 1023px) 100vw, 1120px"
          hotspots={processHotspots}
        />

        <ol className="mx-auto flex w-full max-w-2xl list-none flex-col gap-8 lg:gap-10">
          {processSteps.map((step) => (
            <ProcessStepDetail key={step.number} {...step} />
          ))}
        </ol>
      </div>
    </section>
  );
}
