"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const phones = [
  {
    src: "/images/catalina-geru/project-entrance-animation/mobile-mockup-left.png",
    alt: "Catalina Geru jewelry product catalog on mobile",
    width: 448,
    height: 778,
    direction: "down" as const,
    // Resting: bottom edge 56px from container bottom
    className: "bottom-14 left-[-8%] z-0 w-[36%] lg:left-[5%] lg:w-[27%]",
  },
  {
    src: "/images/catalina-geru/project-entrance-animation/mobile-mockup-right.png",
    alt: "Catalina Geru product detail page on mobile",
    width: 446,
    height: 778,
    direction: "down" as const,
    // Resting: bottom edge 56px from container bottom
    className: "bottom-14 right-[-8%] z-0 w-[36%] lg:right-[5%] lg:w-[27%]",
  },
  {
    src: "/images/catalina-geru/project-entrance-animation/mobile-mockup-center.png",
    alt: "Catalina Geru about page on mobile",
    width: 446,
    height: 681,
    direction: "up" as const,
    // Resting: 12px below logo (logo bottom = top-5+h-7 / lg:top-8+h-14)
    className:
      "left-1/2 top-[60px] z-10 w-[36%] -translate-x-1/2 lg:top-[100px] lg:w-[27%]",
  },
] as const;

type AnimationState = "waiting" | "done";

type AnimatedPhoneProps = (typeof phones)[number] & {
  animationState: AnimationState;
};

function phoneMotionClasses(direction: "down" | "up", hasEntered: boolean) {
  if (hasEntered) {
    // END — resting layout position (no extra offset)
    return "translate-y-0 opacity-100";
  }

  // START — offset from resting position (~80px travel)
  return direction === "down"
    ? "-translate-y-20 opacity-0"
    : "translate-y-20 opacity-0";
}

function AnimatedPhone({ src, alt, width, height, direction, className, animationState }: AnimatedPhoneProps) {
  const hasEntered = animationState === "done";

  return (
    <div className={cn("absolute", className)}>
      <div className={cn("transition-all duration-1400 delay-300 ease-out", phoneMotionClasses(direction, hasEntered))}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full"
          sizes="(max-width: 1023px) 36vw, 27vw"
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

export function CatalinaGeruHeroShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hasScrolledIntoView, setHasScrolledIntoView] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(subscribeToReducedMotion, getReducedMotionPreference, () => false);
  const animationState: AnimationState = prefersReducedMotion || hasScrolledIntoView ? "done" : "waiting";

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
          className="relative aspect-436/330 overflow-hidden rounded-2xl bg-accent-50 sm:aspect-auto sm:h-[330px] lg:h-[580px]">
          {phones.map((phone) => (
            <AnimatedPhone
              key={phone.src}
              {...phone}
              animationState={animationState}
            />
          ))}

          <Image
            src="/images/catalina-geru/project-entrance-animation/logo.png"
            alt="Catalina Geru"
            width={345}
            height={96}
            className="pointer-events-none absolute left-1/2 top-5 z-20 h-7 w-auto -translate-x-1/2 object-contain lg:top-8 lg:h-14"
          />
        </div>
      </div>
    </section>
  );
}
