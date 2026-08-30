import type { ReactNode } from "react";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const paragraphs = [
  "I would validate the redesigned pages through analytics, heatmaps, and A/B testing.",
  "I would start by testing whether adding an FAQ section improves conversion, especially for users who need more reassurance before purchasing.",
  "I would also track:",
] as const;

const trackItems: ReactNode[] = [
  <>
    <span className="font-bold">Conversion rate</span> from page visit to completed checkout
  </>,
  <>
    <span className="font-bold">CTA click-through rate</span> by section, to see which parts
    of the page create the most intent
  </>,
  <>
    Purchase form interaction vs. completed purchases{" "}
    <span className="italic">
      (<span className="font-bold">drop-off</span>)
    </span>
  </>,
  <>
    <span className="font-bold">Scroll depth</span> and{" "}
    <span className="font-bold">section engagement</span>, to understand whether users reach
    key value, bonus, testimonial, and guarantee sections
  </>,
  <span className="font-bold">Mobile vs. desktop performance</span>,
  <>
    <span className="font-bold">Heatmaps & session recordings</span>, to spot friction,
    confusion, or ignored content
  </>,
];

export function CopyThatNextSteps() {
  return (
    <section className="bg-white pb-16 lg:pb-20">
      <div className={containerClassName}>
        <div className="flex flex-col gap-6 lg:mx-auto lg:max-w-[600px] lg:gap-8">
          <div className="flex flex-col lg:gap-2">
            <p className="text-xl font-medium text-accent-900">Further Improvements</p>
            <h2 className="text-4xl font-bold text-gray-1000">Next Steps</h2>
          </div>

          <div className="flex flex-col gap-4 text-lg text-gray-700 lg:text-xl">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <ul className="list-disc space-y-2 pl-6">
              {trackItems.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
