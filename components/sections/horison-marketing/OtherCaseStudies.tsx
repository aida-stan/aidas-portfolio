import { CaseStudy, type CaseStudyProps } from "@/components/ui/CaseStudy";

const caseStudies: Omit<CaseStudyProps, "imageOnRight">[] = [
  {
    logo: {
      src: "/images/horison/other-case-studies/catalina-geru_vertical-logo.svg",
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
      desktopSrc:
        "/images/horison/other-case-studies/other-case-study_catalina-geru_desktop.png",
      mobileSrc:
        "/images/horison/other-case-studies/other-case-study_catalina-geru_mobile.png",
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
      src: "/images/horison/other-case-studies/copy-that_horiontal-logo.svg",
      alt: "Copy That!",
      width: 120,
      height: 12,
    },
    title: "Checkout Pages Conversion-Oriented Redesign",
    tags: [
      "UX/UI Design",
      "Conversion Optimisation",
      "Product Thinking",
      "Asset creation",
    ],
    description:
      "Redesign checkout pages for visual quality and cohesion, improve clarity, hierarchy, overall flow & conversion",
    image: {
      desktopSrc:
        "/images/horison/other-case-studies/other-case-study_copy-that_desktop.png",
      mobileSrc:
        "/images/horison/other-case-studies/other-case-study_copy-that_mobile.png",
      alt: "Copy That checkout pages on desktop, laptop, and phone mockups",
      objectFitMobile: "contain",
    },
    href: "/work/copy-that",
    logoHeightClass: "h-3",
  },
];

export function HorisonMarketingOtherCaseStudies() {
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
