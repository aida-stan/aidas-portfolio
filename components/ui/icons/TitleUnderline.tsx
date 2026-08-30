"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getReducedMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function TitleUnderline({
  className,
  delay = false,
}: {
  className?: string;
  delay?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [artWidth, setArtWidth] = useState<number>();
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    () => false,
  );
  const hasDrawn = prefersReducedMotion || hasEnteredView;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      setArtWidth(entry.contentRect.width);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <span ref={ref} aria-hidden className={className}>
      <span
        className={cn(
          "block h-full overflow-hidden",
          hasDrawn ? "w-full" : "w-0",
          !prefersReducedMotion && "transition-[width] duration-800 ease-out",
          delay && !prefersReducedMotion && "delay-300",
        )}>
        <Image
          src="/images/title-underline.svg"
          alt=""
          width={399}
          height={14}
          className="h-full max-w-none"
          style={artWidth ? { width: artWidth } : undefined}
        />
      </span>
    </span>
  );
}
