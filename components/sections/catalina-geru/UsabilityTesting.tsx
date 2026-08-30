"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { UsabilityTestingCollage } from "@/components/sections/catalina-geru/UsabilityTestingCollage";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const sampleQuestions = [
  "Say you wanted to learn more about the custom process. How would you proceed?",
  "You are a returning customer and you only want to see the new pieces. What are the steps you would take?",
  "You want to find out more about ring sizes. How would you proceed?",
  "Walk me through what you are seeing on the screen.",
] as const;

const findings = [
  "Unlinked secondary CTA",
  "Filters design can be improved - some jewelry categories (rings and bracelets) have more filters than the rest and makes the current design not pixel perfect",
  "Users generally preferred sliding cart versus separate cart page",
  "A sticky WhatsApp contact button increases trust in the brand and facilitates conversions",
] as const;

function BulletList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6 text-lg text-gray-800 lg:text-gray-700">{children}</ul>;
}

export function CatalinaGeruUsabilityTesting() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className="bg-white pb-16 lg:pb-24">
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
        <h2 className="text-3xl font-bold text-gray-1000 lg:text-4xl">Usability Testing</h2>
      </div>

      <div className={`pt-8 lg:pt-12 ${containerClassName}`}>
        <div
          ref={trackRef}
          className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <div className="flex w-full flex-col gap-12 lg:max-w-[600px] lg:gap-12">
            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-bold text-gray-1000 lg:text-3xl">Lo-fi prototypes</h3>
              <p className="text-lg text-gray-800 lg:text-gray-700">
                I tested the low-fidelity prototypes with the stakeholders weekly to get feedback on the functionality,
                content, and interactivity of the product.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-bold text-gray-1000 lg:text-3xl">Moderated user testing</h3>
                <p className="text-lg text-gray-800 lg:text-gray-700">
                  Tested the prototypes with <span className="font-bold">16 people</span>. More than half of the testing
                  was done remotely, while the rest was in-person. While the sample size was small, the participants
                  were selected to match the real customers of the brand.
                </p>
              </div>

              <div className="flex flex-col gap-8 lg:pl-12">
                <div className="flex flex-col gap-3">
                  <h4 className="text-xl font-bold text-accent-1000 lg:text-gray-800">
                    Sample questions asked during user interviews:
                  </h4>
                  <BulletList>
                    {sampleQuestions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </BulletList>
                </div>

                <div className="flex flex-col gap-3">
                  <h4 className="text-xl font-bold text-accent-1000 lg:text-gray-800">A few findings:</h4>
                  <BulletList>
                    {findings.map((finding) => (
                      <li key={finding}>{finding}</li>
                    ))}
                  </BulletList>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full shrink-0 lg:sticky lg:top-(--header-height) lg:w-[478px]">
            <UsabilityTestingCollage trackRef={trackRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
