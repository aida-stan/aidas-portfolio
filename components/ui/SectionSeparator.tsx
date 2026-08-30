import { cn } from "@/lib/utils";
import { SectionSeparatorDesktopDots } from "@/components/ui/icons/SectionSeparatorDesktop";
import { SectionSeparatorMobileDots } from "@/components/ui/icons/SectionSeparatorMobile";

type SectionSeparatorProps = {
  className?: string;
  hideOnMobile?: boolean;
  hideOnDesktop?: boolean;
};

export function SectionSeparator({ className, hideOnMobile, hideOnDesktop }: SectionSeparatorProps) {
  return (
    <div
      role="presentation"
      aria-hidden
      className={cn(
        "flex flex-col items-center justify-center px-2 py-12 text-gray-200 lg:px-2.5 lg:py-16",
        hideOnMobile && "hidden lg:flex",
        hideOnDesktop && "lg:hidden",
        className,
      )}>
      <SectionSeparatorMobileDots className="lg:hidden" />
      <SectionSeparatorDesktopDots className="hidden lg:block" />
    </div>
  );
}
