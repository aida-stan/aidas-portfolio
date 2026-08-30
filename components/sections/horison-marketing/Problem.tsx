import Image from "next/image";
import { cn } from "@/lib/utils";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const problems = [
  {
    label: "PROBLEM 1",
    title: "Impossible to scale",
    paragraphs: [
      "The complex Google Sheets the team were using had to be duplicated for every new client that they onboarded. This meant that every update to the system required updating every single Sheet for every single client, sometimes taking weeks to propagate.",
    ],
  },
  {
    label: "PROBLEM 2",
    title: "Client review was fragmented and confusing",
    paragraphs: [
      "Clients had to track multiple Google Sheets to review and approve the team's work. Even when the sheets were carefully structured, they remained difficult to navigate and required significant onboarding and ongoing guidance.",
    ],
  },
  {
    label: "PROBLEM 3",
    title: "No clear view of what needed attention",
    paragraphs: [
      "Users had no reliable way to see what they should work on next. Teams depended on external tools and manual messages to track progress, while every handoff required someone to notify the next person.",
      "When specialists completed work, they had to contact the client manually. When clients finished reviewing it, they were expected to notify the team, but this often did not happen. Tasks stalled between stages, creating avoidable delays and limiting the agency's capacity to take on more clients.",
    ],
  },
] as const;

export function HorisonMarketingProblem() {
  return (
    <section className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="overflow-visible bg-accent-50 py-6 lg:py-10">
        <div className={cn("relative overflow-visible", containerClassName)}>
          <h2 className="text-5xl font-bold text-gray-1000">Problem</h2>
          <Image
            src="/images/horison/problem/problem-arrow.svg"
            alt=""
            width={181}
            height={113}
            className="pointer-events-none absolute top-4 left-60 hidden w-44.5 max-w-none lg:block"
            aria-hidden
          />
        </div>
      </div>

      <div
        className={cn(
          "flex flex-col gap-12 pt-8 lg:gap-20 lg:pt-12",
          containerClassName,
        )}
      >
        <div className="mx-auto flex max-w-xl flex-col gap-3 text-lg text-gray-700 lg:gap-4 lg:text-xl">
          <p>
            Horison&apos;s operational workflows had evolved organically across
            departments, with key knowledge scattered among founders, managers,
            and specialists. There was no single source of truth, and different
            teams often had different ideas about how the process should work.
          </p>
          <p>
            My first challenge was not simply to redesign an existing workflow,
            but to uncover how the business actually operated, align competing
            needs, and translate them into one coherent system.
          </p>
        </div>

        <div className="mx-auto flex max-w-xl flex-col gap-12">
          {problems.map((problem) => (
            <div
              key={problem.label}
              className="flex flex-col gap-3 lg:gap-2"
            >
              <div className="flex flex-col gap-2">
                <p className="text-base font-medium text-accent-900">
                  {problem.label}
                </p>
                <h3 className="text-2xl font-bold text-gray-800">
                  {problem.title}
                </h3>
              </div>
              <div className="flex flex-col gap-4 text-lg text-gray-700 lg:text-xl">
                {problem.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
