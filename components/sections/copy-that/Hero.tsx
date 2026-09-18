import Image from "next/image";
import { Tag } from "@/components/ui/Tag";
import { TiltChip } from "@/components/ui/TiltChip";

const tags = [
  "UX/UI Design",
  "Conversion Optimisation",
  "Product Thinking",
  "Asset Creation",
];

const overviewParagraphs = [
  "Copy That needed two checkout landing pages redesigned quickly. The existing pages had the essential content, but they were text-heavy, visually basic, and difficult to scan - which made it harder for users to understand the offer and feel confident moving forward.",
  "This was a 16-hour blitz project completed over two days. As my first project with the team, the sprint was intentionally time-constrained: it needed to fit the available budget while also testing how effectively I could prioritize, make decisions, and deliver high-quality UX/UI work under pressure.",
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
    value: "16 hours",
  },
  {
    icon: "/images/horison/intro/rocket.svg",
    label: "Product Type",
    value: "eLearning Landing Pages",
  },
  {
    icon: "/images/horison/intro/globe.svg",
    label: "Platform",
    value: "Kajabi",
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

export function CopyThatHero() {
  return (
    <section className="bg-white pt-8 pb-5 lg:pt-12 lg:pb-24">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col gap-8 lg:gap-9">
          <Image
            src="/images/copy-that/hero/copy-that-horizontal-logo.png"
            alt="Copy That!"
            width={200}
            height={20}
            className="h-5 w-auto self-start object-contain"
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
                  Two Conversion-Focused Landing Pages in a 16-Hour Sprint
                </h1>

                <p className="text-xl font-medium text-gray-700 lg:text-2xl">
                  From text-heavy checkout pages to persuasive, scannable product
                  experiences, complete with assets - in only two days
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
