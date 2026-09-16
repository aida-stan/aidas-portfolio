import { Check } from "@/components/ui/icons/Check";
import { Minus } from "@/components/ui/icons/Minus";
import { TiltChip } from "@/components/ui/TiltChip";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const prioritizedItems = [
  "Above-the-fold clarity",
  "Strong offer hierarchy",
  "Better section flow",
  "Visual support for key ideas",
  "Responsive behavior",
  "CTA visibility",
  "Trust-building elements",
  "Reducing cognitive load",
] as const;

const deprioritizedItems = [
  "Full brand system exploration",
  "Extensive user research",
  "A/B testing",
  "Complex animations",
  "Overly custom interactions",
  "Deep illustration style exploration",
] as const;

function PriorityCard({
  title,
  items,
  stamp,
  stampClassName,
  variant,
}: {
  title: string;
  items: readonly string[];
  stamp: { src: string; width: number; height: number };
  stampClassName: string;
  variant: "prioritized" | "deprioritized";
}) {
  const ItemIcon = variant === "prioritized" ? Check : Minus;
  const itemIconClassName =
    variant === "prioritized"
      ? "size-4 shrink-0 text-success"
      : "size-4 shrink-0 text-error";

  return (
    <article className="relative flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl border border-accent-700 bg-white px-8 py-12 lg:p-12">
      <TiltChip className={stampClassName} maxRotateDeg={30}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={stamp.src}
          alt=""
          width={stamp.width}
          height={stamp.height}
          aria-hidden
          className="size-full"
        />
      </TiltChip>
      <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <ItemIcon className={itemIconClassName} />
            <span className="body-copy">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function CopyThatWhatIPrioritized() {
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
        <h2 className="title-band-short">
          What I prioritized
        </h2>
      </div>

      <div
        className={`flex flex-col gap-8 pt-8 lg:gap-12 lg:pt-12 ${containerClassName}`}
      >
        <p className="mx-auto max-w-xl body-copy">
          With only 16 hours available, I had to be selective. I focused on the
          decisions most likely to improve{" "}
          <span className="font-bold">comprehension and conversion</span>, rather
          than spending time on lower-impact polish.
        </p>

        <div className="flex flex-col items-center gap-12 overflow-visible lg:flex-row lg:items-stretch lg:justify-center lg:gap-8">
          <PriorityCard
            title="Prioritized"
            items={prioritizedItems}
            variant="prioritized"
            stamp={{
              src: "/images/copy-that/what-i-prioritized/prioritized-icon.svg",
              width: 59,
              height: 59,
            }}
            stampClassName="absolute -top-6 left-1/2 h-14 w-14 max-w-none -translate-x-1/2 lg:left-8 lg:translate-x-0"
          />
          <PriorityCard
            title="Deprioritized"
            items={deprioritizedItems}
            variant="deprioritized"
            stamp={{
              src: "/images/copy-that/what-i-prioritized/deprioritized-icon.svg",
              width: 71,
              height: 71,
            }}
            stampClassName="absolute -top-7 left-1/2 size-17.5 max-w-none -translate-x-1/2 lg:left-auto lg:right-3.5 lg:translate-x-0"
          />
        </div>
      </div>
    </section>
  );
}
