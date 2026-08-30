"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore, type ReactNode, type RefObject } from "react";

const TOP_START_DEG = -5;
const TOP_END_DEG = -25;
const BOTTOM_START_DEG = 5;
const BOTTOM_END_DEG = 20;

const MOBILE_TOP_START_DEG = -5;
const MOBILE_TOP_END_DEG = -25;
const MOBILE_BOTTOM_START_DEG = 5;
const MOBILE_BOTTOM_END_DEG = 15;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function lerp(start: number, end: number, t: number) {
  return start + (end - start) * t;
}

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getReducedMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getHeaderHeight() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-height").trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 84;
}

function PolaroidFrame({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl bg-accent-50 p-2 shadow-[0_4px_2px_rgba(0,0,0,0.25)]">{children}</div>;
}

type UsabilityTestingCollageProps = {
  trackRef: RefObject<HTMLElement | null>;
};

export function UsabilityTestingCollage({ trackRef }: UsabilityTestingCollageProps) {
  const collageRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSyncExternalStore(subscribeToReducedMotion, getReducedMotionPreference, () => false);

  useEffect(() => {
    const collage = collageRef.current;
    const topEl = topRef.current;
    const bottomEl = bottomRef.current;
    if (!collage || !topEl || !bottomEl) return;

    const applyRotation = (progress: number, isDesktop: boolean) => {
      const t = prefersReducedMotion ? 0 : progress;
      const topStart = isDesktop ? TOP_START_DEG : MOBILE_TOP_START_DEG;
      const topEnd = isDesktop ? TOP_END_DEG : MOBILE_TOP_END_DEG;
      const bottomStart = isDesktop ? BOTTOM_START_DEG : MOBILE_BOTTOM_START_DEG;
      const bottomEnd = isDesktop ? BOTTOM_END_DEG : MOBILE_BOTTOM_END_DEG;
      topEl.style.setProperty("--rot", `${lerp(topStart, topEnd, t)}deg`);
      bottomEl.style.setProperty("--rot", `${lerp(bottomStart, bottomEnd, t)}deg`);
    };

    const isDesktopMq = () => window.matchMedia("(min-width: 1024px)").matches;
    applyRotation(0, isDesktopMq());

    if (prefersReducedMotion) return;

    let frame = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const isDesktop = isDesktopMq();
      const track = trackRef.current;

      if (isDesktop && track) {
        const trackRect = track.getBoundingClientRect();
        const stickyTop = getHeaderHeight();
        const range = Math.max(trackRect.height - collage.offsetHeight, 1);
        const scrolled = stickyTop - trackRect.top;
        applyRotation(clamp01(scrolled / range), true);
        return;
      }

      // Mobile: 0 when collage enters from the bottom of the viewport,
      // 1 when it reaches the top (under the fixed header).
      const rect = collage.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const end = getHeaderHeight();
      const range = Math.max(viewportHeight - end, 1);
      applyRotation(clamp01((viewportHeight - rect.top) / range), false);
    };

    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    document.addEventListener("scroll", onScrollOrResize, { passive: true, capture: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      document.removeEventListener("scroll", onScrollOrResize, { capture: true });
    };
  }, [prefersReducedMotion, trackRef]);

  return (
    <div
      ref={collageRef}
      className="relative mx-auto aspect-350/438 w-full max-w-[350px] lg:mx-0 lg:aspect-478/602 lg:max-w-[478px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/catalina-geru/usability-testing/dashed-circle.svg"
        alt=""
        width={475}
        height={475}
        aria-hidden
        className="pointer-events-none absolute top-[7.5%] right-0 w-full lg:top-auto lg:right-[0.4%] lg:bottom-[13.6%] lg:w-[99.4%]"
      />

      <div
        ref={topRef}
        className="absolute top-0 left-[8%] z-10 w-[80%] origin-center will-change-transform lg:top-auto lg:right-[7%] lg:left-auto lg:bottom-[46.8%] lg:w-[84%]"
        style={{ transform: `rotate(var(--rot, ${TOP_START_DEG}deg))` }}>
        <PolaroidFrame>
          <Image
            src="/images/catalina-geru/usability-testing/phone-in-hand.jpg"
            alt="Hand holding a phone during a usability testing session"
            width={1863}
            height={1397}
            sizes="(max-width: 1023px) 280px, 380px"
            className="h-auto w-full rounded-lg object-cover"
          />
        </PolaroidFrame>
      </div>

      <div
        ref={bottomRef}
        className="absolute top-[40%] left-[8%] z-20 w-[80%] origin-center will-change-transform lg:top-auto lg:right-[1.7%] lg:bottom-[1.5%] lg:left-auto lg:w-[90%]"
        style={{ transform: `rotate(var(--rot, ${BOTTOM_START_DEG}deg))` }}>
        <PolaroidFrame>
          <Image
            src="/images/catalina-geru/usability-testing/remote-testing.png"
            alt="Remote usability testing session over video call"
            width={1612}
            height={1199}
            sizes="(max-width: 1023px) 280px, 380px"
            className="h-auto w-full rounded-lg object-cover"
          />
        </PolaroidFrame>
      </div>
    </div>
  );
}
