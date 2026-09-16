import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";
import { TiltChip } from "@/components/ui/TiltChip";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const designs = [
  {
    label: "Landing Page 1 - Redesign",
    image: {
      src: "/images/copy-that/final-designs/landing-page-1-redesign.png",
      fullSrc: "/images/copy-that/final-designs/full/landing-page-1-redesign.png",
      alt: "Redesigned Copy That Inner Circle landing page with a video hero, checkout, offer breakdown, guarantee, and testimonials",
      width: 1740,
      height: 4157,
      fullWidth: 3480,
      fullHeight: 8313,
    },
  },
  {
    label: "Landing Page 2 - Redesign",
    image: {
      src: "/images/copy-that/final-designs/landing-page-2-redesign.png",
      fullSrc: "/images/copy-that/final-designs/full/landing-page-2-redesign.png",
      alt: "Redesigned Copy That E-Marketer Master Plan landing page with a product collage, course summary, tools, and testimonials",
      width: 1740,
      height: 2838,
      fullWidth: 3480,
      fullHeight: 5676,
    },
  },
] as const;

export function CopyThatFinalDesigns() {
  return (
    <section id="final-designs" className="overflow-visible bg-white">
      <div className="flex w-full items-center gap-1 bg-accent-50 px-5 py-5 lg:w-fit lg:gap-3 lg:rounded-r-2xl lg:py-6 lg:pr-12 lg:pl-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/copy-that/design-process/process-sparkle.svg"
          alt=""
          width={36}
          height={69}
          aria-hidden
          className="h-14 w-9 shrink-0 rotate-180 lg:h-16.25"
        />
        <h2 className="title-band-short">
          Final designs
        </h2>
      </div>

      <div className={`${containerClassName} overflow-visible pt-8 lg:pt-16`}>
        <ImageLightboxGallery galleryId="copy-that-final-designs">
          <div className="flex flex-col gap-16 lg:gap-40">
            {designs.map((design) => (
              <figure
                key={design.label}
                className="relative flex flex-col items-center gap-4 lg:block"
              >
                <figcaption className="lg:absolute lg:bottom-[calc(100%-8px)] lg:left-1/2 lg:z-10 lg:-translate-x-1/2">
                  <TiltChip>
                    <span className="inline-flex whitespace-nowrap rounded-lg border border-accent-1000 bg-white px-5 py-1 font-cursive text-2xl text-gray-1000 lg:px-3 lg:py-2">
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
