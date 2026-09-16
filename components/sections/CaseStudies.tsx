import { CaseStudy, type CaseStudyProps } from "@/components/ui/CaseStudy";

const caseStudies: Omit<CaseStudyProps, "imageOnRight">[] = [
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
      desktopSrc: "/images/case-study-horison-desktop.png",
      mobileSrc: "/images/case-study-horison-mobile.png",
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
      desktopSrc: "/images/case-study-ecommerce-desktop.png",
      mobileSrc: "/images/case-study-ecommerce-mobile.png",
      alt: "Catalina Geru e-commerce website on laptop and phone mockups",
    },
    href: "/work/catalina-geru",
    logoHeightClass: "h-5",
    stats: [
      { value: "14%", label: "Bounce Rate", direction: "down" },
      { value: "54%", label: "Conversion Rate", direction: "up" },
      { value: "32%", label: "Cart Abandonment", direction: "down" },
    ],
  },
  {
    logo: {
      src: "/images/logo-copy-that.png",
      alt: "Copy That",
      width: 120,
      height: 12,
    },
    title: "Checkout Pages Conversion-Oriented Redesign",
    tags: [
      "UX/UI Design",
      "Conversion Optimisation",
      "Product Thinking",
      "Asset Creation",
    ],
    description:
      "Redesign checkout pages for visual quality and cohesion, improve clarity, hierarchy, overall flow & conversion",
    image: {
      desktopSrc: "/images/case-study-checkout-desktop.png",
      mobileSrc: "/images/case-study-checkout-mobile.png",
      alt: "Copy That checkout pages on desktop, laptop, and phone mockups",
      objectFitMobile: "contain",
    },
    href: "/work/copy-that",
    logoHeightClass: "h-3",
  },
];

export function CaseStudies() {
  return (
    <section id="work" className="bg-white py-12 lg:pt-25 lg:pb-12">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col gap-6 lg:gap-12">
          <h2 className="text-center text-4xl font-bold text-gray-1000">
            Case Studies
          </h2>

          <div className="flex flex-col gap-12 lg:gap-25">
            {caseStudies.map((study, index) => (
              <CaseStudy
                key={study.title}
                {...study}
                imageOnRight={index % 2 !== 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
