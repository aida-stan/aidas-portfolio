import { BentoTile } from "@/components/ui/BentoTile";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";

const mobileMockup = {
  src: "/images/copy-that/cover/full/hero-image_mobile.png",
  fullSrc: "/images/copy-that/cover/full/hero-image_mobile.png",
  alt: "Copy That checkout pages on desktop, laptop, and phone mockups",
  width: 780,
  height: 496,
  fullWidth: 780,
  fullHeight: 496,
};

const leftDesktopMockup = {
  src: "/images/copy-that/cover/full/hero-image-left_desktop.png",
  fullSrc: "/images/copy-that/cover/full/hero-image-left_desktop.png",
  alt: "Copy That checkout pages on desktop, laptop, and phone mockups",
  width: 2160,
  height: 1080,
  fullWidth: 2160,
  fullHeight: 1080,
};

const rightDesktopMockup = {
  src: "/images/copy-that/cover/full/hero-image-right_desktop.png",
  fullSrc: "/images/copy-that/cover/full/hero-image-right_desktop.png",
  alt: "Copy That product package collage with annotated deliverables",
  width: 2160,
  height: 1080,
  fullWidth: 2160,
  fullHeight: 1080,
};

export function CopyThatCover() {
  return (
    <section className="relative bg-gray-100">
      <ImageLightboxGallery galleryId="copy-that-cover">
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
