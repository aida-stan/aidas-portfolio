import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";
import { cn } from "@/lib/utils";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const problemImages = {
  problem1: {
    src: "/images/copy-that/problem/problem-1.png",
    fullSrc: "/images/copy-that/problem/full/problem-1.png",
    alt: "Copy That Inner Circle landing page before the redesign, with a text-heavy offer list and checkout sidebar",
    width: 960,
    height: 2428,
    fullWidth: 1440,
    fullHeight: 3642,
  },
  problem2: {
    src: "/images/copy-that/problem/problem-2.png",
    fullSrc: "/images/copy-that/problem/full/problem-2.png",
    alt: "Copy That E-Marketer Master Plan landing page before the redesign, with a dense summary and checkout form",
    width: 888,
    height: 562,
    fullWidth: 1776,
    fullHeight: 1124,
  },
} as const;

const problems = [
  {
    label: "PROBLEM 1",
    title: "Low scannability",
    description: "Users had to read too much before understanding the offer.",
  },
  {
    label: "PROBLEM 2",
    title: "Weak visual hierarchy",
    description:
      "Important conversion moments were not clearly separated or emphasized.",
  },
  {
    label: "PROBLEM 3",
    title: "Limited emotional support",
    description:
      "The pages explained the products, but did not visually reinforce value, credibility, or momentum.",
  },
] as const;

type ProblemImage = (typeof problemImages)[keyof typeof problemImages];

function BeforeScreenshot({
  image,
  caption,
  sizes,
  className,
}: {
  image: ProblemImage;
  caption: string;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={cn("relative", className)}>
      <a
        href={image.fullSrc}
        data-pswp-width={image.fullWidth}
        data-pswp-height={image.fullHeight}
        aria-label={`View ${image.alt}`}
        className="block overflow-hidden rounded-lg border border-gray-200 shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000 lg:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_1px_rgba(0,0,0,0.15)]"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className="h-auto w-full"
        />
      </a>
      <figcaption className="absolute bottom-[calc(100%-6px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg border border-accent-1000 bg-white px-3 py-2 font-cursive text-2xl text-gray-700 lg:shadow-[0_1px_3px_rgba(0,0,0,0.3),0_4px_8px_3px_rgba(0,0,0,0.15)]">
        {caption}
      </figcaption>
    </figure>
  );
}

export function CopyThatProblem() {
  return (
    <section className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="overflow-visible bg-accent-50 py-6 lg:py-10">
        <div className={cn("relative overflow-visible", containerClassName)}>
          <h2 className="text-5xl font-bold text-gray-1000">Problem</h2>
          <Image
            src="/images/copy-that/problem/problem-arrow.svg"
            alt=""
            width={181}
            height={113}
            className="pointer-events-none absolute top-4 left-60 hidden w-44.5 max-w-none lg:block"
            aria-hidden
          />
        </div>
      </div>

      <div className={containerClassName}>
        <p className="mx-auto max-w-xl pt-8 text-lg text-gray-700 lg:pt-12 lg:text-xl">
          The original pages were functional, but they were closer to content
          outlines than polished product experiences. The information was there,
          but it was presented in a summarized, text-heavy format that placed
          too much work on the user.
        </p>

        <ImageLightboxGallery galleryId="copy-that-problem">
          <div className="flex flex-col gap-24 pt-12 lg:grid lg:grid-cols-[minmax(0,480fr)_minmax(0,592fr)] lg:items-start lg:gap-12 lg:pt-20">
            <div className="contents lg:col-start-2 lg:flex lg:flex-col lg:gap-14">
              <div className="order-1 flex flex-col gap-12 lg:order-2">
                {problems.map((problem) => (
                  <div key={problem.label} className="flex flex-col gap-3 lg:gap-2">
                    <div className="flex flex-col gap-2">
                      <p className="text-base font-medium text-accent-900">
                        {problem.label}
                      </p>
                      <h3 className="text-2xl font-bold text-gray-800">
                        {problem.title}
                      </h3>
                    </div>
                    <p className="text-lg text-gray-700 lg:text-xl">
                      {problem.description}
                    </p>
                  </div>
                ))}
              </div>

              <BeforeScreenshot
                image={problemImages.problem2}
                caption="Landing Page 2 - before"
                sizes="(max-width: 1023px) 100vw, 592px"
                className="order-3 lg:order-1"
              />
            </div>

            <BeforeScreenshot
              image={problemImages.problem1}
              caption="Landing Page 1 - before"
              sizes="(max-width: 1023px) 100vw, 480px"
              className="order-2 lg:col-start-1 lg:row-start-1"
            />
          </div>
        </ImageLightboxGallery>
      </div>
    </section>
  );
}
