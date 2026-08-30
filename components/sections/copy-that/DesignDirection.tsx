import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";
import { cn } from "@/lib/utils";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const directions = [
  {
    id: "before",
    label: "Before",
    flexClassName: "lg:flex-333",
    image: {
      src: "/images/copy-that/design-direction/before.png",
      fullSrc: "/images/copy-that/design-direction/full/before.png",
      alt: "Original Copy That Inner Circle offer recap: a text-only list with yellow highlights and no grouping",
      width: 333,
      height: 660,
      fullWidth: 666,
      fullHeight: 1320,
    },
    notes: ["Lack of grouping", "Text-only, no visual support"],
  },
  {
    id: "iteration-1",
    label: "Iteration 1",
    flexClassName: "lg:flex-359",
    image: {
      src: "/images/copy-that/design-direction/iteration-1.png",
      fullSrc: "/images/copy-that/design-direction/full/iteration-1.png",
      alt: "Iteration 1 of the Inner Circle offer section, grouped by category with emojis, a bonus box, and a clear CTA",
      width: 359,
      height: 660,
      fullWidth: 717,
      fullHeight: 1320,
    },
    notes: [
      "A bit more visual support (image + emojis)",
      "Contents grouped by category",
      "Highlighted bonus to enhance perceived value",
      "Clear CTA",
    ],
  },
  {
    id: "iteration-2",
    label: "Iteration 2",
    flexClassName: "lg:flex-320",
    image: {
      src: "/images/copy-that/design-direction/iteration-2.png",
      fullSrc: "/images/copy-that/design-direction/full/iteration-2.png",
      alt: "Iteration 2 of the Inner Circle offer section, closer to the original with larger type and less visual support",
      width: 320,
      height: 660,
      fullWidth: 639,
      fullHeight: 1320,
    },
    notes: [
      "After client feedback, had to dial back closer to original",
      "Less visual support than ideal",
      "Boosted font size for readability",
    ],
  },
  {
    id: "iteration-3",
    label: "Iteration 3",
    flexClassName: "lg:flex-455",
    image: {
      src: "/images/copy-that/design-direction/iteration-3.png",
      fullSrc: "/images/copy-that/design-direction/full/iteration-3.png",
      alt: "Iteration 3 of the Inner Circle offer section, with visual assets for each category, a highlighted bonus, and a clear CTA",
      width: 455,
      height: 660,
      fullWidth: 909,
      fullHeight: 1320,
    },
    notes: [
      "Built visual assets for each category of content",
      "Boosted perceived value",
      "Easy to scan, understand & take the next step",
      "Improved hierarchy",
    ],
  },
] as const;

const [before, ...iterations] = directions;

type Direction = (typeof directions)[number];

function DirectionColumn({
  direction,
  sizes,
  className,
}: {
  direction: Direction;
  sizes: string;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex w-full min-w-0 flex-col gap-5 lg:gap-3",
        direction.flexClassName,
        className,
      )}
    >
      <h3 className="hidden text-center text-lg font-bold text-gray-700 lg:block">
        {direction.label}
      </h3>
      <div className="flex flex-col gap-5">
        <figure className="relative">
          <a
            href={direction.image.fullSrc}
            data-pswp-width={direction.image.fullWidth}
            data-pswp-height={direction.image.fullHeight}
            aria-label={`View ${direction.image.alt}`}
            className="block overflow-hidden rounded-lg border border-gray-200 shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000 lg:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_1px_rgba(0,0,0,0.15)]"
          >
            <Image
              src={direction.image.src}
              alt={direction.image.alt}
              width={direction.image.width}
              height={direction.image.height}
              sizes={sizes}
              className="h-auto w-full"
            />
          </a>
          <figcaption className="absolute bottom-[calc(100%-8px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg border border-accent-1000 bg-white px-5 py-1 font-cursive text-2xl text-gray-1000 lg:hidden">
            {direction.label}
          </figcaption>
        </figure>
        <ul className="flex flex-col gap-3">
          {direction.notes.map((note) => (
            <li key={note} className="flex items-start gap-2">
              <span
                className="mt-1.5 size-2 shrink-0 rounded-full bg-accent-800"
                aria-hidden
              />
              <span className="text-lg text-gray-700">{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function CopyThatDesignDirection() {
  return (
    <section className="overflow-visible bg-white pb-16 lg:pb-20">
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
        <h2 className="text-3xl font-bold text-gray-1000 lg:text-4xl">
          Design direction
        </h2>
      </div>

      <div className={`${containerClassName} overflow-visible pt-16 lg:pt-12`}>
        <ImageLightboxGallery galleryId="copy-that-design-direction">
          <div className="flex flex-col gap-12 lg:flex-row lg:gap-6">
            <DirectionColumn
              direction={before}
              sizes="(max-width: 1023px) calc(100vw - 2.5rem), 18vw"
            />
            <div
              className="hidden w-px shrink-0 bg-gray-200 lg:block"
              aria-hidden
            />
            {iterations.map((direction) => (
              <DirectionColumn
                key={direction.id}
                direction={direction}
                sizes="(max-width: 1023px) calc(100vw - 2.5rem), 22vw"
              />
            ))}
          </div>
        </ImageLightboxGallery>
      </div>
    </section>
  );
}
