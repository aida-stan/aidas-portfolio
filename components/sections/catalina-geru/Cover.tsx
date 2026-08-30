import { BentoTile } from "@/components/ui/BentoTile";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";

const phoneMockup = {
  src: "/images/catalina-geru/cover/hero-image_mobile.png",
  fullSrc: "/images/catalina-geru/cover/full/hero-image_mobile.png",
  alt: "Catalina Geru jewelry website on a phone mockup",
  width: 811,
  height: 540,
  fullWidth: 2161,
  fullHeight: 1440,
};

const laptopMockup = {
  src: "/images/catalina-geru/cover/hero-image_desktop.png",
  fullSrc: "/images/catalina-geru/cover/full/hero-image_desktop.png",
  alt: "Catalina Geru jewelry e-commerce website on a laptop mockup",
  width: 1412,
  height: 540,
  fullWidth: 2823,
  fullHeight: 1080,
};

export function CatalinaGeruCover() {
  return (
    <section className="relative bg-gray-300">
      <ImageLightboxGallery galleryId="catalina-geru-cover">
        <div className="relative flex">
          <BentoTile
            {...phoneMockup}
            sizes="(max-width: 1023px) 0px, 36vw"
            className="hidden shrink-0 rounded-none lg:block lg:flex-[811] lg:min-w-0"
          />
          <BentoTile
            {...laptopMockup}
            sizes="(max-width: 1023px) 100vw, 64vw"
            className="w-full shrink-0 rounded-none lg:flex-[1412] lg:min-w-0"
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
