import { MoveDownRight } from "@/components/ui/icons/MoveDownRight";
import { MoveUpRight } from "@/components/ui/icons/MoveUpRight";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const metrics = [
  {
    value: "54%",
    label: "Funnel conversion rate",
    direction: "up",
  },
  {
    value: "31%",
    label: "Overall conversion rate",
    direction: "up",
  },
  {
    value: "14%",
    label: "Bounce Rate",
    direction: "down",
  },
  {
    value: "32%",
    label: "Cart Abandonment Rate",
    direction: "down",
  },
] as const;

type MetricCardProps = (typeof metrics)[number];

function MetricCard({ value, label, direction }: MetricCardProps) {
  const Icon = direction === "up" ? MoveUpRight : MoveDownRight;

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-accent-50 p-5">
      <div className="flex items-center justify-center gap-2">
        <Icon className="size-8 shrink-0 text-accent-900" />
        <p className="text-4xl font-bold whitespace-nowrap text-accent-900">{value}</p>
      </div>
      <p className="w-full text-center text-xl font-bold text-gray-800 lg:text-lg lg:font-medium lg:text-gray-600">
        {label}
      </p>
    </div>
  );
}

export function CatalinaGeruSuccessMetricsResults() {
  return (
    <section className="bg-white pb-20 lg:pb-10">
      <div className={containerClassName}>
        <div className="flex flex-col gap-5 lg:mx-auto lg:max-w-[600px] lg:gap-8">
          <div className="flex flex-col lg:gap-2">
            <p className="text-xl font-medium text-accent-900">Impact</p>
            <h2 className="text-4xl font-bold text-gray-1000">Success Metrics & Results</h2>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-lg text-gray-800 lg:text-base lg:text-gray-700">
              Here are some of the metrics we measured after 1 month of going live:
            </p>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {metrics.map((metric) => (
                <MetricCard key={metric.label} {...metric} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
