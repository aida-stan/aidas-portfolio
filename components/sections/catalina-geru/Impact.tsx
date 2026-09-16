import type { ReactNode } from "react";
import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";
import { MoveDownRight } from "@/components/ui/icons/MoveDownRight";
import { MoveUpRight } from "@/components/ui/icons/MoveUpRight";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const impactImages = {
  conversionRate: {
    src: "/images/catalina-geru/impact/conversion-rate.png",
    fullSrc: "/images/catalina-geru/impact/full/conversion-rate.png",
    alt: "iPhone screens showing the redesigned navigation menu and jewelry product grid",
    width: 613,
    height: 672,
    fullWidth: 1226,
    fullHeight: 1344,
  },
  bounceRate: {
    src: "/images/catalina-geru/impact/bounce-rate.png",
    fullSrc: "/images/catalina-geru/impact/full/bounce-rate.png",
    alt: "iPhone screen showing a jewelry collection page with stronger brand visuals",
    width: 600,
    height: 672,
    fullWidth: 1200,
    fullHeight: 1344,
  },
  cartAbandonment: {
    src: "/images/catalina-geru/impact/cart-abandonment.png",
    fullSrc: "/images/catalina-geru/impact/full/cart-abandonment.png",
    alt: "iPhone screen showing the sliding cart with checkout and trust markers",
    width: 600,
    height: 672,
    fullWidth: 1200,
    fullHeight: 1344,
  },
  customFunnel: {
    src: "/images/catalina-geru/impact/custom-funnel-conv-rate.png",
    fullSrc: "/images/catalina-geru/impact/full/custom-funnel-conv-rate.png",
    alt: "iPhone screens showing the dedicated wedding rings funnel and product story",
    width: 612,
    height: 672,
    fullWidth: 1224,
    fullHeight: 1344,
  },
  averageOrderValue: {
    src: "/images/catalina-geru/impact/average-order-value.png",
    fullSrc: "/images/catalina-geru/impact/full/average-order-value.png",
    alt: "iPhone screen showing contextual product recommendations from the same collection",
    width: 600,
    height: 672,
    fullWidth: 1200,
    fullHeight: 1344,
  },
} as const;

const lightboxLinkClassName =
  "mx-auto block w-full max-w-[300px] shrink-0 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000 lg:mx-0 lg:max-w-[400px]";

type ImpactImage = (typeof impactImages)[keyof typeof impactImages];

type ImpactRowProps = {
  metric: string;
  title: string;
  direction: "up" | "down";
  reverseOnDesktop?: boolean;
  image: ImpactImage;
  children: ReactNode;
};

function ImpactRow({
  metric,
  title,
  direction,
  reverseOnDesktop = false,
  image,
  children,
}: ImpactRowProps) {
  const Icon = direction === "up" ? MoveUpRight : MoveDownRight;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-7 lg:flex-row lg:gap-8",
        reverseOnDesktop && "lg:flex-row-reverse",
      )}>
      <div className="flex w-full min-w-0 flex-col items-center gap-1 text-center lg:flex-1 lg:items-start lg:gap-4 lg:text-left">
        <div className="flex flex-col items-center gap-1 lg:flex-col-reverse lg:items-start lg:gap-0">
          <h3 className="text-2xl font-bold text-gray-800 lg:text-[28px]">{title}</h3>
          <div className="flex items-center gap-1 lg:gap-2">
            <Icon className="size-10 shrink-0 text-accent-900" />
            <p className="text-4xl font-bold whitespace-nowrap text-accent-900">{metric}</p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4 body-copy">{children}</div>
      </div>

      <a
        href={image.fullSrc}
        data-pswp-width={image.fullWidth}
        data-pswp-height={image.fullHeight}
        aria-label={`View ${image.alt}`}
        className={lightboxLinkClassName}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 1023px) 300px, 400px"
          className="h-auto w-full"
        />
      </a>
    </div>
  );
}

export function CatalinaGeruImpact() {
  return (
    <section id="impact" className="bg-white pb-16 lg:pb-20">
      <div className="bg-accent-50 py-6 lg:py-10">
        <div className={containerClassName}>
          <div className="flex flex-col lg:gap-2">
            <p className="text-xl font-medium text-accent-900">KPIs</p>
            <h2 className="title-band-full">Impact</h2>
          </div>
        </div>
      </div>

      <div className={cn("pt-12 lg:pt-8", containerClassName)}>
        <ImageLightboxGallery galleryId="catalina-geru-impact">
          <div className="mx-auto flex flex-col gap-20 lg:max-w-4xl lg:gap-12">
            <ImpactRow
              metric="31%"
              title="Overall Conversion Rate"
              direction="up"
              image={impactImages.conversionRate}>
              <p>by eliminating friction across the user journey and improving product discovery</p>
            </ImpactRow>

            <ImpactRow
              metric="14%"
              title="Bounce Rate"
              direction="down"
              reverseOnDesktop
              image={impactImages.bounceRate}>
              <p>
                By strengthening trust signals, and aligning the visual experience with the
                brand&apos;s perceived value
              </p>
            </ImpactRow>

            <ImpactRow
              metric="32%"
              title="Cart Abandonment Rate"
              direction="down"
              image={impactImages.cartAbandonment}>
              <p>
                by introducing a sliding cart, improving cart-to-checkout consistency, while also
                embedding trust markers &amp; free shipping incentives
              </p>
            </ImpactRow>

            <ImpactRow
              metric="54%"
              title="Custom Funnel Conversion Rate"
              direction="up"
              reverseOnDesktop
              image={impactImages.customFunnel}>
              <p>
                by designing &amp; implementing a dedicated wedding rings funnel for high-intent
                visitors
              </p>
              <ul className="hidden list-disc space-y-2 pl-8 lg:block">
                <li>tailored messaging</li>
                <li>simplified navigation</li>
                <li>focused product storytelling</li>
              </ul>
              <div className="flex flex-wrap items-center justify-center gap-2 lg:hidden">
                <Tag>tailored messaging</Tag>
                <Tag>simplified navigation</Tag>
                <Tag>focused product storytelling</Tag>
              </div>
            </ImpactRow>

            <ImpactRow
              metric="26%"
              title="Average Order Value"
              direction="up"
              image={impactImages.averageOrderValue}>
              <p>
                by introducing contextual product recommendations (products from the same collection
                that go well together instead of other products from the same category)
              </p>
            </ImpactRow>
          </div>
        </ImageLightboxGallery>
      </div>
    </section>
  );
}
