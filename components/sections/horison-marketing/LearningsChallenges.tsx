const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const takeaways = [
  {
    title: "The real workflow rarely lives in one place",
    body: "The founders understood the business at a high level, but many critical details were held by managers and specialists across different departments. I learned that designing complex internal tools requires piecing together knowledge from multiple sources before a reliable workflow can emerge.",
  },
  {
    title: "Alignment is part of the design work",
    body: "Different teams often had conflicting views about how processes should evolve. My role was not only to design the interface, but also to surface disagreements, clarify trade-offs, and help stakeholders converge on a shared direction.",
  },
  {
    title: "Different roles need different views of the same process",
    body: "Managers, specialists, and clients interacted with the same work but had different goals, permissions, and next steps. Designing one shared system required carefully deciding what each role should see and do without fragmenting the experience into separate products.",
  },
  {
    title: "A product can outgrow its original brief",
    body: "What began as a small operational tool developed into a business-critical platform with potential to become a standalone SaaS product. This reinforced the importance of looking beyond the immediate request and considering the broader product opportunity.",
  },
  {
    title: "Close collaboration with development improves the product",
    body: "Working alongside one Full-Stack Developer meant decisions could be discussed and tested quickly. I learned to involve development early, adapt designs around technical constraints, and treat implementation as part of the design process rather than a final handoff.",
  },
] as const;

export function HorisonMarketingLearningsChallenges() {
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
                  <p className="text-lg font-normal text-gray-800 lg:text-xl lg:text-gray-700">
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
