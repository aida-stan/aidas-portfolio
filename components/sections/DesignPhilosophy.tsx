import Image from "next/image";
import { TitleUnderline } from "@/components/ui/icons/TitleUnderline";
import { TiltChip } from "@/components/ui/TiltChip";

const principles = [
  {
    icon: "/images/philosophy/hourglass.svg",
    title: "Better 80% now than 100% never",
    paragraphs: [
      "Perfection freezes progress. I focus on meaningful outcomes over flawless deliverables.",
      "The goal is not to craft the perfect strategy, wireframe, or prototype from the start, but to create something strong enough to test, learn from, and improve before opportunity slips away.",
    ],
  },
  {
    icon: "/images/philosophy/speech-bubble.svg",
    title: "Context cures chaos",
    paragraphs: [
      "I believe clear communication is what turns scattered insights, expectations, constraints, and ideas into shared direction. When teams are aligned, they move faster, trust each other more, and create better work.",
      "I also strongly believe that treating everyone with kindness & respect makes the world a better place.",
    ],
  },
  {
    icon: "/images/philosophy/compass.svg",
    title: "Feedback is gold",
    paragraphs: [
      "Humans have blind spots. AI has blind spots in a shiny metal jacket. Feedback is the outside force that keeps design grounded & useful.",
      "When invited early & continuously, it helps us challenge assumptions, reduce bias, and build experiences that work beyond our own perspective.",
      "Embrace challenges and be 1% better everyday.",
    ],
  },
  {
    icon: "/images/philosophy/scales.svg",
    title: "Design is decision-making",
    paragraphs: [
      "I believe good design means understanding the problem, asking why, weighing trade-offs, and making intentional choices that serve both the users and the business. A beautiful interface matters, but only when it supports a clear purpose.",
      "And sometimes, strong design also asks for a bit of courage: the intuition to challenge the expected and add the spark that makes an experience memorable.",
    ],
  },
] as const;

export function DesignPhilosophy() {
  return (
    <section className="bg-gray-50 py-12 lg:py-25">
      <div className="mx-auto w-full max-w-xl px-4 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col items-center gap-8 lg:gap-20">
          <div className="flex flex-col items-center">
            <h2 className="text-center text-4xl font-bold text-gray-1000">
              My Design Philosophy
            </h2>
            <TitleUnderline className="mt-1 hidden h-2.5 w-full max-w-sm lg:block" />
          </div>

          <ul className="mx-auto flex w-full max-w-xl flex-col gap-10 lg:gap-14">
            {principles.map((principle) => (
              <li key={principle.title} className="flex items-start gap-2.5 lg:gap-3">
                <TiltChip className="shrink-0" maxRotateDeg={30}>
                  <Image
                    src={principle.icon}
                    alt=""
                    width={110}
                    height={110}
                    aria-hidden
                    className="size-10 lg:size-14"
                  />
                </TiltChip>
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <h3 className="text-3xl font-bold text-gray-1000">{principle.title}</h3>
                  <div className="flex flex-col gap-3 text-lg text-gray-700">
                    {principle.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
