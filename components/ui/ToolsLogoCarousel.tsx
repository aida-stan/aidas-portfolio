"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { cn } from "@/lib/utils";

const TOOLTIP_HOLD_MS = 8000;
const DRAG_THRESHOLD_PX = 8;
/** Pixels per second for the default leftward crawl. */
const BASE_SPEED_PX_S = 36;
const MAX_FLING_SPEED_PX_S = 1800;
const FRICTION = 0.95;
const RESUME_SPEED_PX_S = 0.5;

type ToolLogo = {
  name: string;
  src: string;
};

const tools: ToolLogo[] = [
  { name: "Figma", src: "/images/tool-figma.png" },
  { name: "Notion", src: "/images/tool-notion.png" },
  { name: "Canva", src: "/images/tool-canva.png" },
  { name: "Adobe Illustrator", src: "/images/tool-illustrator.png" },
  { name: "Miro", src: "/images/tool-miro.png" },
  { name: "Framer", src: "/images/tool-framer.png" },
  { name: "Webflow", src: "/images/tool-webflow.png" },
  { name: "ChatGPT", src: "/images/tool-chatgpt.png" },
  { name: "Google Gemini", src: "/images/tool-gemini.png" },
  { name: "Tailwind CSS", src: "/images/tool-tailwind.png" },
  { name: "Trello", src: "/images/tool-trello.png" },
  { name: "Airtable", src: "/images/tool-airtable.png" },
];

function isTouchLike(pointerType: string) {
  return pointerType === "touch" || pointerType === "pen";
}

function wrapOffset(offset: number, loopWidth: number) {
  if (loopWidth <= 0) return 0;
  const wrapped = offset % loopWidth;
  return wrapped > 0 ? wrapped - loopWidth : wrapped;
}

export function ToolsLogoCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(-BASE_SPEED_PX_S);
  const draggingRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const dragMovedRef = useRef(false);
  const reducedMotionRef = useRef(false);
  /** Desktop click-to-pause; ignored on touch. */
  const pausedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [openKey, setOpenKey] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  function clearHideTimer() {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }

  function openTooltip(key: string) {
    setOpenKey(key);
    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      setOpenKey(null);
      hideTimerRef.current = null;
    }, TOOLTIP_HOLD_MS);
  }

  function setPaused(next: boolean) {
    pausedRef.current = next;
    setIsPaused(next);
    if (next) {
      velocityRef.current = 0;
    }
  }

  function resumeMotion(velocity = -BASE_SPEED_PX_S) {
    pausedRef.current = false;
    setIsPaused(false);
    if (!reducedMotionRef.current) {
      velocityRef.current = velocity;
    }
  }

  function applyTransform() {
    const track = trackRef.current;
    const setEl = setRef.current;
    if (!track || !setEl) return;
    const loopWidth = setEl.offsetWidth;
    offsetRef.current = wrapOffset(offsetRef.current, loopWidth);
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  }

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = media.matches;
    if (media.matches) {
      velocityRef.current = 0;
    }

    function onMotionChange() {
      reducedMotionRef.current = media.matches;
      if (media.matches) {
        velocityRef.current = 0;
      } else if (!draggingRef.current && !pausedRef.current) {
        velocityRef.current = -BASE_SPEED_PX_S;
      }
    }

    media.addEventListener("change", onMotionChange);

    let lastTime = performance.now();

    function tick(now: number) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (
        !draggingRef.current &&
        !pausedRef.current &&
        !reducedMotionRef.current
      ) {
        let velocity = velocityRef.current;

        // Ease flings back toward the base crawl speed (leftward).
        if (Math.abs(velocity + BASE_SPEED_PX_S) > RESUME_SPEED_PX_S) {
          velocity = velocity * FRICTION + -BASE_SPEED_PX_S * (1 - FRICTION);
        } else {
          velocity = -BASE_SPEED_PX_S;
        }

        velocityRef.current = velocity;
        offsetRef.current += velocity * dt;
        applyTransform();
      }

      rafRef.current = window.requestAnimationFrame(tick);
    }

    applyTransform();
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      media.removeEventListener("change", onMotionChange);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      clearHideTimer();
    };
  }, []);

  function onTrackPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;

    const target = event.target as HTMLElement | null;
    const logo = target?.closest<HTMLElement>("[data-tool-key]");
    const key = logo?.dataset.toolKey ?? null;

    draggingRef.current = true;
    dragMovedRef.current = false;
    setIsDragging(true);
    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = performance.now();
    velocityRef.current = 0;

    event.currentTarget.setPointerCapture(event.pointerId);

    if (key && isTouchLike(event.pointerType)) {
      openTooltip(key);
    }
  }

  function onTrackPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;

    const now = performance.now();
    const dx = event.clientX - lastPointerXRef.current;
    const dt = Math.max((now - lastPointerTimeRef.current) / 1000, 0.001);

    if (Math.abs(dx) >= DRAG_THRESHOLD_PX) {
      if (!dragMovedRef.current) {
        dragMovedRef.current = true;
        // Grabbing unpauses desktop motion.
        if (!isTouchLike(event.pointerType)) {
          pausedRef.current = false;
          setIsPaused(false);
        }
      }
      clearHideTimer();
      setOpenKey(null);
    }

    offsetRef.current += dx;
    applyTransform();

    const instantVelocity = dx / dt;
    velocityRef.current = Math.max(
      -MAX_FLING_SPEED_PX_S,
      Math.min(MAX_FLING_SPEED_PX_S, instantVelocity),
    );

    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = now;
  }

  function onTrackPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;

    draggingRef.current = false;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (reducedMotionRef.current) {
      velocityRef.current = 0;
      return;
    }

    const isDesktop = !isTouchLike(event.pointerType);

    if (isDesktop && !dragMovedRef.current) {
      // Click toggles pause / resume — motion-sickness affordance on desktop.
      if (pausedRef.current) {
        resumeMotion();
      } else {
        setPaused(true);
      }
      return;
    }

    if (dragMovedRef.current) {
      // Fling: keep release velocity; tick eases back to base crawl.
      resumeMotion(velocityRef.current || -BASE_SPEED_PX_S);
      return;
    }

    // Touch soft tap: keep crawling.
    resumeMotion();
  }

  return (
    <div
      className={cn(
        "tools-logo-carousel touch-pan-y px-5 lg:px-10",
        isDragging ? "cursor-grabbing" : "cursor-grab",
      )}
      role="group"
      aria-label="Tools logo carousel"
      data-paused={isPaused ? "true" : undefined}
      onPointerDown={onTrackPointerDown}
      onPointerMove={onTrackPointerMove}
      onPointerUp={onTrackPointerUp}
      onPointerCancel={onTrackPointerUp}
    >
      <span className="sr-only">
        {isPaused
          ? "Carousel paused. Click to resume, or drag to scrub."
          : "Click to pause the carousel. Drag to scrub."}
      </span>
      <div
        ref={trackRef}
        className="tools-logo-marquee flex w-max will-change-transform"
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            ref={copy === 0 ? setRef : undefined}
            className="flex shrink-0 gap-10 pr-10"
            aria-hidden={copy === 1}
          >
            {tools.map((tool, index) => {
              const key = `${copy}-${index}`;
              const isOpen = openKey === key;

              return (
                <div
                  key={key}
                  className={cn("tools-logo-item shrink-0", isOpen && "is-open")}
                  aria-label={copy === 0 ? tool.name : undefined}
                >
                  <div
                    data-tool-key={key}
                    className={cn(
                      "tool-logo relative select-none",
                      isOpen && "is-open",
                    )}
                  >
                    <span
                      className="tool-tooltip text-xs leading-none font-medium whitespace-nowrap text-white"
                      aria-hidden="true"
                    >
                      {tool.name}
                    </span>
                    <div className="tool-logo-box flex size-20 items-center justify-center rounded-2xl">
                      <Image
                        src={tool.src}
                        alt={copy === 0 ? tool.name : ""}
                        width={48}
                        height={48}
                        className="size-12 object-contain pointer-events-none"
                        draggable={false}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
