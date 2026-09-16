"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToTop } from "@/components/SmoothScroll";
import { KeyboardArrowUp } from "@/components/ui/icons/KeyboardArrowUp";
import { cn } from "@/lib/utils";

const LG_QUERY = "(min-width: 1024px)";
const MOBILE_THRESHOLD = 700;
const DESKTOP_THRESHOLD = 900;

function thresholdForViewport() {
  return window.matchMedia(LG_QUERY).matches
    ? DESKTOP_THRESHOLD
    : MOBILE_THRESHOLD;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      setVisible(window.scrollY > thresholdForViewport());
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    const mql = window.matchMedia(LG_QUERY);
    mql.addEventListener("change", update);

    return () => {
      window.removeEventListener("scroll", update);
      mql.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (visible) return;
    const button = buttonRef.current;
    if (button && document.activeElement === button) {
      button.blur();
    }
  }, [visible]);

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => scrollToTop(true)}
      className={cn(
        "back-to-top fixed right-5 bottom-5 z-30 flex size-10 cursor-pointer items-center justify-center rounded-full bg-accent-50 text-accent-1000 shadow-back-to-top",
        "transition-[opacity,background-color,color,box-shadow] duration-300",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000",
        "motion-reduce:transition-none lg:right-8 lg:bottom-8",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <KeyboardArrowUp />
    </button>
  );
}
