import Image from "next/image";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const designProcessImage = {
  src: "/images/copy-that/design-process/design-process.png",
  alt: "Five-step design process from rapid audit through competitive research, content restructuring, visual system, and responsive design",
  width: 1680,
  height: 692,
} as const;

const processSteps = [
  {
    number: "1.",
    title: "Rapid Audit",
    icon: "/images/copy-that/design-process/icon-search.svg",
    iconWidth: 24,
    iconHeight: 43,
    description: "To write",
  },
  {
    number: "2.",
    title: "Competitive Research",
    icon: "/images/copy-that/design-process/icon-lightbulb.svg",
    iconWidth: 18,
    iconHeight: 45,
    description: "To write",
  },
  {
    number: "3.",
    title: "Content Restructuring",
    icon: "/images/copy-that/design-process/icon-puzzle.svg",
    iconWidth: 26,
    iconHeight: 46,
    description: "To write",
  },
  {
    number: "4.",
    title: "Visual System & Assets",
    icon: "/images/copy-that/design-process/icon-test-tube.svg",
    iconWidth: 26,
    iconHeight: 43,
    description: "To write",
  },
  {
    number: "5.",
    title: "Responsive Design",
    icon: "/images/copy-that/design-process/icon-sparkles.svg",
    iconWidth: 26,
    iconHeight: 43,
    description: "To write",
  },
] as const;

function MobileDesignProcessTimeline() {
  return (
    <div className="relative -mx-5 pl-20 pr-5 lg:hidden">
      <div
        aria-hidden
        className="absolute top-2.75 bottom-7 left-11 border-l-2 border-dashed border-accent-700"
      />

      <ol className="flex list-none flex-col gap-12">
        {processSteps.map((step) => (
          <li key={step.title} className="relative">
            <span
              aria-hidden
              className="absolute top-2 -left-11.25 size-4.75 rounded-full bg-accent-700"
            />
            <div className="flex items-start gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={step.icon}
                alt=""
                width={step.iconWidth}
                height={step.iconHeight}
                aria-hidden
                className="h-11 w-auto shrink-0"
              />
              <h3 className="font-cursive text-4xl text-gray-800">{step.title}</h3>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProcessStepDetail({
  number,
  title,
  icon,
  iconWidth,
  iconHeight,
  description,
}: (typeof processSteps)[number]) {
  return (
    <li className="relative flex min-h-28 list-none items-start gap-6 lg:min-h-0">
      <p
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 text-8xl leading-none font-bold text-gray-200 lg:static lg:text-5xl"
      >
        {number}
      </p>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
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
        <p className="text-lg text-gray-700 lg:text-xl">{description}</p>
      </div>
    </li>
  );
}

export function CopyThatDesignProcess() {
  return (
    <section className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="overflow-visible bg-accent-50 py-6 lg:py-10">
        <div className={containerClassName}>
          <div className="flex flex-col gap-2">
            <p className="text-xl font-medium text-accent-900">
              A lean process built for speed
            </p>
            <div className="relative flex flex-col overflow-visible lg:flex-row lg:items-center lg:gap-2">
              <h2 className="text-5xl font-bold text-gray-1000">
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

      <div className={`flex flex-col gap-14 pt-8 lg:gap-16 lg:pt-12 ${containerClassName}`}>
        <MobileDesignProcessTimeline />

        <Image
          src={designProcessImage.src}
          alt={designProcessImage.alt}
          width={designProcessImage.width}
          height={designProcessImage.height}
          sizes="(max-width: 1023px) 100vw, 1120px"
          className="hidden h-auto w-full rounded-2xl lg:block"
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
