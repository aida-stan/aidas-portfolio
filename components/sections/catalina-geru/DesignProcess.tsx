import {
  DesignProcessImage,
  designProcessStepLinkClassName,
  type DesignProcessHotspot,
} from "@/components/ui/DesignProcessImage";
import { cn } from "@/lib/utils";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const designProcessImage = {
  src: "/images/catalina-geru/design-process/design-process.png",
  alt: "Six-step design process from research through strategy, wireframing, testing, refinement, and implementation",
  width: 1563,
  height: 692,
} as const;

const processSteps = [
  {
    id: "research",
    title: "Research",
    icon: "/images/catalina-geru/design-process/icon-search.svg",
    description: "Understand customers, study competitors & industry",
  },
  {
    id: "strategy",
    title: "Strategy",
    icon: "/images/catalina-geru/design-process/icon-lightbulb.svg",
    description: "Define customer personas, user journeys, decide what to focus on & what not",
  },
  {
    id: "wireframing",
    title: "Wireframing",
    icon: "/images/catalina-geru/design-process/icon-puzzle.svg",
    description: "Ideate, design & prototype",
  },
  {
    id: "usability-testing",
    title: "Testing",
    icon: "/images/catalina-geru/design-process/icon-test-tube.svg",
    description: "User & stakeholder testing, catch any edge cases or blind spots",
  },
  {
    id: "design",
    title: "Refinement",
    icon: "/images/catalina-geru/design-process/icon-sparkles.svg",
    description: "Polish designs, build beautiful UI, write final copy",
  },
  {
    id: "implementation",
    title: "Implementation",
    icon: "/images/catalina-geru/design-process/icon-rocket.svg",
    description: "Handover to development, ensure they have all they need & assist where necessary",
  },
] as const;

const processHotspots: readonly DesignProcessHotspot[] = [
  { href: "#research", label: "Research", left: 0, top: 48, width: 22, height: 48 },
  { href: "#strategy", label: "Strategy", left: 8, top: 2, width: 28, height: 42 },
  { href: "#wireframing", label: "Wireframing", left: 24, top: 56, width: 32, height: 44 },
  { href: "#usability-testing", label: "Testing", left: 38, top: 4, width: 26, height: 46 },
  { href: "#design", label: "Refinement", left: 56, top: 50, width: 42, height: 48 },
  { href: "#implementation", label: "Implementation", left: 66, top: 2, width: 34, height: 44 },
];

function MobileDesignProcessTimeline() {
  return (
    <div className="relative -mx-5 pl-20 pr-5 lg:hidden">
      <div
        aria-hidden
        className="absolute top-[11px] bottom-7 left-11 border-l-2 border-dashed border-accent-700"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/catalina-geru/design-process/timeline-arrow.svg"
        alt=""
        width={20}
        height={18}
        aria-hidden
        className="absolute bottom-[10px] left-[34px] rotate-180"
      />

      <ol className="flex flex-col gap-10">
        {processSteps.map((step) => (
          <li key={step.title} className="relative list-none">
            <span
              aria-hidden
              className="absolute left-[-45px] top-2 size-[19px] rounded-full bg-accent-700"
            />
            <a href={`#${step.id}`} className={cn("block", designProcessStepLinkClassName)}>
              <div className="mb-1 flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.icon}
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden
                  className="size-6 shrink-0"
                />
                <h3 className="font-cursive text-4xl text-gray-800">{step.title}</h3>
              </div>
              <p className="text-base text-gray-500">{step.description}</p>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CatalinaGeruDesignProcess() {
  return (
    <section id="process" className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="overflow-visible bg-accent-50 py-6 lg:py-10">
        <div className={containerClassName}>
          <div className="flex flex-col gap-1 lg:gap-2">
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
                src="/images/catalina-geru/design-process/process-sparkle.svg"
                alt=""
                width={36}
                height={69}
                aria-hidden
                className="pointer-events-none absolute -top-2.5 left-47.5 h-16 w-9 max-w-none lg:relative lg:top-auto lg:left-auto lg:h-[65px] lg:shrink-0"
              />
            </div>
          </div>
        </div>
      </div>

      <div className={`pt-8 lg:pt-12 ${containerClassName}`}>
        <MobileDesignProcessTimeline />

        <DesignProcessImage
          src={designProcessImage.src}
          alt={designProcessImage.alt}
          width={designProcessImage.width}
          height={designProcessImage.height}
          sizes="(max-width: 1023px) 100vw, 1042px"
          hotspots={processHotspots}
        />
      </div>
    </section>
  );
}
