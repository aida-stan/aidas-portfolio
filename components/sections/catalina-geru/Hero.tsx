import Image from "next/image";
import { Building2 } from "@/components/ui/icons/Building2";
import { Tag } from "@/components/ui/Tag";
import { TiltChip } from "@/components/ui/TiltChip";

const tags = [
  "UX/UI Design",
  "Conversion Optimisation",
  "User Testing",
  "Stakeholder management",
];

const overviewParagraphs = [
  "Catalina Geru, a handmade jewelry brand positioned in the mid-range market, was struggling with declining trust and low online sales.",
  "The existing e-commerce experience felt outdated and inconsistent with the brand's value, leading users to question whether the business was still active.",
  "Combined with multiple friction points across the buying journey, this resulted in high bounce rates and poor conversion performance.",
];

const details = [
  {
    icon: "/images/horison/intro/circle-user-round.svg",
    label: "Primary Role",
    value: "Sole Product Designer",
  },
  {
    icon: "/images/horison/intro/calendar-days.svg",
    label: "Time frame",
    value: "Nov 2025 - Mar 2026",
  },
  {
    icon: Building2,
    label: "Business model",
    value: "B2C, eCommerce",
  },
  {
    icon: "/images/horison/intro/globe.svg",
    label: "Platform",
    value: "Shopify",
  },
] as const;

function ProjectDetail({
  icon: Icon,
  label,
  value,
}: {
  icon: string | ((props: { className?: string }) => React.JSX.Element);
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4">
      {typeof Icon === "string" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={Icon}
          alt=""
          width={36}
          height={36}
          className="size-9 shrink-0"
        />
      ) : (
        <Icon className="size-9 shrink-0 text-accent-1000" />
      )}
      <div className="flex flex-col gap-2">
        <p className="text-lg text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-700">{value}</p>
      </div>
    </div>
  );
}

export function CatalinaGeruHero() {
  return (
    <section className="bg-white pt-8 pb-5 lg:pt-12 lg:pb-12">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col gap-8 lg:gap-9">
          <Image
            src="/images/catalina-geru/project-entrance-animation/logo.png"
            alt="Catalina Geru"
            width={345}
            height={96}
            className="h-9 w-auto self-start object-contain lg:h-16"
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
                  End-to-end website redesign
                </h1>

                <p className="text-xl font-medium text-gray-700 lg:text-2xl">
                  Improving the user experience and conversion rate on a custom jewelry website
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-medium text-accent-900">Project overview</h2>
                <div className="flex flex-col gap-3 body-copy">
                  {overviewParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            <hr className="border-gray-300 lg:hidden" />

            <div className="hidden w-px shrink-0 self-stretch bg-gray-300 lg:block" aria-hidden />

            <div className="flex flex-col gap-8 lg:max-w-xs lg:gap-10">
              {details.map((detail) => (
                <ProjectDetail key={detail.label} {...detail} />
              ))}
            </div>

            <hr className="border-gray-300 lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
