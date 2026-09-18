const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

export function CatalinaGeruImplementation() {
  return (
    <section id="implementation" className="bg-white">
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
        <h2 className="title-band-short">Implementation</h2>
      </div>

      <div className={`pt-8 lg:flex lg:justify-center lg:pt-12 ${containerClassName}`}>
        <div className="flex flex-col gap-4 body-copy lg:max-w-[600px]">
          <p>
            Partnered closely with a developer to ensure smooth implementation, aligning design
            decisions with technical constraints and opportunities from the start
          </p>
          <p>
            Built a scalable{" "}
            <span className="font-bold">design system and a reusable components gallery</span>,
            significantly reducing development time and ensuring consistency across the experience
          </p>
          <p>
            Structured Figma components (auto layout) to translate effectively into code via
            AI-assisted tools (Cursor, Claude), enabling faster and more reliable implementation
          </p>
        </div>
      </div>

      <div className="flex justify-center py-12 lg:py-16" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/catalina-geru/refinement/separator.svg"
          alt=""
          width={408}
          height={56}
          className="h-14 w-[232px] lg:w-[408px]"
        />
      </div>
    </section>
  );
}
