const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

type Principle = {
  title: string;
  icon: string;
  body: React.ReactNode;
};

const principles: Principle[] = [
  {
    title: "Visual Anchors & Visual Hierarchy",
    icon: "/images/copy-that/design-principles-i-used/anchor.svg",
    body: "Elements used to guide user’s eyes",
  },
  {
    title: "Social Proof",
    icon: "/images/copy-that/design-principles-i-used/user-star.svg",
    body: (
      <ul className="list-disc space-y-2 pl-8">
        <li>Testimonials section</li>
        <li>Short review on the checkout form</li>
        <li>
          “We’ve helped over 4,000 copywriters start & grow a successful career”
        </li>
      </ul>
    ),
  },
  {
    title: "Group Attractiveness Effect",
    icon: "/images/copy-that/design-principles-i-used/group.svg",
    body: "Individual items seem more attractive when presented in a group",
  },
  {
    title: "Picture Superiority Effect",
    icon: "/images/copy-that/design-principles-i-used/images.svg",
    body: "People remember pictures better than words",
  },
  {
    title: "Risk Reversal",
    icon: "/images/copy-that/design-principles-i-used/shield-check.svg",
    body: (
      <>
        <p>Loss Aversion & Trust Signaling</p>
        <p>
          People fear losing money more than they enjoy gaining equivalent
          value. A refund promise softens that fear.
        </p>
      </>
    ),
  },
  {
    title: "Scarcity",
    icon: "/images/copy-that/design-principles-i-used/siren.svg",
    body: "“We’ve only got a few slots open and they fill up on a first-come first-served basis”",
  },
];

const nudge: Principle = {
  title: "Nudge",
  icon: "/images/copy-that/design-principles-i-used/goal.svg",
  body: "Small visual cues encourage users to make certain decisions",
};

function PrincipleCard({ title, icon, body }: Principle) {
  return (
    <article className="flex h-full w-full flex-col gap-4 rounded-2xl border border-accent-700 bg-white px-6 py-8 lg:gap-3 lg:p-8">
      <div className="flex items-start gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={icon}
          alt=""
          width={24}
          height={24}
          aria-hidden
          className="size-6 shrink-0"
        />
        <h3 className="min-w-0 flex-1 text-xl font-bold text-gray-800">
          {title}
        </h3>
      </div>
      <div className="flex flex-col gap-2 text-lg text-gray-700 lg:text-xl">
        {typeof body === "string" ? <p>{body}</p> : body}
      </div>
    </article>
  );
}

export function CopyThatDesignPrinciples() {
  return (
    <section className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="flex w-full items-center gap-1 bg-accent-50 px-5 py-5 lg:w-fit lg:gap-3 lg:rounded-r-2xl lg:py-6 lg:pr-12 lg:pl-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/copy-that/design-process/process-sparkle.svg"
          alt=""
          width={36}
          height={69}
          aria-hidden
          className="h-14 w-9 shrink-0 rotate-180 lg:h-16.25"
        />
        <h2 className="text-3xl font-bold text-gray-1000 lg:text-4xl">
          Design principles I used
        </h2>
      </div>

      <div className={`${containerClassName} pt-8 lg:pt-12`}>
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 lg:gap-5">
          <div className="grid w-full grid-cols-1 gap-6 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-[auto_auto_auto] lg:gap-5">
            {principles.map((principle) => (
              <PrincipleCard key={principle.title} {...principle} />
            ))}
          </div>
          <div className="w-full lg:w-[calc((100%-1.25rem)/2)]">
            <PrincipleCard {...nudge} />
          </div>
        </div>
      </div>
    </section>
  );
}
