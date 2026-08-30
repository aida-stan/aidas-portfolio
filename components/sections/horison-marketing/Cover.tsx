import { BentoTile } from "@/components/ui/BentoTile";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";

const mobileMockup = {
  src: "/images/horison/cover/hero-image_mobile.png",
  fullSrc: "/images/horison/cover/full/hero-image_mobile.png",
  alt: "Horison Marketing login screen on a laptop mockup",
  width: 585,
  height: 372,
  fullWidth: 1170,
  fullHeight: 744,
};

const leftDesktopMockup = {
  src: "/images/horison/cover/hero-image-left_desktop.png",
  fullSrc: "/images/horison/cover/full/hero-image-left_desktop.png",
  alt: "Horison Marketing dashboard on desktop and laptop mockups",
  width: 1440,
  height: 720,
  fullWidth: 2160,
  fullHeight: 1080,
};

const rightDesktopMockup = {
  src: "/images/horison/cover/hero-image-right_desktop.png",
  fullSrc: "/images/horison/cover/full/hero-image-right_desktop.png",
  alt: "Horison Marketing login screen on a laptop mockup",
  width: 1440,
  height: 720,
  fullWidth: 2160,
  fullHeight: 1080,
};

export function HorisonMarketingCover() {
  return (
    <section className="relative bg-gray-100">
      <ImageLightboxGallery galleryId="horison-marketing-cover">
        <div className="relative flex">
          <BentoTile
            {...mobileMockup}
            sizes="(max-width: 1023px) 100vw, 0px"
            className="w-full shrink-0 rounded-none lg:hidden"
          />
          <BentoTile
            {...leftDesktopMockup}
            sizes="(max-width: 1023px) 0px, 50vw"
            className="hidden shrink-0 rounded-none lg:block lg:flex-720 lg:min-w-0"
          />
          <BentoTile
            {...rightDesktopMockup}
            sizes="(max-width: 1023px) 0px, 50vw"
            className="hidden shrink-0 rounded-none lg:block lg:flex-720 lg:min-w-0"
          />
        </div>
      </ImageLightboxGallery>
      <div
        className="pointer-events-none absolute inset-0 shadow-[inset_0_2px_6px_rgb(0_0_0/0.25)]"
        aria-hidden
      />
    </section>
  );
}
