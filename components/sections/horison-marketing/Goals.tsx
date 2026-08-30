const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const goals = [
  {
    label: "GOAL 1",
    title: "Make the system scalable",
    description:
      "Design a workflow that makes it easier to onboard new clients and update processes centrally, without duplicating or manually maintaining separate systems for every account.",
  },
  {
    label: "GOAL 2",
    title: "Improve team productivity",
    description:
      "Turn the requirements from the existing Google Sheets and the new AI-assisted workflows into clear, repeatable processes that reduce manual work and help teams move faster.",
  },
  {
    label: "GOAL 3",
    title: "Improve the client experience",
    description:
      "Create a polished client-facing experience that makes reviewing faster, reduces confusion, and reinforces the value of Horison's service.",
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

export function HorisonMarketingGoals() {
  return (
    <section className="bg-white pb-16 lg:pb-20">
      <div className="bg-accent-50 py-6 lg:py-10">
        <div className={containerClassName}>
          <h2 className="text-5xl font-bold text-gray-1000">Goals</h2>
        </div>
      </div>

      <div className={`${containerClassName} pt-8 lg:pt-12`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {goals.map((goal) => (
            <GoalCard key={goal.label} {...goal} />
          ))}
        </div>
      </div>
    </section>
  );
}
