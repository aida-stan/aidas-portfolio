import { CaseStudy, type CaseStudyProps } from "@/components/ui/CaseStudy";

const caseStudies: Omit<CaseStudyProps, "imageOnRight">[] = [
  {
    logo: {
      src: "/images/logo-catalina-geru.png",
      alt: "Catalina Geru",
      width: 115,
      height: 32,
    },
    title: "e-Commerce Website Redesign",
    tags: [
      "UX/UI Design",
      "Conversion Optimisation",
      "User Testing",
      "Stakeholder management",
    ],
    description:
      "End-to-end redesign and brand an accessible e-commerce website for an emerging jewelry brand",
    image: {
      desktopSrc: "/images/copy-that/other-case-studies/other-case-study_catalina-geru_desktop.png",
      mobileSrc: "/images/copy-that/other-case-studies/other-case-study_catalina-geru_mobile.png",
      alt: "Catalina Geru e-commerce website on laptop and phone mockups",
    },
    href: "/work/catalina-geru",
    logoHeightClass: "h-8",
    stats: [
      { value: "14%", label: "Bounce Rate", direction: "down" },
      { value: "54%", label: "Conversion Rate", direction: "up" },
      { value: "32%", label: "Cart Abandonment", direction: "down" },
    ],
  },
  {
    logo: {
      src: "/images/horison/hero/horison_logo.svg",
      alt: "Horison Marketing",
      width: 92,
      height: 28,
    },
    title: "Scaling Amazon Agency Operations with an AI-Powered SaaS Platform",
    tags: [
      "Product Design",
      "UX/UI Design",
      "Product Thinking",
      "AI Integration",
      "Workflow Design",
    ],
    description:
      "Replacing fragmented Google Sheets with a scalable platform for AI-assisted fulfillment, QA, and client collaboration",
    image: {
      desktopSrc: "/images/copy-that/other-case-studies/other-case-study_horison_desktop.png",
      mobileSrc: "/images/copy-that/other-case-studies/other-case-study_horison_mobile.png",
      alt: "Horison Marketing SaaS platform on desktop and laptop mockups",
    },
    href: "/work/horison-marketing",
    logoHeightClass: "h-9",
    stats: [
      { value: "82%", label: "Fulfilment Time", direction: "down" },
      { value: "140+", label: "Employees" },
      { value: "250+", label: "Clients" },
    ],
  },
];

export function CopyThatOtherCaseStudies() {
  return (
    <section className="bg-white py-12 lg:pb-10 lg:pt-20">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="@container flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="text-xl font-medium text-accent-900">More to explore</p>
            <h2 className="text-4xl font-bold text-gray-1000 lg:text-5xl">
              Other Case Studies
            </h2>
          </div>

          <div className="flex flex-col gap-12 lg:gap-25">
            {caseStudies.map((study, index) => (
              <CaseStudy
                key={study.title}
                {...study}
                imageOnRight={index % 2 !== 0}
              />
            ))}
          </div>

          <p className="whitespace-nowrap text-center font-black uppercase text-gray-300 text-[clamp(1.25rem,8cqi,6.25rem)] lg:text-gray-100">
            More coming soon...
          </p>
        </div>
      </div>
    </section>
  );
}
