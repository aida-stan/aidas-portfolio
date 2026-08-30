import { cn } from "@/lib/utils";

type SectionSeparatorDesktopDotsProps = {
  className?: string;
};

const ROW_ONE = [6, 50, 94, 138, 182, 226, 270, 314, 358, 402];
const ROW_TWO = [6, 50, 94, 138, 182, 226, 270, 314, 358, 402];

export function SectionSeparatorDesktopDots({
  className,
}: SectionSeparatorDesktopDotsProps) {
  return (
    <svg
      viewBox="0 0 408 56"
      fill="none"
      aria-hidden
      className={cn("h-14 w-full max-w-[408px]", className)}
    >
      {ROW_ONE.map((cx) => (
        <circle key={`top-${cx}`} cx={cx} cy={6} r={6} fill="currentColor" />
      ))}
      {ROW_TWO.map((cx) => (
        <circle key={`bottom-${cx}`} cx={cx} cy={50} r={6} fill="currentColor" />
      ))}
    </svg>
  );
}
