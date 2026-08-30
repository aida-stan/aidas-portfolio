import { BentoTile } from "@/components/ui/BentoTile";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";
import { cn } from "@/lib/utils";

const galleryItems = {
  sakra: {
    lightboxIndex: 0,
    src: "/images/selected-work/sakra-collage.png",
    fullSrc: "/images/selected-work/full/sakra-collage.png",
    alt: "Sakra jewelry e-commerce website collage",
    width: 1680,
    height: 867,
    fullWidth: 3360,
    fullHeight: 1734,
  },
  serviceBusinessLanding: {
    lightboxIndex: 1,
    src: "/images/selected-work/service-business-landing-page.png",
    fullSrc: "/images/selected-work/full/service-business-landing-page.png",
    alt: "Service business landing page",
    width: 543,
    height: 557,
    fullWidth: 1448,
    fullHeight: 1484,
  },
  horisonDivisionHub: {
    lightboxIndex: 2,
    src: "/images/selected-work/horison-division-hub.png",
    fullSrc: "/images/selected-work/full/horison-division-hub.png",
    alt: "Horison division hub dashboard",
    width: 1055,
    height: 675,
    fullWidth: 2109,
    fullHeight: 1350,
  },
  scalehawk: {
    lightboxIndex: 3,
    src: "/images/selected-work/scalehawk-logo.png",
    fullSrc: "/images/selected-work/full/scalehawk-logo.png",
    alt: "ScaleHawk brand identity",
    width: 724,
    height: 744,
    fullWidth: 1448,
    fullHeight: 1488,
  },
  elitoneCheckout: {
    lightboxIndex: 4,
    src: "/images/selected-work/elitone-optimized-checkout.png",
    fullSrc: "/images/selected-work/full/elitone-optimized-checkout.png",
    alt: "Elitone optimized checkout",
    width: 724,
    height: 742,
    fullWidth: 1086,
    fullHeight: 1113,
  },
  sakraHomepage: {
    lightboxIndex: 5,
    src: "/images/selected-work/sakra-homepage-highlights.png",
    fullSrc: "/images/selected-work/full/sakra-homepage-highlights.png",
    alt: "Sakra homepage highlights",
    width: 1116,
    height: 675,
    fullWidth: 2232,
    fullHeight: 1350,
  },
  copyThat: {
    lightboxIndex: 6,
    src: "/images/selected-work/copy-that-mobile.png",
    fullSrc: "/images/selected-work/full/copy-that-mobile.png",
    alt: "Copy That mobile landing page",
    width: 712,
    height: 1682,
    fullWidth: 1068,
    fullHeight: 2523,
  },
  rise: {
    lightboxIndex: 7,
    src: "/images/selected-work/rise-logo.png",
    fullSrc: "/images/selected-work/full/rise-logo.png",
    alt: "Rise logo",
    width: 872,
    height: 490,
    fullWidth: 1744,
    fullHeight: 980,
  },
  instalgazLogo: {
    lightboxIndex: 8,
    src: "/images/selected-work/instalgaz-logo.png",
    fullSrc: "/images/selected-work/full/instalgaz-logo.png",
    alt: "Instalgaz logo",
    width: 1328,
    height: 490,
    fullWidth: 2656,
    fullHeight: 980,
  },
  edvise: {
    lightboxIndex: 9,
    src: "/images/selected-work/edvise-startup.png",
    fullSrc: "/images/selected-work/full/edvise-startup.png",
    alt: "Edvise startup app on three phone mockups",
    width: 1113,
    height: 711,
    fullWidth: 2226,
    fullHeight: 1422,
  },
  horisonMarketing: {
    lightboxIndex: 10,
    src: "/images/selected-work/horison-marketing-landing-page.png",
    fullSrc: "/images/selected-work/full/horison-marketing-landing-page.png",
    alt: "Horison Marketing landing page",
    width: 716,
    height: 842,
    fullWidth: 1074,
    fullHeight: 1263,
  },
  brandMarketing: {
    lightboxIndex: 11,
    src: "/images/selected-work/brand-marketing.png",
    fullSrc: "/images/selected-work/full/brand-marketing.png",
    alt: "Brand marketing strategy mobile app",
    width: 716,
    height: 756,
    fullWidth: 1074,
    fullHeight: 1134,
  },
  rodsMasterclass: {
    lightboxIndex: 12,
    src: "/images/selected-work/rods-masterclass.png",
    fullSrc: "/images/selected-work/full/rods-masterclass.png",
    alt: "Copy That Rods Masterclass mobile page",
    width: 726,
    height: 680,
    fullWidth: 1089,
    fullHeight: 1020,
  },
  instalgazProjectTemplate: {
    lightboxIndex: 13,
    src: "/images/selected-work/instalgaz-project-page-template.png",
    fullSrc: "/images/selected-work/full/instalgaz-project-page-template.png",
    alt: "Instalgaz project page template",
    width: 726,
    height: 680,
    fullWidth: 1089,
    fullHeight: 1020,
  },
  instalgazConstruction: {
    lightboxIndex: 14,
    src: "/images/selected-work/instalgaz-construction-website.png",
    fullSrc: "/images/selected-work/full/instalgaz-construction-website.png",
    alt: "Instalgaz construction website",
    width: 1113,
    height: 689,
    fullWidth: 2226,
    fullHeight: 1377,
  },
  wooffun: {
    lightboxIndex: 15,
    src: "/images/selected-work/wooffun-logo.png",
    fullSrc: "/images/selected-work/full/wooffun-logo.png",
    alt: "WoofFun logo",
    width: 1100,
    height: 529,
    fullWidth: 2200,
    fullHeight: 1058,
  },
  simonaMacovei: {
    lightboxIndex: 16,
    src: "/images/selected-work/simona-macovei-logo.png",
    fullSrc: "/images/selected-work/full/simona-macovei-logo.png",
    alt: "Simona Macovei logo",
    width: 1100,
    height: 529,
    fullWidth: 2200,
    fullHeight: 1058,
  },
  ivatherm: {
    lightboxIndex: 17,
    src: "/images/selected-work/ivatherm-ad.png",
    fullSrc: "/images/selected-work/full/ivatherm-ad.png",
    alt: "Ivatherm advertisement",
    width: 1100,
    height: 1098,
    fullWidth: 1650,
    fullHeight: 1647,
  },
} as const;

type GalleryItemKey = keyof typeof galleryItems;

const lightboxItems = Object.values(galleryItems).map(
  ({ fullSrc, fullWidth, fullHeight, alt }) => ({
    fullSrc,
    fullWidth,
    fullHeight,
    alt,
  }),
);

function BioText() {
  return (
    <div className="flex flex-col justify-center rounded-2xl py-2 text-lg text-gray-800 lg:py-0 lg:pr-4">
      <p>
        I&apos;ve spent the last 3 years designing across a wide range of industries, from{" "}
        <span className="font-bold">e-commerce</span>, <span className="font-bold">construction</span>,{" "}
        <span className="font-bold">e-learning</span>, to <span className="font-bold">marketing</span>.
      </p>
      <p className="mt-5">
        I adapt quickly, uncover opportunities, and turn product challenges into design solutions that{" "}
        <span className="font-bold">support users</span> and{" "}
        <span className="font-bold">drive business value</span>.
      </p>
    </div>
  );
}

function Tile({
  itemKey,
  sizes,
  className,
  imageClassName,
}: {
  itemKey: GalleryItemKey;
  sizes?: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <BentoTile
      {...galleryItems[itemKey]}
      sizes={sizes}
      className={className}
      imageClassName={imageClassName}
    />
  );
}

const desktopTileFill = "lg:h-full lg:min-h-0";
const desktopImageFill = "lg:h-full lg:w-full lg:object-cover";
const logoTileBorder = "border border-gray-250";

export function SelectedWork() {
  return (
    <section className="bg-gray-50 py-12 lg:bg-linear-to-b lg:from-white lg:to-gray-50 lg:pt-5 lg:pb-15">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col gap-5 lg:gap-8">
          <div className="flex flex-col gap-3 text-center">
            <h2 className="text-4xl font-bold text-gray-1000">Selected Work</h2>
            <p className="text-lg text-gray-700">
              Strategic designs built to improve engagement and conversion
            </p>
          </div>

          <ImageLightboxGallery items={lightboxItems}>
            <div className="flex flex-col gap-5">
              <Tile
                itemKey="sakra"
                sizes="(max-width: 1023px) 100vw, 1120px"
                className="lg:aspect-[1120/578] lg:h-auto"
                imageClassName="lg:h-full lg:w-full lg:object-cover"
              />

              <div className="contents lg:grid lg:grid-cols-[397fr_703fr] lg:grid-rows-[450px] lg:gap-5">
                <Tile
                  itemKey="serviceBusinessLanding"
                  className={desktopTileFill}
                  imageClassName={desktopImageFill}
                />
                <Tile
                  itemKey="horisonDivisionHub"
                  sizes="(max-width: 1023px) 100vw, 703px"
                  className={desktopTileFill}
                  imageClassName={desktopImageFill}
                />
              </div>

              <div className="contents lg:grid lg:grid-cols-[744fr_356fr] lg:grid-rows-[372px_450px] lg:gap-5">
                <div className="contents lg:col-start-1 lg:row-start-1 lg:grid lg:grid-cols-[362fr_362fr] lg:gap-5">
                  <Tile
                    itemKey="scalehawk"
                    className={cn(desktopTileFill, logoTileBorder)}
                    imageClassName={desktopImageFill}
                  />
                  <Tile
                    itemKey="elitoneCheckout"
                    className={desktopTileFill}
                    imageClassName={desktopImageFill}
                  />
                </div>

                <Tile
                  itemKey="sakraHomepage"
                  sizes="(max-width: 1023px) 100vw, 744px"
                  className={cn("lg:col-start-1 lg:row-start-2", desktopTileFill)}
                  imageClassName={desktopImageFill}
                />

                <Tile
                  itemKey="copyThat"
                  sizes="(max-width: 1023px) 100vw, 356px"
                  className={cn(
                    "lg:col-start-2 lg:row-start-1 lg:row-span-2",
                    desktopTileFill,
                  )}
                  imageClassName={desktopImageFill}
                />
              </div>

              <div className="contents lg:grid lg:grid-cols-[436fr_664fr] lg:grid-rows-[245px] lg:gap-5">
                <Tile
                  itemKey="rise"
                  className={cn(desktopTileFill, logoTileBorder)}
                  imageClassName={desktopImageFill}
                />
                <Tile
                  itemKey="instalgazLogo"
                  sizes="(max-width: 1023px) 100vw, 664px"
                  className={desktopTileFill}
                  imageClassName={desktopImageFill}
                />
              </div>

              <div className="contents lg:grid lg:grid-cols-[358fr_742fr] lg:grid-rows-[474px] lg:gap-5">
                <BioText />
                <Tile
                  itemKey="edvise"
                  sizes="(max-width: 1023px) 100vw, 742px"
                  className={desktopTileFill}
                  imageClassName={desktopImageFill}
                />
              </div>

              <div className="contents lg:grid lg:grid-cols-[358fr_742fr] lg:gap-5">
                <div className="contents lg:col-start-1 lg:grid lg:grid-rows-[421px_378px] lg:gap-5">
                  <Tile
                    itemKey="horisonMarketing"
                    className={desktopTileFill}
                    imageClassName={desktopImageFill}
                  />
                  <Tile
                    itemKey="brandMarketing"
                    className={desktopTileFill}
                    imageClassName={desktopImageFill}
                  />
                </div>

                <div className="contents lg:col-start-2 lg:grid lg:grid-rows-[340px_459px] lg:gap-5">
                  <div className="contents lg:grid lg:grid-cols-2 lg:gap-4">
                    <Tile
                      itemKey="rodsMasterclass"
                      className={desktopTileFill}
                      imageClassName={desktopImageFill}
                    />
                    <Tile
                      itemKey="instalgazProjectTemplate"
                      className={desktopTileFill}
                      imageClassName={desktopImageFill}
                    />
                  </div>
                  <Tile
                    itemKey="instalgazConstruction"
                    sizes="(max-width: 1023px) 100vw, 742px"
                    className={desktopTileFill}
                    imageClassName={desktopImageFill}
                  />
                </div>
              </div>

              <div className="contents lg:grid lg:grid-cols-[550fr_550fr] lg:grid-rows-[549px] lg:gap-5">
                <div className="contents lg:col-start-1 lg:grid lg:grid-rows-[264px_264px] lg:gap-5">
                  <Tile
                    itemKey="wooffun"
                    className={desktopTileFill}
                    imageClassName={desktopImageFill}
                  />
                  <Tile
                    itemKey="simonaMacovei"
                    className={cn(desktopTileFill, logoTileBorder)}
                    imageClassName={desktopImageFill}
                  />
                </div>
                <Tile
                  itemKey="ivatherm"
                  className={cn("lg:col-start-2", desktopTileFill)}
                  imageClassName={desktopImageFill}
                />
              </div>
            </div>
          </ImageLightboxGallery>
        </div>
      </div>
    </section>
  );
}
