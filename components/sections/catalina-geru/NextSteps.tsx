const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const nextSteps = [
  'Design "Complete the look" interactive suggestions section',
  "Redesign filters to accommodate more filtering options",
  "A/B test above the fold sections on Homepage to promote new collections",
  "Dedicated funnel for engagement rings",
  'Dedicated funnel for "Gifts under $100"',
] as const;

export function CatalinaGeruNextSteps() {
  return (
    <section className="bg-white pb-20 lg:py-10">
      <div className={containerClassName}>
        <div className="flex flex-col gap-6 lg:mx-auto lg:max-w-[600px] lg:gap-8">
          <div className="flex flex-col lg:gap-2">
            <p className="text-xl font-medium text-accent-900">Further Improvements</p>
            <h2 className="text-4xl font-bold text-gray-1000">Next Steps</h2>
          </div>

          <ul className="list-disc space-y-2 pl-6 text-lg text-gray-800 lg:text-gray-700">
            {nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
