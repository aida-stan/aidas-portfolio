import Image from "next/image";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const libraries = [
  {
    name: "Material UI",
    description:
      "Provided a consistent component foundation that accelerated interaction design, prototyping, and implementation, leaving more time to focus on complex workflows.",
    logo: {
      src: "/images/horison/ui-libraries-and-frameworks/material-ui_logo.png",
      width: 540,
      height: 172,
      className: "h-[86px] w-[270px]",
    },
  },
  {
    name: "Tailwind CSS",
    description:
      "Provided shared rules for spacing, color, typography, and responsive behavior, helping us make faster decisions and maintain consistency as the platform grew.",
    logo: {
      src: "/images/horison/ui-libraries-and-frameworks/tailwind-css_logo.png",
      width: 540,
      height: 120,
      className: "h-[60px] w-[270px]",
    },
  },
] as const;

function LibraryCard({
  name,
  description,
  logo,
}: (typeof libraries)[number]) {
  return (
    <article className="flex flex-col items-center gap-5 rounded-2xl border border-accent-700 bg-white p-8 lg:flex-row">
      <Image
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        aria-hidden
        className={`${logo.className} shrink-0 object-contain lg:order-last`}
      />
      <div className="flex w-full min-w-0 flex-1 flex-col gap-3">
        <h3 className="text-xl font-bold text-gray-800">{name}</h3>
        <p className="text-xl text-gray-700">{description}</p>
      </div>
    </article>
  );
}

export function HorisonMarketingUiLibrariesAndFrameworks() {
  return (
    <section className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="flex w-full items-center gap-3 bg-accent-50 px-5 py-5 lg:w-fit lg:rounded-r-2xl lg:py-6 lg:pr-12 lg:pl-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/horison/ui-libraries-and-frameworks/2-row-title-detail_icon.svg"
          alt=""
          width={36}
          height={74}
          aria-hidden
          className="h-18 w-9 shrink-0 lg:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/horison/ui-libraries-and-frameworks/title-detail_icon.svg"
          alt=""
          width={36}
          height={67}
          aria-hidden
          className="hidden h-16.25 w-9 shrink-0 lg:block"
        />
        <h2 className="text-3xl font-bold text-gray-1000 lg:text-4xl">
          UI libraries & frameworks
        </h2>
      </div>

      <div className={`${containerClassName} pt-8 lg:pt-12`}>
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
          {libraries.map((library) => (
            <LibraryCard key={library.name} {...library} />
          ))}
        </div>
      </div>
    </section>
  );
}
