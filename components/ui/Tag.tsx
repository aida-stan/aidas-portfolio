import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full border border-accent-700 px-3 py-1.5 text-sm font-medium text-gray-600 lg:text-base lg:text-gray-500",
        className,
      )}>
      {children}
    </span>
  );
}
