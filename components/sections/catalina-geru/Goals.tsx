import Image from "next/image";
import { cn } from "@/lib/utils";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const goalImages = {
  goals1: {
    src: "/images/catalina-geru/goals/goals-1.png",
    alt: "Jeweler crafting a gold ring with hand tools",
    width: 600,
    height: 600,
  },
  goals2: {
    src: "/images/catalina-geru/goals/goals-2.png",
    alt: "Woman wearing handcrafted silver jewelry from Catalina Geru",
    width: 600,
    height: 600,
  },
} as const;

type GoalImageProps = {
  image: (typeof goalImages)[keyof typeof goalImages];
  className?: string;
};

function GoalImage({ image, className }: GoalImageProps) {
  return (
    <div
      className={cn(
        "hidden aspect-square w-full max-w-[400px] shrink-0 overflow-hidden rounded-full lg:block",
        className,
      )}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="400px"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

type GoalItemProps = {
  title: string;
  children: React.ReactNode;
};

function GoalItem({ title, children }: GoalItemProps) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-xl font-bold text-gray-600">{title}</h4>
      <div className="flex flex-col gap-4 text-lg text-gray-700">{children}</div>
    </div>
  );
}

type GoalsBlockProps = {
  image?: (typeof goalImages)[keyof typeof goalImages];
  imageFirstOnDesktop?: boolean;
  children: React.ReactNode;
};

function GoalsBlock({ image, imageFirstOnDesktop = false, children }: GoalsBlockProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-12",
        imageFirstOnDesktop && "lg:flex-row-reverse",
      )}>
      <div className="flex min-w-0 flex-col gap-4 lg:flex-[660] lg:gap-6">{children}</div>
      {image ? <GoalImage image={image} /> : null}
    </div>
  );
}

export function CatalinaGeruGoals() {
  return (
    <section className="bg-white pb-16 lg:pb-20">
      <div className="bg-accent-50 py-6 lg:py-10">
        <div className={containerClassName}>
          <h2 className="text-4xl font-bold text-gray-1000">Goals</h2>
        </div>
      </div>

      <div className={cn("flex flex-col gap-14 pt-8 lg:gap-20 lg:pt-12", containerClassName)}>
        <GoalsBlock image={goalImages.goals1}>
          <p className="text-xl font-medium text-accent-900">Business Goals</p>
          <div className="flex flex-col gap-10">
            <GoalItem title="Improve customer journey & brand consistency">
              <p>
                Build a more focused journey for high-intent customers (i.e. wedding ring buyers),
                reduce friction across the buying experience and encourage higher-value purchases
              </p>
              <p>
                At the same time, align the online experience with the brand&apos;s premium &amp;
                personal offline experience
              </p>
            </GoalItem>

            <GoalItem title="Increase trust & conversion">
              <p>
                Improve confidence for first-time visitors by introducing stronger trust signals,
                social proof, clearer product information, and a more polished visual experience
              </p>
              <p>
                Reduce hesitation, lower drop-off, and support stronger conversion, AOV, and
                checkout completion
              </p>
            </GoalItem>
          </div>
        </GoalsBlock>

        <GoalsBlock image={goalImages.goals2} imageFirstOnDesktop>
          <p className="text-xl font-medium text-accent-900">Customer Goals</p>
          <div className="flex flex-col gap-10">
            <GoalItem title="Find jewelry that feels personal">
              <p>
                The website needed to make product discovery feel guided, inspiring, and emotionally
                relevant rather than random.
              </p>
            </GoalItem>

            <GoalItem title="Feel confident buying online">
              <p>
                Give customers the reassurance: clear product details, trust signals, reviews, and a
                smoother checkout experience needed to make purchasing handmade jewelry online feel
                safe and considered.
              </p>
            </GoalItem>

            <GoalItem title="Connect with the story behind the brand">
              <p>
                Help customers understand the values, craft, and people behind the products. Make the
                online brand feel authentic, human, and worth supporting, especially for users drawn
                to custom work, slow fashion &amp; small independent businesses.
              </p>
            </GoalItem>
          </div>
        </GoalsBlock>
      </div>
    </section>
  );
}
