import { cn } from "@/lib/utils";

type SectionSeparatorDesktopDotsProps = {
  className?: string;
  eatenIds?: ReadonlySet<string>;
};

const COLUMNS = [6, 50, 94, 138, 182, 226, 270, 314, 358, 402];
const ROWS = [6, 50] as const;
const HIT_SIZE = 44;
const HIT_OFFSET = HIT_SIZE / 2;

export function SectionSeparatorDesktopDots({
  className,
  eatenIds,
}: SectionSeparatorDesktopDotsProps) {
  return (
    <svg
      viewBox="0 0 408 56"
      fill="none"
      aria-hidden
      overflow="visible"
      className={cn("h-14 w-full max-w-[408px] overflow-visible", className)}
    >
      {ROWS.flatMap((cy) =>
        COLUMNS.map((cx) => {
          const id = `${cy}-${cx}`;
          return (
            <g key={id} data-dot-id={id} className="separator-dot">
              <rect
                x={cx - HIT_OFFSET}
                y={cy - HIT_OFFSET}
                width={HIT_SIZE}
                height={HIT_SIZE}
                className="fill-transparent"
              />
              <circle
                cx={cx}
                cy={cy}
                r={6}
                fill="currentColor"
                className={cn("separator-dot-visual", eatenIds?.has(id) && "is-eaten")}
              />
            </g>
          );
        }),
      )}
    </svg>
  );
}
