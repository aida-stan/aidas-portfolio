import {
  DesignProcessImage,
  designProcessStepLinkClassName,
  type DesignProcessHotspot,
} from "@/components/ui/DesignProcessImage";
import { cn } from "@/lib/utils";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const designProcessImage = {
  src: "/images/horison/design-process/design-process.png",
  alt: "Seven-step design process from stakeholder alignment through user research, requirements, information architecture, visual design, validation, and design-system handoff",
  width: 1680,
  height: 692,
} as const;

const processSteps = [
  {
    id: "stakeholder-alignment",
    number: "1.",
    title: "Stakeholder Alignment",
    icon: "/images/horison/design-process/users-round.svg",
    bullets: [
      "Spoke with founders and key stakeholders to understand the business problem, user needs, and what success would look like",
      "Identified gaps between leadership assumptions and the realities of day-to-day workflows",
      "Aligned stakeholders around shared priorities before moving into solution design",
    ],
  },
  {
    id: "user-research",
    number: "2.",
    title: "User Research",
    icon: "/images/horison/design-process/user-search.svg",
    bullets: [
      "Observed how managers, specialists, and clients actually worked across spreadsheets and external tools",
      "Mapped pain points, handoffs, dependencies, and bottlenecks",
      "Documented role-specific needs and operational constraints",
    ],
  },
  {
    id: "requirements-definition",
    number: "3.",
    title: "Requirements Definition",
    icon: "/images/horison/design-process/clipboard-check.svg",
    bullets: [
      "Translated research findings into clear product requirements",
      "Prioritized features for the MVP and separated them from later-stage improvements",
      "Defined scope, deliverables, and success metrics with stakeholders",
    ],
  },
  {
    id: "information-architecture",
    number: "4.",
    timelineTitle: "Information Architecture",
    title: "Information Architecture & Workflow Design",
    icon: "/images/horison/design-process/map.svg",
    bullets: [
      "Mapped the product’s main domains, user roles, and relationships",
      "Designed end-to-end workflows for fulfillment, QA, feedback, approvals, and delivery",
      "Created a structure that could expand as new teams, clients, and processes were added",
    ],
  },
  {
    id: "visual-design",
    number: "5.",
    timelineTitle: "Visual Design",
    title: "Interaction & Visual Design",
    icon: "/images/horison/design-process/mouse-pointer-click.svg",
    bullets: [
      "Established reusable interaction patterns across the platform",
      "Designed key screens and flows across default, empty, loading, error, and edge-case states",
      "Built prototypes to communicate complex workflows and support faster stakeholder decisions",
    ],
  },
  {
    id: "validation",
    number: "6.",
    title: "Validation & Iteration",
    icon: "/images/horison/design-process/refresh-cw.svg",
    bullets: [
      "Tested critical workflows with internal users and willing clients",
      "Identified usability issues and edge cases before implementation",
      "Iterated continuously based on feedback, and changing business needs",
    ],
  },
  {
    id: "design-system-handoff",
    number: "7.",
    title: "Design System & Handoff",
    icon: "/images/horison/design-process/rocket.svg",
    bullets: [
      "Prepared complete, implementation-ready designs and specifications",
      "Turned repeated UI patterns into a consistent, reusable Design System",
      "Worked closely with development throughout implementation to resolve constraints and maintain consistency",
    ],
  },
] as const;

const processHotspots: readonly DesignProcessHotspot[] = [
  { href: "#stakeholder-alignment", label: "Stakeholder Alignment", left: 0, top: 20, width: 22, height: 34 },
  { href: "#user-research", label: "User Research", left: 4, top: 56, width: 26, height: 40 },
  { href: "#requirements-definition", label: "Requirements Definition", left: 22, top: 1, width: 30, height: 30 },
  { href: "#information-architecture", label: "Information Architecture", left: 32, top: 56, width: 30, height: 40 },
  { href: "#visual-design", label: "Visual Design", left: 54, top: 10, width: 22, height: 34 },
  { href: "#validation", label: "Validation & Iteration", left: 62, top: 56, width: 28, height: 40 },
  { href: "#design-system-handoff", label: "DS & Handoff", left: 76, top: 2, width: 24, height: 32 },
];

function MobileDesignProcessTimeline() {
  return (
    <div className="relative -mx-5 pl-20 pr-5 lg:hidden">
      <ol className="flex list-none flex-col gap-12">
        {processSteps.map((step, index) => (
          <li key={step.number} className="relative">
            {index < processSteps.length - 1 ? (
              <svg
                aria-hidden
                className="pointer-events-none absolute top-[17.5px] -left-[36.5px] z-0 h-[calc(100%+3rem)] w-0.5 text-accent-700"
                preserveAspectRatio="none"
              >
                <line
                  x1="1"
                  y1="0"
                  x2="1"
                  y2="100%"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                />
              </svg>
            ) : null}
            <span
              aria-hidden
              className="absolute top-2 -left-11.25 z-10 size-4.75 rounded-full bg-accent-700"
            />
            <a
              href={`#${step.id}`}
              className={cn("flex items-start gap-2", designProcessStepLinkClassName)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={step.icon}
                alt=""
                width={28}
                height={28}
                aria-hidden
                className="mt-1 size-7 shrink-0"
              />
              <h3 className="font-cursive text-4xl text-gray-800">
                {"timelineTitle" in step ? step.timelineTitle : step.title}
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
  bullets,
}: (typeof processSteps)[number]) {
  return (
    <li
      id={id}
      className="relative isolate flex min-h-28 list-none items-start gap-6 lg:min-h-0"
    >
      <p
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 -z-10 text-9xl leading-none font-bold text-gray-200 lg:static lg:z-auto lg:text-5xl"
      >
        {number}
      </p>
      <div className="relative flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start gap-2 lg:gap-3">
          <span
            aria-hidden
            className="flex h-lh shrink-0 items-center font-cursive text-[32px] lg:text-4xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icon}
              alt=""
              width={28}
              height={28}
              className="size-7"
            />
          </span>
          <h3 className="font-cursive text-[32px] text-gray-900 lg:text-4xl">
            {title}
          </h3>
        </div>
        <ul className="list-disc space-y-2 pl-7.5 body-copy">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function HorisonMarketingDesignProcess() {
  return (
    <section id="process" className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="overflow-visible bg-accent-50 py-6 lg:py-10">
        <div className={containerClassName}>
          <div className="flex flex-col gap-2">
            <p className="text-xl font-medium text-accent-900">Overview</p>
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
                src="/images/horison/design-process/process-sparkle.svg"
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
        className={`flex flex-col gap-14 pt-8 lg:gap-12 lg:pt-12 ${containerClassName}`}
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
