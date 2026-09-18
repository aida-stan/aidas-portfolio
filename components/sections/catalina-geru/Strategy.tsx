import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";
import { SectionSeparator } from "@/components/ui/SectionSeparator";
import { TiltChip } from "@/components/ui/TiltChip";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const userFlowImage = {
  src: "/images/catalina-geru/strategy/user-flow.png",
  fullSrc: "/images/catalina-geru/strategy/full/user-flow.png",
  alt: "Wedding rings user flow from landing page through browse or custom paths to order confirmation",
  width: 1652,
  height: 570,
  fullWidth: 2202,
  fullHeight: 760,
} as const;

const approaches = [
  {
    title: "Trust before conversion",
    detail: "users won’t buy if they don’t feel safe",
  },
  {
    title: "Guide, don’t overwhelm",
    detail: "reduce cognitive load with clear paths",
  },
  {
    title: "Design by intent, not category",
    detail: "different users need different journeys",
  },
  {
    title: "Show value, don’t claim it",
    detail: "use visuals and detail to justify price",
  },
  {
    title: "Match the real-world experience",
    detail: "bring the offline brand online",
  },
] as const;

const focusAreas = [
  {
    title: "Building trust",
    description: "for first-time visitors who had no prior exposure to the brand",
  },
  {
    title: "Clarifying the brand’s positioning",
    description: "so users immediately understand the value",
  },
  {
    title: "Structuring the user journey",
    description: "to reduce friction and guide users toward purchase",
  },
] as const;

const personas = [
  {
    name: "Maria",
    archetype: "The Self-Expressive Buyer",
    image: {
      src: "/images/catalina-geru/strategy/persona-1.png",
      alt: "Portrait of Maria, the self-expressive buyer persona",
      width: 640,
      height: 640,
    },
    paragraphs: [
      "She’s not just buying jewelry - she’s choosing something that reflects who she is. She’s drawn to pieces that feel unique, bold, and emotionally resonant.",
      "She prefers discovering brands organically rather than feeling sold to, and values authenticity over mass appeal.",
    ],
    desire:
      "Discover a piece of jewelry that feels uniquely hers. A reflection of her identity, not something mass-produced or commonly worn.",
  },
  {
    name: "Sofia",
    archetype: "The Intent-Driven Wedding Rings Buyer",
    image: {
      src: "/images/catalina-geru/strategy/persona-2.png",
      alt: "Portrait of Sofia, the intent-driven wedding rings buyer persona",
      width: 640,
      height: 640,
    },
    paragraphs: [
      "This is not a casual purchase, it’s symbolic. She is looking for something meaningful, lasting & deeply personal.",
      "She values craftsmanship and wants to be involved in the creation process, ensuring the final result reflects their story.",
    ],
    desire:
      "Acquire meaningful rings that symbolize their relationship, with full confidence that they are making the right choice for such an important, lasting purchase.",
  },
] as const;

function FocusCard({ title, description }: { title: string; description: string }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-accent-700 px-5 py-6 text-left lg:items-center lg:justify-center lg:p-8 lg:text-center">
      <h4 className="text-xl font-bold text-gray-800">{title}</h4>
      <p className="body-copy">{description}</p>
    </article>
  );
}

function ApproachItem({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
      <p className="text-xl font-bold text-gray-800 lg:shrink-0 lg:text-lg">{title}</p>
      <div className="flex items-center gap-2 lg:gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/catalina-geru/strategy/approach-arrow-mobile.svg"
          alt=""
          width={24}
          height={23}
          aria-hidden
          className="h-6 w-6 shrink-0 lg:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/catalina-geru/strategy/approach-arrow-desktop.svg"
          alt=""
          width={27}
          height={9}
          aria-hidden
          className="hidden h-[9px] w-[27px] shrink-0 lg:block"
        />
        <p className="body-copy">{detail}</p>
      </div>
    </div>
  );
}

function PersonaBlock({ persona, showDivider }: { persona: (typeof personas)[number]; showDivider?: boolean }) {
  return (
    <>
      {showDivider ? <hr className="w-full border-gray-200 lg:hidden" /> : null}
      <div className="flex w-full flex-col items-center gap-5 lg:flex-row lg:justify-center lg:gap-16">
        <Image
          src={persona.image.src}
          alt={persona.image.alt}
          width={persona.image.width}
          height={persona.image.height}
          sizes="(max-width: 1023px) 90vw, 320px"
          className="aspect-square w-full max-w-xs overflow-hidden rounded-full object-cover shadow-none lg:size-80 lg:max-w-none"
        />
        <div className="flex w-full flex-col gap-5 lg:max-w-[600px] lg:gap-6">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-4">
            <div className="flex items-center gap-2 lg:gap-4">
              <p className="text-2xl font-medium text-gray-1000">{persona.name}</p>
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full bg-gray-400"
              />
            </div>
            <p className="text-2xl font-bold text-accent-1000 lg:font-medium">{persona.archetype}</p>
          </div>
          <div className="flex flex-col gap-2 body-copy">
            {persona.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-lg font-bold text-gray-800">Desire</p>
            <p className="body-copy">{persona.desire}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export function CatalinaGeruStrategy() {
  return (
    <section id="strategy" className="bg-white pb-20 lg:pb-24">
      <div className="flex w-full items-center gap-1 bg-accent-50 px-5 py-5 lg:w-fit lg:gap-3 lg:rounded-r-2xl lg:py-6 lg:pr-12 lg:pl-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/catalina-geru/design-process/process-sparkle.svg"
          alt=""
          width={36}
          height={69}
          aria-hidden
          className="h-14 w-9 shrink-0 rotate-180 lg:h-[65px]"
        />
        <h2 className="title-band-short">Strategy</h2>
      </div>

      <div className={`flex flex-col gap-14 pt-8 lg:gap-24 lg:pt-8 ${containerClassName}`}>
        <div className="flex flex-col items-center gap-14 lg:gap-12">
          <div className="flex w-full flex-col gap-14 lg:max-w-[600px] lg:gap-12">
            <div className="flex flex-col gap-[18px] body-copy">
              <p>
                At this stage I brainstormed everything that needed to happen for this project to achieve its goals.
              </p>
              <p>
                I mapped out the customer personas and user journeys that I identified during research, and defined some
                key areas and approaches that I focused on.
              </p>
            </div>

            <div className="flex w-full flex-col gap-6 lg:gap-7">
              <h3 className="text-2xl font-bold text-accent-1000 lg:text-gray-800">How I approached the solution</h3>
              <div className="flex flex-col gap-8 lg:gap-7">
                {approaches.map((approach) => (
                  <ApproachItem
                    key={approach.title}
                    {...approach}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-6 lg:gap-7">
            <h3 className="text-2xl font-bold text-accent-1000 lg:text-gray-800">What I focused on</h3>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-5">
              {focusAreas.map((area) => (
                <FocusCard
                  key={area.title}
                  {...area}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-12 lg:gap-28">
          <div className="flex w-full flex-col items-center gap-12">
            <div className="flex w-full flex-col gap-6 lg:max-w-[600px]">
              <div className="flex items-center gap-2">
                <h3 className="text-3xl font-bold text-gray-1000">Personas</h3>
                <TiltChip className="shrink-0" maxRotateDeg={30}>
                  <Image
                    src="/images/catalina-geru/design-process/personas.png"
                    alt=""
                    width={64}
                    height={64}
                    aria-hidden
                    className="size-16"
                  />
                </TiltChip>
              </div>
              <div className="flex flex-col gap-4 body-copy">
                <p>
                  Before I started designing, I dived into the research and the existing behavioral &amp; purchase data
                  of our users.
                </p>
                <p>
                  I focused on identifying our{" "}
                  <span className="text-gray-800">
                    customer’s needs, expectations and pain points from a jewelry website.
                  </span>
                </p>
                <p>
                  I defined 2 customer archetypes, and mapped them to their respective{" "}
                  <span className="text-gray-800">jobs-to-be-done &amp; success metrics.</span>
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-12 lg:gap-14">
              {personas.map((persona, index) => (
                <PersonaBlock
                  key={persona.name}
                  persona={persona}
                  showDivider={index > 0}
                />
              ))}
            </div>
          </div>

          <SectionSeparator
            hideOnDesktop
            className="py-0 lg:py-0"
          />

          <div className="flex w-full flex-col items-center gap-4">
            <div className="flex w-full flex-col gap-3 lg:max-w-[600px]">
              <div className="flex items-center gap-2">
                <h3 className="text-3xl font-bold text-gray-1000">User flows</h3>
                <TiltChip className="shrink-0" maxRotateDeg={30}>
                  <Image
                    src="/images/catalina-geru/design-process/road.png"
                    alt=""
                    width={64}
                    height={64}
                    aria-hidden
                    className="size-16"
                  />
                </TiltChip>
              </div>
              <p className="body-copy">
                I created the user flows by mapping each persona to their user journey on the website, with their
                respective success metrics.
              </p>
            </div>

            <ImageLightboxGallery galleryId="catalina-geru-strategy-user-flow">
              <a
                href={userFlowImage.fullSrc}
                data-pswp-width={userFlowImage.fullWidth}
                data-pswp-height={userFlowImage.fullHeight}
                aria-label={`View ${userFlowImage.alt}`}
                className="block w-full overflow-hidden transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000">
                <Image
                  src={userFlowImage.src}
                  alt={userFlowImage.alt}
                  width={userFlowImage.width}
                  height={userFlowImage.height}
                  sizes="(max-width: 1023px) 100vw, 1120px"
                  className="h-auto max-h-40 w-full object-contain lg:max-h-none lg:object-cover"
                />
              </a>
            </ImageLightboxGallery>
          </div>
        </div>
      </div>
    </section>
  );
}
