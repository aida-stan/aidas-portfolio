import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";
import { TiltChip } from "@/components/ui/TiltChip";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const designs = [
  {
    label: "Dashboard",
    image: {
      src: "/images/horison/final-designs/dashboard.png",
      fullSrc: "/images/horison/final-designs/full/dashboard.png",
      alt: "Annotated Horison Marketing dashboard with tasks grouped by pipeline stage and department",
      width: 1680,
      height: 2505,
      fullWidth: 3360,
      fullHeight: 5010,
    },
  },
  {
    label: "Dashboard Filters",
    image: {
      src: "/images/horison/final-designs/dashboard-filters.png",
      fullSrc: "/images/horison/final-designs/full/dashboard-filters.png",
      alt: "Annotated Horison Marketing dashboard with the filter panel open and a collapsed sidebar",
      width: 1680,
      height: 735,
      fullWidth: 3360,
      fullHeight: 1470,
    },
  },
  {
    label: "Division Hub",
    image: {
      src: "/images/horison/final-designs/division-hub.png",
      fullSrc: "/images/horison/final-designs/full/division-hub.png",
      alt: "Annotated Horison Marketing Division Hub with client cards grouped by division",
      width: 1680,
      height: 2232,
      fullWidth: 3360,
      fullHeight: 4464,
    },
  },
  {
    label: "Users",
    image: {
      src: "/images/horison/final-designs/users.png",
      fullSrc: "/images/horison/final-designs/full/users.png",
      alt: "Annotated Horison Marketing users directory with roles, status, and row actions",
      width: 1680,
      height: 1668,
      fullWidth: 3360,
      fullHeight: 3336,
    },
  },
] as const;

export function HorisonMarketingFinalDesigns() {
  return (
    <section id="final-designs" className="overflow-visible bg-white pb-16 lg:pb-24">
      <div className="bg-accent-50 py-5 lg:py-10">
        <div className={containerClassName}>
          <div className="flex items-center gap-1 lg:gap-2">
            <h2 className="title-band-full">
              Final designs
            </h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/horison/ui-libraries-and-frameworks/title-detail_icon.svg"
              alt=""
              width={36}
              height={67}
              aria-hidden
              className="h-14 w-9 shrink-0 rotate-180 lg:h-16.25"
            />
          </div>
        </div>
      </div>

      <div className={`${containerClassName} overflow-visible pt-8 lg:pt-16`}>
        <ImageLightboxGallery galleryId="horison-marketing-final-designs">
          <div className="flex flex-col gap-16 lg:gap-30">
            {designs.map((design) => (
              <figure
                key={design.label}
                className="relative flex flex-col items-center gap-4 lg:block"
              >
                <figcaption className="lg:absolute lg:bottom-[calc(100%-20px)] lg:left-1/2 lg:z-10 lg:-translate-x-1/2">
                  <TiltChip>
                    <span className="inline-flex whitespace-nowrap rounded-lg border border-accent-1000 bg-white px-5 py-1 font-cursive text-2xl text-gray-1000 lg:px-3 lg:py-2 lg:shadow-elevation-3">
                      {design.label}
                    </span>
                  </TiltChip>
                </figcaption>
                <a
                  href={design.image.fullSrc}
                  data-pswp-width={design.image.fullWidth}
                  data-pswp-height={design.image.fullHeight}
                  aria-label={`View ${design.image.alt}`}
                  className="block w-full overflow-hidden bg-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000"
                >
                  <Image
                    src={design.image.src}
                    alt={design.image.alt}
                    width={design.image.width}
                    height={design.image.height}
                    sizes="(max-width: 1023px) calc(100vw - 2.5rem), 1120px"
                    className="h-auto w-full bg-white"
                  />
                </a>
              </figure>
            ))}
          </div>
        </ImageLightboxGallery>
      </div>
    </section>
  );
}
