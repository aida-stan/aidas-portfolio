import type { ReactNode } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "@/components/ui/icons/ArrowRight";
import { LockKeyhole } from "@/components/ui/icons/LockKeyhole";
import { MoveDownRight } from "@/components/ui/icons/MoveDownRight";
import { MoveUpRight } from "@/components/ui/icons/MoveUpRight";
import { Tag } from "@/components/ui/Tag";
import { TiltChip } from "@/components/ui/TiltChip";

function StudyLink({
  href,
  className,
  children,
  fallback = "fragment",
}: {
  href?: string;
  className?: string;
  children: ReactNode;
  fallback?: "div" | "fragment";
}) {
  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  if (fallback === "div") {
    return <div className={className}>{children}</div>;
  }

  return children;
}

export type CaseStudyStat = {
  value: string;
  label: string;
  direction?: "up" | "down";
};

export type CaseStudyProps = {
  logo: { src: string; alt: string; width: number; height: number };
  title: string;
  tags: string[];
  description: string;
  image: {
    desktopSrc: string;
    mobileSrc: string;
    alt: string;
    objectFitMobile?: "contain" | "cover";
  };
  href?: string;
  comingSoon?: boolean;
  stats?: CaseStudyStat[];
  imageOnRight?: boolean;
  logoHeightClass: string;
};

function StatIcon({ direction }: { direction: "up" | "down" }) {
  const Icon = direction === "up" ? MoveUpRight : MoveDownRight;
  return <Icon className="size-6 text-accent-900" />;
}

export function CaseStudy({
  logo,
  title,
  tags,
  description,
  image,
  href,
  comingSoon = false,
  stats,
  imageOnRight = true,
  logoHeightClass,
}: CaseStudyProps) {
  const hasStats = stats && stats.length > 0;
  const objectFitMobile = image.objectFitMobile ?? "cover";
  const studyHref = comingSoon ? undefined : href;

  return (
    <article className="rounded-lg shadow-case-study-card lg:rounded-none lg:shadow-none">
      <div
        className={cn(
          "flex flex-col overflow-hidden rounded-lg lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:rounded-none",
          imageOnRight && "lg:flex-row-reverse",
        )}
      >
      <StudyLink
        href={studyHref}
        fallback="div"
        className={cn(
          "relative block h-62 w-full shrink-0 overflow-hidden lg:z-0 lg:flex-1 lg:h-75 lg:overflow-visible",
          studyHref && "group lg:hover:z-10 lg:focus-visible:z-10",
        )}
      >
        <Image
          src={image.mobileSrc}
          alt={image.alt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className={cn(
            "rounded-t-lg lg:hidden",
            objectFitMobile === "contain" ? "object-contain" : "object-cover",
          )}
        />
        <Image
          src={image.desktopSrc}
          alt={image.alt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className={cn(
            "hidden object-contain lg:block",
            studyHref &&
              "transition-transform duration-300 lg:group-hover:scale-110 lg:group-focus-visible:scale-110 motion-reduce:transition-none motion-reduce:lg:group-hover:scale-100 motion-reduce:lg:group-focus-visible:scale-100",
          )}
        />
      </StudyLink>

      <div className="flex flex-col gap-6 bg-white px-5 pb-10 pt-7 lg:flex-1 lg:gap-5 lg:bg-transparent lg:px-0 lg:py-0">
        <div className="flex flex-col gap-2">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className={`${logoHeightClass} w-auto self-start object-contain`}
          />

          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-medium text-gray-1000">
              <StudyLink href={studyHref}>{title}</StudyLink>
            </h3>

            <div className="flex flex-wrap items-center gap-1.5">
              {tags.map((tag) => (
                <TiltChip key={tag}>
                  <Tag className="inline-flex">{tag}</Tag>
                </TiltChip>
              ))}
            </div>

            <p className="text-base text-gray-800 lg:text-xl lg:text-gray-700">
              <StudyLink href={studyHref}>{description}</StudyLink>
            </p>
          </div>
        </div>

        {hasStats && (
          <>
            <hr className="border-gray-200 lg:hidden" />
            <div className="flex justify-between lg:justify-start lg:gap-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1">
                  <div className="flex items-center gap-1">
                    {stat.direction ? <StatIcon direction={stat.direction} /> : null}
                    <span className="text-xl font-bold text-accent-900 lg:text-2xl">{stat.value}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-800 lg:text-sm lg:text-gray-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {comingSoon ? (
          <Button
            variant="secondary"
            disabled
            icon={<LockKeyhole className="size-5 text-gray-500" />}
            className="lg:w-auto lg:self-start"
          >
            Case study coming soon
          </Button>
        ) : href ? (
          <Button
            variant="primary"
            href={href}
            icon={<ArrowRight className="size-3" />}
            className="lg:w-auto lg:self-start"
          >
            View case study
          </Button>
        ) : (
          <Button
            variant="primary"
            icon={<ArrowRight className="size-3" />}
            className="lg:w-auto lg:self-start"
          >
            View case study
          </Button>
        )}
      </div>
      </div>
    </article>
  );
}
