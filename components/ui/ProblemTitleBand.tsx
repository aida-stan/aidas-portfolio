import Image from "next/image";

export function ProblemTitleBand() {
  return (
    <div className="overflow-visible bg-accent-50 py-6 lg:py-10">
      <div className="relative mx-auto w-full max-w-xl overflow-visible px-5 lg:max-w-6xl lg:px-10">
        <h2 className="title-band-full">Problem</h2>
        <Image
          src="/images/problem-arrow.svg"
          alt=""
          width={181}
          height={113}
          className="pointer-events-none absolute top-4 left-60 hidden w-44.5 max-w-none lg:block"
          aria-hidden
        />
      </div>
    </div>
  );
}
