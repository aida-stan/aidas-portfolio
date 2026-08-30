import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const processImage = {
  src: "/images/catalina-geru/wireframing/wireframing-process.png",
  alt: "Wireframing process from sitemap through sketch ideation, AI exploration, low-fidelity wireframes, rapid prototyping, and high-fidelity wireframes",
  width: 1680,
  height: 763,
} as const;

const galleryImages = {
  sitemap: {
    src: "/images/catalina-geru/wireframing/sitemap.png",
    fullSrc: "/images/catalina-geru/wireframing/full/sitemap.png",
    alt: "Website sitemap showing home, shop, concept, about, account, and cart structure",
    width: 1692,
    height: 664,
    fullWidth: 2256,
    fullHeight: 885,
  },
  handSketch: {
    src: "/images/catalina-geru/wireframing/hand-sketch.png",
    fullSrc: "/images/catalina-geru/wireframing/full/hand-sketch.png",
    alt: "Hand-drawn sketch ideation for page layouts on paper",
    width: 1692,
    height: 581,
    fullWidth: 2256,
    fullHeight: 775,
  },
  lowFi: {
    src: "/images/catalina-geru/wireframing/low-fi-wireframes.png",
    fullSrc: "/images/catalina-geru/wireframing/full/low-fi-wireframes.png",
    alt: "Low-fidelity wireframe explorations for key pages",
    width: 1680,
    height: 1291,
    fullWidth: 2240,
    fullHeight: 1721,
  },
  designSystemComponents: {
    src: "/images/catalina-geru/wireframing/design-system-components.png",
    fullSrc: "/images/catalina-geru/wireframing/full/design-system-components.png",
    alt: "Design system components including buttons, cards, and navigation",
    width: 900,
    height: 654,
    fullWidth: 1200,
    fullHeight: 872,
  },
  designSystemStyles: {
    src: "/images/catalina-geru/wireframing/design-system-styles.png",
    fullSrc: "/images/catalina-geru/wireframing/full/design-system-styles.png",
    alt: "Design system styles for color, typography, grid, and spacing",
    width: 720,
    height: 652,
    fullWidth: 960,
    fullHeight: 869,
  },
  designSystemSections: {
    src: "/images/catalina-geru/wireframing/design-system-sections.png",
    fullSrc: "/images/catalina-geru/wireframing/full/design-system-sections.png",
    alt: "Design system section patterns for hero, content, and footer layouts",
    width: 720,
    height: 652,
    fullWidth: 960,
    fullHeight: 869,
  },
} as const;

type GalleryImage = (typeof galleryImages)[keyof typeof galleryImages];

const processSteps = [
  {
    title: "Sitemap",
    tool: "Milanote",
    icon: "/images/catalina-geru/wireframing/icon-map-24.svg",
  },
  {
    title: "Sketch Ideation",
    tool: "pen & paper",
    icon: "/images/catalina-geru/wireframing/icon-pencil-line-24.svg",
  },
  {
    title: "AI Exploration",
    tool: "Figma Make + Chat GPT",
    icon: "/images/catalina-geru/wireframing/icon-wand-24.svg",
  },
  {
    title: "Low Fidelity Wireframes",
    tool: "Figma",
    icon: "/images/catalina-geru/wireframing/icon-monitor-smartphone-24.svg",
    afterChip: "Stakeholder Testing",
  },
  {
    title: "Rapid Prototyping",
    tool: "Figma",
    icon: "/images/catalina-geru/wireframing/icon-fast-forward-24.svg",
    afterChip: "User Testing",
  },
  {
    title: "High Fidelity Wireframes",
    tool: "Figma",
    icon: "/images/catalina-geru/wireframing/icon-sparkles-24.svg",
  },
] as const;

const lightboxLinkClassName =
  "block w-full overflow-hidden rounded-2xl shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000";

function SubsectionHeading({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt=""
        width={36}
        height={36}
        aria-hidden
        className="size-9 shrink-0 object-contain"
      />
      <h3 className="text-2xl font-bold text-gray-800 lg:text-[28px]">{children}</h3>
    </div>
  );
}

function GalleryImageLink({ image, sizes, className }: { image: GalleryImage; sizes: string; className?: string }) {
  return (
    <a
      href={image.fullSrc}
      data-pswp-width={image.fullWidth}
      data-pswp-height={image.fullHeight}
      aria-label={`View ${image.alt}`}
      className={`${lightboxLinkClassName} ${className ?? ""}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className="h-auto w-full"
      />
    </a>
  );
}

function MobileWireframingTimeline() {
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
          <li
            key={step.title}
            className="relative list-none">
            <span
              aria-hidden
              className="absolute left-[-45px] top-2 size-[19px] rounded-full bg-accent-700"
            />
            <div className="mb-1 flex items-start gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={step.icon}
                alt=""
                width={24}
                height={24}
                aria-hidden
                className="mt-1 size-6 shrink-0 object-contain"
              />
              <div>
                <h3 className="font-cursive text-4xl text-gray-800">{step.title}</h3>
                <p className="font-cursive text-2xl text-gray-500">{step.tool}</p>
              </div>
            </div>
            {"afterChip" in step && step.afterChip ? (
              <div className="mt-8 ml-[-60px] w-fit rounded-2xl border border-accent-700 bg-accent-50 p-2.5">
                <p className="text-sm text-gray-800">{step.afterChip}</p>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CatalinaGeruWireframing() {
  return (
    <section className="bg-white pb-12 lg:pb-20">
      <div className="flex w-full items-center gap-1 bg-accent-50 px-5 py-5 lg:w-fit lg:gap-3 lg:rounded-r-2xl lg:py-6 lg:pr-12 lg:pl-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/catalina-geru/design-process/process-sparkle.svg"
          alt=""
          width={36}
          height={69}
          aria-hidden
          className="h-14 w-9 shrink-0 rotate-180 lg:h-[65px]"
        />
        <h2 className="text-3xl font-bold text-gray-1000 lg:text-4xl">Wireframing</h2>
      </div>

      <div className={`flex flex-col gap-20 pt-8 lg:gap-24 lg:pt-0 ${containerClassName}`}>
        <div className="lg:pt-12">
          <MobileWireframingTimeline />
          <Image
            src={processImage.src}
            alt={processImage.alt}
            width={processImage.width}
            height={processImage.height}
            sizes="(max-width: 1023px) 100vw, 1120px"
            className="hidden h-auto w-full lg:block"
          />
        </div>

        <ImageLightboxGallery galleryId="catalina-geru-wireframing">
          <div className="flex flex-col gap-20 lg:gap-24">
            <div className="flex flex-col gap-5">
              <SubsectionHeading icon="/images/catalina-geru/wireframing/icon-map.svg">Sitemap</SubsectionHeading>
              <GalleryImageLink
                image={galleryImages.sitemap}
                sizes="(max-width: 1023px) 100vw, 1120px"
                className="shadow-none"
              />
            </div>

            <div className="flex flex-col items-center gap-5 lg:gap-8">
              <div className="flex w-full flex-col gap-5 lg:max-w-[600px]">
                <SubsectionHeading icon="/images/catalina-geru/wireframing/icon-pencil-line.svg">
                  Sketch Ideation
                </SubsectionHeading>
                <div className="flex flex-col gap-[18px] text-lg text-gray-800 lg:text-gray-700">
                  <p>
                    When sketching wireframe ideas for the pages in the sitemap, I drew inspiration from the market and
                    competitor research I had previously done.
                  </p>
                  <p>
                    The aim was not to copy what others had done, but to use{" "}
                    <span className="font-bold">mental models</span> that users are already familiar with and{" "}
                    <span className="font-bold">reduce cognitive load</span> by removing the need for them to adapt to
                    new patterns.
                  </p>
                </div>
              </div>
              <GalleryImageLink
                image={galleryImages.handSketch}
                sizes="(max-width: 1023px) 100vw, 1120px"
                className="shadow-none"
              />
            </div>

            <div className="flex flex-col items-center gap-5 lg:gap-8">
              <div className="flex w-full flex-col gap-5 lg:max-w-[600px]">
                <SubsectionHeading icon="/images/catalina-geru/wireframing/icon-monitor-smartphone.svg">
                  Low Fidelity Wireframes
                </SubsectionHeading>
                <div className="flex flex-col gap-[18px] text-lg text-gray-800 lg:text-gray-700">
                  <p>
                    The sketching phase helped me decide on which specific core sections should be included on each
                    individual page.
                  </p>
                  <p>
                    For exploring the best layout for each page, I used an{" "}
                    <span className="font-bold">iterative approach</span> in Figma, since it allows for quick and easy
                    modifications. I kept the core content sections I had decided upon, but experimented with{" "}
                    <span className="font-bold">hierarchy</span>, visual <span className="font-bold">rhythm</span> &amp;{" "}
                    <span className="font-bold">interaction patterns</span>.
                  </p>
                </div>
              </div>
              <GalleryImageLink
                image={galleryImages.lowFi}
                sizes="(max-width: 1023px) 100vw, 1120px"
                className="lg:shadow-none"
              />
            </div>

            <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-10">
              <div className="flex flex-col gap-5 lg:w-[600px] lg:shrink-0 lg:gap-8">
                <div className="flex flex-col gap-5">
                  <h3 className="text-2xl font-bold text-gray-1000 lg:text-[28px]">Design System</h3>
                  <div className="flex flex-col gap-4 text-lg text-gray-800 lg:text-gray-700">
                    <p>
                      In preparation for high-fidelity wireframes, I designed from scratch a{" "}
                      <span className="font-bold">scalable design system</span> that saves time, reduces technical debt
                      over time and solves the problem of inconsistent components and user experience.
                    </p>
                    <p>
                      When choosing the <span className="font-bold">color palette</span> and{" "}
                      <span className="font-bold">typography styles</span> I drew inspiration from nature, the core
                      element of the brand.
                    </p>
                    <p>
                      Based on the system, I then created <span className="font-bold">modular components</span> that I
                      reused in multiple places in the design.
                    </p>
                    <p>
                      For iconography I used Lucide Icons because of their sleek and elegant style, as well as for{" "}
                      <span className="font-bold">ease of implementation</span>, as they provide ready-for-use
                      development packages.
                    </p>
                    <p>
                      As the logo was already established, I also took care to align all other design system elements
                      around it.
                    </p>
                  </div>
                </div>
                <GalleryImageLink
                  image={galleryImages.designSystemComponents}
                  sizes="(max-width: 1023px) 100vw, 600px"
                />
              </div>

              <div className="flex flex-col gap-5 lg:flex-1 lg:justify-between lg:gap-0">
                <GalleryImageLink
                  image={galleryImages.designSystemStyles}
                  sizes="(max-width: 1023px) 100vw, 480px"
                />
                <GalleryImageLink
                  image={galleryImages.designSystemSections}
                  sizes="(max-width: 1023px) 100vw, 480px"
                />
              </div>
            </div>
          </div>
        </ImageLightboxGallery>
      </div>
    </section>
  );
}
