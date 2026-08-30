const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const requirements = [
  "validating the needs of external teams",
  "making workflows more configurable",
  "strengthening onboarding and permissions",
  "separating Horison-specific processes from reusable product foundations.",
] as const;

export function HorisonMarketingNextSteps() {
  return (
    <section className="bg-white pb-16 lg:pb-20">
      <div className={containerClassName}>
        <div className="flex flex-col gap-6 lg:mx-auto lg:max-w-[600px] lg:gap-8">
          <div className="flex flex-col lg:gap-2">
            <p className="text-xl font-medium text-accent-900">Further Improvements</p>
            <h2 className="text-4xl font-bold text-gray-1000">Next Steps</h2>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold text-gray-1000 lg:text-gray-800">
              From internal platform to commercial product
            </h3>

            <div className="flex flex-col gap-4 text-lg text-gray-700 lg:text-xl lg:text-gray-800">
              <p>
                The founders saw an opportunity to evolve the application
                beyond Horison&apos;s internal operations and turn it into a
                SaaS product for other Amazon agencies. Reaching that stage
                would have required:
              </p>

              <ul className="list-disc space-y-2 pl-6">
                {requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p>
                Further development was paused as business priorities shifted,
                but the product had already demonstrated its value internally
                and created a strong foundation for future commercialization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
