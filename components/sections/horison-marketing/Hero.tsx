import Image from "next/image";
import { Tag } from "@/components/ui/Tag";
import { TiltChip } from "@/components/ui/TiltChip";

const tags = [
  "Product Design",
  "UX/UI Design",
  "Product Thinking",
  "AI Integration",
  "Workflow Design",
];

const overviewParagraphs = [
  "Horison Marketing was scaling quickly, but its core delivery workflows still relied on a complex network of Google Sheets that had to be duplicated and maintained separately for every client. Onboarding was slow, updates were difficult to propagate, and the growing system created friction across fulfillment, QA, and team communication.",
  "I helped shape a centralized platform that brought fulfillment, QA, approvals, and team communication into one scalable workflow. By combining standardized processes with AI-assisted delivery, the product reduced fulfillment time by 83% and supported operations across 140+ employees and 250+ client organizations.",
];

const details = [
  {
    icon: "/images/horison/intro/circle-user-round.svg",
    label: "Role",
    value: "Product Designer",
  },
  {
    icon: "/images/horison/intro/calendar-days.svg",
    label: "Duration",
    value: "2.5 years",
  },
  {
    icon: "/images/horison/intro/rocket.svg",
    label: "Product Type",
    value: "Internal operations platform",
  },
  {
    icon: "/images/horison/intro/globe.svg",
    label: "Platform",
    value: "React, Next.js",
  },
] as const;

function ProjectDetail({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt=""
        width={36}
        height={36}
        className="size-9 shrink-0"
      />
      <div className="flex flex-col gap-2">
        <p className="text-lg text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-700">{value}</p>
      </div>
    </div>
  );
}

export function HorisonMarketingHero() {
  return (
    <section className="bg-white pt-8 pb-5 lg:pt-12 lg:pb-24">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col gap-8 lg:gap-9">
          <Image
            src="/images/horison/hero/horison_logo.svg"
            alt="Horison Marketing"
            width={92}
            height={28}
            className="h-10 w-auto self-start object-contain lg:h-14"
          />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16">
            <div className="flex flex-1 flex-col gap-8 lg:gap-10">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {tags.map((tag) => (
                    <TiltChip key={tag}>
                      <Tag className="inline-flex">{tag}</Tag>
                    </TiltChip>
                  ))}
                </div>

                <h1 className="text-4xl font-bold text-gray-1000 lg:text-5xl">
                  Scaling Amazon Agency Operations with an AI-Powered SaaS
                  Platform
                </h1>

                <p className="text-xl font-medium text-gray-700 lg:text-2xl">
                  Replacing fragmented Google Sheets with a scalable platform
                  for AI-assisted fulfillment, QA, and client collaboration
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-medium text-accent-900">
                  Project overview
                </h2>
                <div className="flex flex-col gap-3 body-copy">
                  {overviewParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            <hr className="w-full border-gray-300 lg:hidden" />

            <div
              className="hidden w-px shrink-0 self-stretch bg-gray-300 lg:block"
              aria-hidden
            />

            <div className="flex flex-col gap-8 lg:max-w-xs lg:gap-10">
              {details.map((detail) => (
                <ProjectDetail key={detail.label} {...detail} />
              ))}
            </div>
          </div>

          <hr className="w-full border-gray-300 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
