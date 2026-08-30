import { cn } from "@/lib/utils";

type MenuProps = {
  open?: boolean;
  className?: string;
};

const lineClass =
  "absolute left-0 block h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out";

export function Menu({ open = false, className }: MenuProps) {
  return (
    <span className={cn("relative block size-6", className)} aria-hidden>
      <span className={cn(lineClass, "top-1", open && "top-[11px] rotate-45")} />
      <span className={cn(lineClass, "top-[11px]", open && "opacity-0")} />
      <span className={cn(lineClass, "top-[18px]", open && "top-[11px] -rotate-45")} />
    </span>
  );
}
