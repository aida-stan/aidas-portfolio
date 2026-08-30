const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const goals = [
  {
    label: "GOAL 1",
    title: "Improve clarity",
    description:
      "Make the product, audience, value proposition, and next step immediately understandable.",
  },
  {
    label: "GOAL 2",
    title: "Improve hierarchy & flow",
    description: "Turn dense information into a guided page journey.",
  },
  {
    label: "GOAL 3",
    title: "Improve perceived value",
    description:
      "Use layout, visuals, sectioning, and supporting assets to make the products feel more complete, useful, and worth purchasing.",
  },
] as const;

function GoalCard({
  label,
  title,
  description,
}: (typeof goals)[number]) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-accent-700 bg-white px-5 py-6 lg:gap-4 lg:p-8">
      <div className="flex flex-col gap-1">
        <p className="text-base font-medium text-accent-900">{label}</p>
        <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
      </div>
      <p className="text-lg text-gray-700 lg:text-xl">{description}</p>
    </article>
  );
}

export function CopyThatGoals() {
  return (
    <section className="bg-white pb-16 lg:pb-20">
      <div className="bg-accent-50 py-6 lg:py-10">
        <div className={containerClassName}>
          <h2 className="text-5xl font-bold text-gray-1000">Goals</h2>
        </div>
      </div>

      <div className={`flex flex-col gap-8 pt-8 lg:gap-12 lg:pt-12 ${containerClassName}`}>
        <div className="mx-auto flex max-w-xl flex-col gap-4 text-lg text-gray-700 lg:text-xl">
          <p>My goal was not to reinvent the brand or over-design the pages.</p>
          <p>
            In a 16-hour sprint, the priority was to{" "}
            <span className="font-bold">
              make the offer easier to understand, easier to trust, and easier to
              act on.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {goals.map((goal) => (
            <GoalCard key={goal.label} {...goal} />
          ))}
        </div>
      </div>
    </section>
  );
}
