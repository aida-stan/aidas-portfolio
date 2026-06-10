import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons/ArrowRight";
import { LockKeyhole } from "@/components/ui/icons/LockKeyhole";
import { MoveDownRight } from "@/components/ui/icons/MoveDownRight";
import { MoveUpRight } from "@/components/ui/icons/MoveUpRight";
import { Tag } from "@/components/ui/Tag";

export type CaseStudyStat = {
  value: string;
  label: string;
  direction: "up" | "down";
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
  href = "#",
  comingSoon = false,
  stats,
  imageOnRight = true,
  logoHeightClass,
}: CaseStudyProps) {
  const hasStats = stats && stats.length > 0;

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-lg shadow-md lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:rounded-none lg:shadow-none ${
        imageOnRight ? "lg:flex-row-reverse" : ""
      }`}>
      <div className="relative h-62 w-full shrink-0 lg:flex-1 lg:h-75">
        <Image
          src={image.mobileSrc}
          alt={image.alt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="rounded-t-lg object-cover lg:hidden"
        />
        <Image
          src={image.desktopSrc}
          alt={image.alt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="hidden object-contain lg:block"
        />
      </div>

      <div className="flex flex-col gap-6 bg-white px-5 pb-10 pt-7 lg:flex-1 lg:gap-8 lg:bg-transparent lg:p-0">
        <div className="flex flex-col gap-4 lg:gap-4">
          <div className="flex flex-col gap-2">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className={`${logoHeightClass} w-auto self-start object-contain`}
            />

            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-medium text-gray-1000 lg:text-gray-800">{title}</h3>

              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>

              <p className="text-base text-gray-700 lg:text-xl lg:text-gray-600">{description}</p>
            </div>
          </div>

          {comingSoon ? (
            <Button
              variant="secondary"
              disabled
              icon={<LockKeyhole className="size-5 text-gray-500" />}
              className="lg:w-auto lg:self-start"
            >
              Case study coming soon
            </Button>
          ) : (
            <Button
              variant="primary"
              href={href}
              icon={<ArrowRight className="size-3" />}
              className="lg:w-auto lg:self-start"
            >
              View case study
            </Button>
          )}
        </div>

        {hasStats && (
          <>
            <hr className="border-gray-200 lg:hidden" />
            <div className="flex justify-between lg:justify-start lg:gap-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <StatIcon direction={stat.direction} />
                    <span className="text-xl font-bold text-accent-900 lg:text-2xl">{stat.value}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-800 lg:text-sm lg:text-gray-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </article>
  );
}
