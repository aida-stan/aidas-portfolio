import Image from "next/image";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-bold">{children}</span>;
}

export function CopyThatClientExperience() {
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
                &ldquo;Thank you again for all the hard work on this - it really shows. We&apos;re
                especially impressed with the assets you created. You clearly put a lot of thought
                into both the <Highlight>design and usability</Highlight> side of things, and
                we&apos;re excited to keep building together.&rdquo;
              </p>

              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/copy-that/testimonial/testimonial-author.png"
                  alt="Nicole, Operations Director"
                  width={64}
                  height={64}
                  className="size-16 shrink-0 rounded-full object-cover"
                />
                <div className="flex flex-col gap-1">
                  <p className="text-lg font-light text-gray-800 lg:text-xl">Nicole</p>
                  <p className="text-xl font-bold text-gray-800 lg:text-2xl">
                    Operations Director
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
