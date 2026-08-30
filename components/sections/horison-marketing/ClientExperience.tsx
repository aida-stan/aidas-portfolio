import Image from "next/image";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-bold">{children}</span>;
}

export function HorisonMarketingClientExperience() {
  return (
    <section className="bg-accent-50 py-8 lg:py-12">
      <div className={containerClassName}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex shrink-0 flex-col gap-2 lg:max-w-sm">
            <p className="text-xl font-medium text-accent-900">Testimonial</p>
            <h2 className="text-4xl font-bold text-gray-1000">The client&apos;s experience</h2>
          </div>

          <div className="flex min-w-0 gap-5 lg:max-w-xl lg:gap-8">
            <div
              aria-hidden
              className="w-0.5 shrink-0 self-stretch rounded-full bg-accent-700"
            />

            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <p className="text-lg text-gray-800 lg:text-xl">
                &ldquo;Aida brought a level of <Highlight>thoughtfulness</Highlight>
                {" "}
                to our product that we hadn&apos;t had before. She took the time to really{" "}
                <Highlight>understand</Highlight>
                {" "}
                what we were building and who we were building it for, and that showed in everything
                she delivered. Her recommendations were{" "}
                <Highlight>grounded in real user needs</Highlight>
                {" "}
                and made immediate sense to our team. She&apos;s the kind of designer who makes the
                work better without making the process harder.&rdquo;
              </p>

              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/horison/testimonial/Bianca.jpg"
                  alt="Bianca, Chief Creative Officer"
                  width={64}
                  height={64}
                  className="size-16 shrink-0 rounded-full object-cover"
                />
                <div className="flex flex-col gap-1">
                  <p className="text-lg font-light text-gray-800 lg:text-xl">Bianca</p>
                  <p className="text-xl font-bold text-gray-800 lg:text-2xl">
                    Chief Creative Officer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
