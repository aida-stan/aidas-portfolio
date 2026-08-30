"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const phones = [
  {
    src: "/images/copy-that/project-entrance-animation/mobile-mockup-left.png",
    alt: "Copy That congratulations screen on mobile",
    width: 600,
    height: 1212,
    direction: "down" as const,
    className:
      "left-[-8%] top-[-6%] z-0 w-[36%] lg:left-[6%] lg:-top-[10%] lg:w-[27%]",
  },
  {
    src: "/images/copy-that/project-entrance-animation/mobile-mockup-right.png",
    alt: "Copy That E-Marketer Master Plan summary on mobile",
    width: 600,
    height: 1212,
    direction: "down" as const,
    className:
      "right-[-8%] top-[-6%] z-0 w-[36%] lg:right-[6%] lg:-top-[10%] lg:w-[27%]",
  },
  {
    src: "/images/copy-that/project-entrance-animation/mobile-mockup-center.png",
    alt: "Copy That Inner Circle offer on mobile",
    width: 600,
    height: 1212,
    direction: "up" as const,
    className:
      "left-1/2 top-[18%] z-10 w-[36%] -translate-x-1/2 lg:w-[27%]",
  },
] as const;

type AnimationState = "waiting" | "done";

type AnimatedPhoneProps = (typeof phones)[number] & {
  animationState: AnimationState;
};

function phoneMotionClasses(direction: "down" | "up", hasEntered: boolean) {
  if (hasEntered) {
    return "translate-y-0 opacity-100";
  }

  return direction === "down"
    ? "-translate-y-40 opacity-0 lg:-translate-y-30"
    : "translate-y-40 opacity-0";
}

function AnimatedPhone({
  src,
  alt,
  width,
  height,
  direction,
  className,
  animationState,
}: AnimatedPhoneProps) {
  const hasEntered = animationState === "done";

  return (
    <div className={cn("absolute", className)}>
      <div
        className={cn(
          "transition-all duration-1400 delay-300 ease-out",
          phoneMotionClasses(direction, hasEntered),
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full"
          quality={90}
          sizes="(max-width: 1023px) 40vw, 320px"
        />
      </div>
    </div>
  );
}

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getReducedMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CopyThatProjectEntranceAnimation() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hasScrolledIntoView, setHasScrolledIntoView] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    () => false,
  );
  const animationState: AnimationState =
    prefersReducedMotion || hasScrolledIntoView ? "done" : "waiting";

  useEffect(() => {
    if (prefersReducedMotion) return;

    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasScrolledIntoView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section className="bg-white py-5 lg:py-12">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div
          ref={stageRef}
          className="relative aspect-390/323 overflow-hidden rounded-2xl bg-accent-50 lg:aspect-auto lg:h-145"
        >
          {phones.map((phone) => (
            <AnimatedPhone
              key={phone.src}
              {...phone}
              animationState={animationState}
            />
          ))}

          <Image
            src="/images/copy-that/project-entrance-animation/copy-that_vertical-logo.svg"
            alt="Copy That!"
            width={119}
            height={56}
            className="pointer-events-none absolute top-3.5 left-1/2 z-20 h-8 w-auto -translate-x-1/2 object-contain lg:top-6 lg:h-14"
          />
        </div>
      </div>
    </section>
  );
}
