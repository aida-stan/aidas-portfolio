import { cn } from "@/lib/utils";

type SectionSeparatorMobileDotsProps = {
  className?: string;
};

const ROW_ONE = [6, 50, 94, 138, 182, 226];
const ROW_TWO = [6, 50, 94, 138, 182, 226];

export function SectionSeparatorMobileDots({
  className,
}: SectionSeparatorMobileDotsProps) {
  return (
    <svg
      viewBox="0 0 232 56"
      fill="none"
      aria-hidden
      className={cn("h-14 w-full max-w-[232px]", className)}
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
