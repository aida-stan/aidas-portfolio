import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const lightboxLinkClassName =
  "block w-full overflow-hidden transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000";

const galleryImages = {
  heroCollage: {
    src: "/images/catalina-geru/refinement/hero-collage.png",
    fullSrc: "/images/catalina-geru/refinement/full/hero-collage.png",
    alt: "Collage of polished high-fidelity mobile and desktop screens for the Catalina Geru redesign",
    width: 2160,
    height: 1471,
    fullWidth: 2880,
    fullHeight: 1961,
  },
  productRecommendations: {
    src: "/images/catalina-geru/refinement/product-recommendations.png",
    fullSrc: "/images/catalina-geru/refinement/full/product-recommendations.png",
    alt: "Product recommendations design explorations from before through three iterations",
    width: 1690,
    height: 1119,
    fullWidth: 2253,
    fullHeight: 1499,
  },
  cartPage: {
    src: "/images/catalina-geru/refinement/cart-page.png",
    fullSrc: "/images/catalina-geru/refinement/full/cart-page.png",
    alt: "Cart page before and after comparison with annotated improvements",
    width: 1680,
    height: 900,
    fullWidth: 2240,
    fullHeight: 1200,
  },
  productPage: {
    src: "/images/catalina-geru/refinement/product-page.png",
    fullSrc: "/images/catalina-geru/refinement/full/product-page.png",
    alt: "Product page before and after comparison with annotated improvements",
    width: 1680,
    height: 1058,
    fullWidth: 2240,
    fullHeight: 1411,
  },
  navigationMenu: {
    src: "/images/catalina-geru/refinement/navigation-menu.png",
    fullSrc: "/images/catalina-geru/refinement/full/navigation-menu.png",
    alt: "Navigation menu before and after comparison with annotated improvements",
    width: 1680,
    height: 888,
    fullWidth: 2240,
    fullHeight: 1184,
  },
  happyPath: {
    src: "/images/catalina-geru/refinement/happy-path.png",
    fullSrc: "/images/catalina-geru/refinement/full/happy-path.png",
    alt: "Happy path flow for creating custom jewelry across four mobile screens",
    width: 1680,
    height: 840,
    fullWidth: 2240,
    fullHeight: 1120,
  },
} as const;

type GalleryImage = (typeof galleryImages)[keyof typeof galleryImages];

const explorationCards = [
  {
    title: "Design explorations",
    subtitle: "Product recommendations",
    image: galleryImages.productRecommendations,
  },
  {
    title: "Improvements",
    subtitle: "Cart Page",
    image: galleryImages.cartPage,
  },
  {
    title: "Improvements",
    subtitle: "Product Page",
    image: galleryImages.productPage,
  },
  {
    title: "Improvements",
    subtitle: "Navigation Menu",
    image: galleryImages.navigationMenu,
  },
  {
    title: "Happy Path",
    subtitle: "Create your custom jewelry",
    image: galleryImages.happyPath,
  },
] as const;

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

export function CatalinaGeruRefinement() {
  return (
    <section
      id="design"
      className="bg-white pb-12 lg:pb-20">
      <div className="flex w-full items-center gap-1 bg-accent-50 px-5 py-5 lg:w-fit lg:gap-3 lg:rounded-r-2xl lg:py-10 lg:pr-12 lg:pl-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/catalina-geru/design-process/process-sparkle.svg"
          alt=""
          width={36}
          height={69}
          aria-hidden
          className="h-14 w-9 shrink-0 rotate-180 lg:h-[65px]"
        />
        <h2 className="text-3xl font-bold text-gray-1000 lg:text-4xl">Refinement</h2>
      </div>

      <div className={`pt-8 lg:pt-12 ${containerClassName}`}>
        <div className="flex max-w-[600px] flex-col gap-4 lg:gap-3">
          <h3 className="text-2xl font-bold text-gray-1000 lg:text-[28px]">Polished High-Fidelity Designs</h3>
          <div className="flex flex-col gap-4 text-lg text-gray-800 lg:text-gray-600">
            <p>
              When shifting from wireframes to high-fidelity screens, I made use of the design system I’d already
              created, while also adopting an <span className="font-bold">iterative approach</span> based on feedback.
            </p>
            <p>
              I often aligned my decisions with the <span className="font-bold">brand owner</span> and the{" "}
              <span className="font-bold">developer</span> to ensure the design met both the{" "}
              <span className="font-bold">needs of the brand</span> and the requirements for quick,{" "}
              <span className="font-bold">easy and scalable implementation</span>.
            </p>
          </div>
        </div>
      </div>

      <ImageLightboxGallery galleryId="catalina-geru-refinement">
        <div className="flex flex-col">
          <div className="pt-8 lg:pt-12">
            <GalleryImageLink
              image={galleryImages.heroCollage}
              sizes="100vw"
            />
          </div>

          <div
            className="flex justify-center py-12 lg:py-20"
            aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/catalina-geru/refinement/separator.svg"
              alt=""
              width={408}
              height={56}
              className="h-14 w-[232px] lg:w-[408px]"
            />
          </div>

          <div className={`flex flex-col gap-14 pb-4 lg:gap-30 ${containerClassName}`}>
            {explorationCards.map((card) => (
              <div
                key={card.subtitle}
                className="flex flex-col gap-5 lg:gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-bold text-gray-1000 lg:text-[28px]">{card.title}</h3>
                  <p className="text-lg font-medium text-accent-1000 lg:text-2xl">{card.subtitle}</p>
                </div>
                <GalleryImageLink
                  image={card.image}
                  sizes="(max-width: 1023px) 100vw, 1120px"
                />
              </div>
            ))}
          </div>
        </div>
      </ImageLightboxGallery>
    </section>
  );
}
