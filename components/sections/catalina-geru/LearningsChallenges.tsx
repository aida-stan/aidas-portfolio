const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const takeaways = [
  {
    title: "Simplicity is strength",
    body: "It’s easy to get pulled toward trendy or overly clever design. This project reminded me to stay focused on the “why”: understand the user, identify the real problem, and design the simplest solution that solves it well.",
  },
  {
    title: "Clear communication keeps the project moving",
    body: "This project reinforced that clear, frequent communication is better than making assumptions. It helped align the design and content, clarify priorities, and keep the work focused on what mattered most.",
  },
  {
    title: "Seek out feedback early and continually",
    body: "One of the biggest lessons from this project was not to wait until a solution feels “finished” before showing it to others. Early feedback from stakeholders and users helped uncover weak spots sooner, while changes were still easy to make.",
  },
  {
    title: "AI can fast track the ideation",
    body: "This project showed me how AI can be a valuable support tool during the early stages of design. It helped me explore multiple directions quickly, generate content variations, and challenge my first ideas. However, the key learning was that AI is most useful as a thought partner, when guided by human judgment, user needs, and a clear design goal, not a decision-maker.",
  },
] as const;

export function CatalinaGeruLearningsChallenges() {
  return (
    <section className="bg-white pb-20 lg:pt-10">
      <div className={containerClassName}>
        <div className="flex flex-col gap-5 lg:mx-auto lg:max-w-[600px] lg:gap-8">
          <div className="flex flex-col lg:gap-2">
            <p className="text-xl font-medium text-accent-900">Takeaways</p>
            <h2 className="text-4xl font-bold text-gray-1000">Learnings & Challenges</h2>
          </div>

          <ol className="list-decimal space-y-8 pl-9 text-2xl font-bold text-gray-1000 lg:pl-[30px] lg:text-gray-800">
            {takeaways.map((takeaway) => (
              <li key={takeaway.title}>
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-bold">{takeaway.title}</h3>
                  <p className="text-lg font-normal text-gray-800 lg:text-gray-700">
                    {takeaway.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
