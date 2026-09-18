import type { ReactNode } from "react";
import { TiltChip } from "@/components/ui/TiltChip";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

type ResearchCardProps = {
  title: string;
  children: ReactNode;
};

function ResearchCard({ title, children }: ResearchCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-accent-700 bg-white px-6 py-8 lg:gap-5 lg:p-10">
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      <div className="flex flex-col gap-5 body-copy">{children}</div>
    </article>
  );
}

type FindingQuoteProps = {
  children: ReactNode;
  decorationSrc: string;
  decorationWidth: number;
  decorationHeight: number;
  decorationClassName: string;
};

function FindingQuote({
  children,
  decorationSrc,
  decorationWidth,
  decorationHeight,
  decorationClassName,
}: FindingQuoteProps) {
  return (
    <div className="relative w-full">
      <div className="rounded-2xl bg-accent-50 py-6 pr-5 pl-8 shadow-elevation-2 lg:py-5 lg:pr-8">
        <div className="flex gap-6">
          <div aria-hidden className="w-1 shrink-0 self-stretch rounded-full bg-accent-800" />
          <blockquote>
            <p className="font-cursive text-[28px] text-gray-800 lg:text-2xl">{children}</p>
          </blockquote>
        </div>
      </div>
      <TiltChip
        className={decorationClassName}
        maxRotateDeg={30}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={decorationSrc}
          alt=""
          width={decorationWidth}
          height={decorationHeight}
          aria-hidden
          className="size-full"
        />
      </TiltChip>
    </div>
  );
}

type FindingBlockProps = {
  title: string;
  quote: ReactNode;
  decorationSrc: string;
  decorationWidth: number;
  decorationHeight: number;
  decorationClassName: string;
  children: ReactNode;
};

function FindingBlock({
  title,
  quote,
  decorationSrc,
  decorationWidth,
  decorationHeight,
  decorationClassName,
  children,
}: FindingBlockProps) {
  return (
    <div className="flex flex-col-reverse gap-7 lg:flex-col lg:gap-10">
      <FindingQuote
        decorationSrc={decorationSrc}
        decorationWidth={decorationWidth}
        decorationHeight={decorationHeight}
        decorationClassName={decorationClassName}>
        {quote}
      </FindingQuote>

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/catalina-geru/research-process/finding-arrow.svg"
            alt=""
            width={28}
            height={13}
            aria-hidden
            className="h-[13px] w-7 shrink-0 lg:h-[9px] lg:w-5"
          />
          <h4 className="text-xl font-bold text-accent-1000 lg:text-gray-800">{title}</h4>
        </div>
        <div className="flex flex-col gap-4 body-copy">{children}</div>
      </div>
    </div>
  );
}

function BulletList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}

export function CatalinaGeruResearchProcess() {
  return (
    <section id="research" className="bg-white pb-20 lg:pb-24">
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
        <h2 className="title-band-short">Research process</h2>
      </div>

      <div className={`flex flex-col gap-16 pt-8 lg:gap-12 lg:pt-12 ${containerClassName}`}>
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-3">
          <ResearchCard title="User Research">
            <div className="flex flex-col gap-2">
              <p>Understood how customers evaluate jewelry brands online.</p>
              <BulletList>
                <li>
                  <span className="font-bold">15+ user interviews</span>
                </li>
                <li>review analysis</li>
                <li>social media monitoring</li>
              </BulletList>
            </div>
          </ResearchCard>

          <ResearchCard title="Market Research">
            <p>
              Analyzed the <span className="font-bold">jewelry market</span> to understand positioning across slow &amp;
              fast fashion, mid-range &amp; luxury segments.
            </p>
            <div className="flex flex-col gap-2">
              <p>This helped identify:</p>
              <BulletList>
                <li>where Catalina Geru fits</li>
                <li>
                  <span className="font-bold">user expectations</span> at this price point
                </li>
                <li>signals needed to justify perceived value</li>
              </BulletList>
            </div>
          </ResearchCard>

          <ResearchCard title="Competitor Research">
            <div className="flex flex-col gap-2">
              <p>Reviewed direct and indirect competitors to evaluate how they:</p>
              <BulletList>
                <li>communicate trust</li>
                <li>present their products</li>
                <li>structure their buying experience</li>
              </BulletList>
            </div>
            <p>
              Identified <span className="font-bold">patterns</span> in high-performing flows.
            </p>
          </ResearchCard>
        </div>

        <div className="flex flex-col gap-7 lg:gap-6">
          <h3 className="text-2xl font-bold text-gray-800">A few key findings</h3>

          <div className="flex flex-col gap-16 lg:grid lg:grid-cols-2 lg:gap-16">
            <FindingBlock
              title="Customer Expectations"
              quote="“ I want to feel like there’s a real person behind the brand, not just a store trying to sell me something.”"
              decorationSrc="/images/catalina-geru/design-process/eyes.png"
              decorationWidth={64}
              decorationHeight={64}
              decorationClassName="absolute -top-8 right-6 size-16 max-w-none lg:top-auto lg:-bottom-8 lg:right-8">
              <p>Customers rely heavily on trust signals when purchasing jewelry online. They mainly look for:</p>
              <BulletList>
                <li>
                  detailed <span className="font-bold text-gray-800">product visuals</span> (multiple angles, worn
                  photos)
                </li>
                <li>
                  transparent information about <span className="font-bold text-gray-800">materials</span> and
                  craftsmanship
                </li>
                <li>
                  a strong <span className="font-bold text-gray-800">brand presence</span> that feels authentic and
                  active
                </li>
                <li>
                  <span className="font-bold text-gray-800">real reviews</span>,{" "}
                  <span className="font-bold text-gray-800">clear return policies</span>
                </li>
                <li>
                  visible <span className="font-bold text-gray-800">contact details</span>
                </li>
                <li>
                  <span className="font-bold text-gray-800">consistent storytelling</span> across website and social
                  media
                </li>
              </BulletList>
            </FindingBlock>

            <FindingBlock
              title="Pain points"
              quote="“ If I can’t clearly see what I’m buying or understand what it’s made of, I just don’t trust it.”"
              decorationSrc="/images/catalina-geru/design-process/heart.png"
              decorationWidth={64}
              decorationHeight={64}
              decorationClassName="absolute -top-8 right-6 size-16 max-w-none lg:top-auto lg:-bottom-8 lg:right-8">
              <BulletList>
                <li>
                  Customers struggled to verify whether jewelry is{" "}
                  <span className="font-bold text-gray-800">truly handmade</span> or just marketed as such, leading to
                  skepticism and hesitation.
                </li>
                <li>
                  A <span className="font-bold text-gray-800">lack of detailed product information</span>,{" "}
                  <span className="font-bold text-gray-800">inconsistent visuals</span>, or overly polished imagery
                  further reduced trust.
                </li>
                <li>
                  Customers had concerns around product quality,{" "}
                  <span className="font-bold text-gray-800">unexpected costs</span>, and{" "}
                  <span className="font-bold text-gray-800">unreliable delivery</span>. When these uncertainties stack,
                  users delay or abandon the purchase altogether.
                </li>
              </BulletList>
            </FindingBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
