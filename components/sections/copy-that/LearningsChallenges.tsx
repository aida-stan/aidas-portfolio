const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const takeaways = [
  {
    title: "Prioritize what matters most",
    body: [
      "I am very proud of the way this project turned out, especially given its short timeline. It brings me back to Parkinson’s Law, which states that the time required to complete a task will take as much time as allowed.",
      "While research and testing are important, not every project can follow the full classic UX process. In this case, the business context required a leaner approach, so I focused on the decisions most likely to improve clarity, trust, and conversion within the available time.",
    ],
  },
  {
    title: "Clear communication reduces friction",
    body: [
      "On a fast project, especially across time zones, communication becomes part of the design process. I learned to make each message as clear and actionable as possible by including context, reasoning, and specific questions.",
      "This helped reduce back-and-forth, speed up decisions, and keep the work aligned without needing long feedback cycles.",
    ],
  },
  {
    title: "AI for asset generation",
    body: [
      "Because the timeline was extremely limited, I used AI to explore and generate supporting visual assets faster. This allowed me to spend more time on structure, hierarchy, UX decisions, and conversion-focused improvements instead of building every asset manually from scratch.",
      "The main lesson was that AI can speed up execution, but it still needs strong creative direction. The final decisions still depended on human judgment: choosing what fit the brand, refining the output, and making sure each asset served a clear purpose on the page.",
    ],
  },
] as const;

export function CopyThatLearningsChallenges() {
  return (
    <section className="bg-white pb-16 lg:pb-20">
      <div className={containerClassName}>
        <div className="flex flex-col gap-5 lg:mx-auto lg:max-w-[600px] lg:gap-8">
          <div className="flex flex-col lg:gap-2">
            <p className="text-xl font-medium text-accent-900">Takeaways</p>
            <h2 className="text-4xl font-bold text-gray-1000">
              Learnings & Challenges
            </h2>
          </div>

          <ol className="list-decimal space-y-8 pl-9 text-2xl font-bold text-gray-1000 lg:pl-[30px] lg:text-gray-800">
            {takeaways.map((takeaway) => (
              <li key={takeaway.title}>
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-bold">{takeaway.title}</h3>
                  <div className="flex flex-col gap-2 text-lg font-normal text-gray-800 lg:gap-4 lg:text-xl lg:text-gray-700">
                    {takeaway.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
