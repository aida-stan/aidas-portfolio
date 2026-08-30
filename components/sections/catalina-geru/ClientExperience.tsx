import Image from "next/image";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-bold">{children}</span>;
}

export function CatalinaGeruClientExperience() {
  return (
    <section className="bg-accent-50 py-8 lg:py-12">
      <div className={containerClassName}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex shrink-0 flex-col gap-2 lg:max-w-sm">
            <p className="text-xl font-medium text-accent-900">Testimonial</p>
            <h2 className="text-4xl font-bold text-gray-1000">The client&apos;s experience</h2>
          </div>

          <div className="flex min-w-0 gap-5 lg:max-w-xl lg:gap-10">
            <div
              aria-hidden
              className="w-0.5 shrink-0 self-stretch rounded-full bg-accent-700"
            />

            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <div className="space-y-4 text-lg text-gray-800 lg:text-gray-700">
                <p>
                  &ldquo;I&apos;m really glad I chose to work with Aida on my online store. She
                  redesigned my entire ecommerce store for a better user experience and higher
                  conversions, while also managing a smooth and seamless migration to Shopify.
                </p>
                <p>
                  She was always careful to <Highlight>respect my brand vision</Highlight>, which
                  meant a lot to me. The new design is not only beautiful and{" "}
                  <Highlight>trust-inspiring</Highlight>, but also makes the purchasing process much
                  easier and <Highlight>more intuitive</Highlight>. After just one week, I already
                  noticed an <Highlight>upward trend in purchases</Highlight>.
                </p>
                <p>
                  Throughout the process, Aida communicated clearly, was{" "}
                  <Highlight>open to feedback</Highlight>, and{" "}
                  <Highlight>made the collaboration feel easy and natural</Highlight>.&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/catalina-geru/testimonial/catalina-geru.png"
                  alt="Cătălina Geru"
                  width={64}
                  height={64}
                  className="size-16 shrink-0 rounded-full object-cover"
                />
                <div className="flex flex-col gap-1">
                  <p className="text-base font-light text-gray-800 lg:text-gray-700">
                    Cătălina Geru
                  </p>
                  <p className="text-xl font-bold text-gray-900 lg:text-gray-800">Brand Owner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
