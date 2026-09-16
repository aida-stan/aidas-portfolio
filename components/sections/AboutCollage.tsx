"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  EASE_MS,
  HIT_STROKE_WIDTH,
  IDLE_DEG_PER_SEC,
  RING_CENTER_X,
  RING_CENTER_Y,
  RING_IMAGE_HEIGHT,
  RING_IMAGE_WIDTH,
  RING_RADIUS,
  TAP_MOVE_PX,
  clampVelocity,
  easeVelocity,
  idleTargetVelocity,
  pointerAngleDeg,
  shortestAngleDelta,
  shouldStickyStop,
  signFromVelocity,
  tickAngle,
  type IdleSign,
} from "@/lib/aboutRingSpin";

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getReducedMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type SpinRefs = {
  angle: number;
  velocity: number;
  paused: boolean;
  idleSign: IdleSign;
  dragging: boolean;
  pointerId: number | null;
  lastPointerAngle: number;
  lastPointerAt: number;
  dragOriginX: number;
  dragOriginY: number;
  dragMoved: boolean;
  easeFrom: number;
  easeTo: number;
  easeStartedAt: number | null;
  lastTickAt: number;
  visible: boolean;
};

export function AboutCollage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const hitRef = useRef<SVGSVGElement>(null);
  const spinRef = useRef<SpinRefs>({
    angle: 0,
    velocity: IDLE_DEG_PER_SEC,
    paused: false,
    idleSign: 1,
    dragging: false,
    pointerId: null,
    lastPointerAngle: 0,
    lastPointerAt: 0,
    dragOriginX: 0,
    dragOriginY: 0,
    dragMoved: false,
    easeFrom: 0,
    easeTo: 0,
    easeStartedAt: null,
    lastTickAt: 0,
    visible: true,
  });
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    () => false,
  );

  useEffect(() => {
    const spin = spinRef.current;
    if (prefersReducedMotion && !spin.dragging) {
      spin.velocity = idleTargetVelocity(spin.paused, true, spin.idleSign);
      if (!spin.paused) {
        spin.easeStartedAt = null;
      }
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    const rootEl = rootRef.current;
    const ringEl = ringRef.current;
    const hitEl = hitRef.current;
    if (!rootEl || !ringEl || !hitEl) return;
    // Re-bind after the guard so nested functions keep the narrowed element types.
    const root = rootEl;
    const ring = ringEl;
    const hit = hitEl;

    const spin = spinRef.current;
    spin.velocity = idleTargetVelocity(spin.paused, prefersReducedMotion, spin.idleSign);
    let frame = 0;

    function ringCenter() {
      const rect = root.getBoundingClientRect();
      return {
        x: rect.left + rect.width * (RING_CENTER_X / RING_IMAGE_WIDTH),
        y: rect.top + rect.height * (RING_CENTER_Y / RING_IMAGE_HEIGHT),
      };
    }

    function applyAngle() {
      ring.style.transform = `rotate(${spin.angle}deg)`;
    }

    function startEase(from: number, to: number) {
      spin.easeFrom = from;
      spin.easeTo = to;
      spin.easeStartedAt = performance.now();
    }

    function tick(now: number) {
      frame = window.requestAnimationFrame(tick);
      if (!spin.visible) {
        spin.lastTickAt = 0;
        return;
      }

      const dt = spin.lastTickAt === 0 ? 0 : Math.min(0.05, (now - spin.lastTickAt) / 1000);
      spin.lastTickAt = now;

      if (!spin.dragging && dt > 0) {
        if (spin.paused) {
          spin.velocity = 0;
        } else if (spin.easeStartedAt !== null) {
          const t = (now - spin.easeStartedAt) / EASE_MS;
          if (t >= 1) {
            spin.velocity = spin.easeTo;
            spin.easeStartedAt = null;
          } else {
            spin.velocity = easeVelocity(spin.easeFrom, spin.easeTo, t);
          }
        } else {
          spin.velocity = idleTargetVelocity(false, prefersReducedMotion, spin.idleSign);
        }
        spin.angle = tickAngle(spin.angle, spin.velocity, dt);
        applyAngle();
      }
    }

    const circle = hit.querySelector("circle");

    function setGrabbing(on: boolean) {
      if (circle instanceof SVGCircleElement) {
        circle.style.cursor = on ? "grabbing" : "grab";
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (spin.pointerId !== null) return;
      const center = ringCenter();
      spin.dragging = true;
      spin.pointerId = event.pointerId;
      spin.lastPointerAngle = pointerAngleDeg(event.clientX, event.clientY, center.x, center.y);
      spin.lastPointerAt = event.timeStamp;
      spin.dragOriginX = event.clientX;
      spin.dragOriginY = event.clientY;
      spin.dragMoved = false;
      spin.easeStartedAt = null;
      const target = event.target;
      if (target instanceof Element) {
        target.setPointerCapture(event.pointerId);
      }
      setGrabbing(true);
    }

    function onPointerMove(event: PointerEvent) {
      if (!spin.dragging || event.pointerId !== spin.pointerId) return;
      const center = ringCenter();
      const dx = event.clientX - center.x;
      const dy = event.clientY - center.y;
      if (Math.hypot(dx, dy) < 24) return;

      const nextAngle = pointerAngleDeg(event.clientX, event.clientY, center.x, center.y);
      const delta = shortestAngleDelta(spin.lastPointerAngle, nextAngle);
      const dt = Math.max(0.001, (event.timeStamp - spin.lastPointerAt) / 1000);
      spin.angle += delta;
      if (dt < 0.08) {
        spin.velocity = clampVelocity(spin.velocity * 0.4 + (delta / dt) * 0.6);
      }
      spin.lastPointerAngle = nextAngle;
      spin.lastPointerAt = event.timeStamp;
      if (
        !spin.dragMoved &&
        Math.hypot(event.clientX - spin.dragOriginX, event.clientY - spin.dragOriginY) >= TAP_MOVE_PX
      ) {
        spin.dragMoved = true;
      }
      applyAngle();
    }

    function onPointerUp(event: PointerEvent) {
      if (!spin.dragging || event.pointerId !== spin.pointerId) return;
      spin.dragging = false;
      spin.pointerId = null;
      setGrabbing(false);
      const target = event.target;
      if (target instanceof Element && target.hasPointerCapture(event.pointerId)) {
        target.releasePointerCapture(event.pointerId);
      }

      if (shouldStickyStop(spin.dragMoved, spin.velocity)) {
        spin.paused = true;
        spin.velocity = 0;
        spin.easeStartedAt = null;
        return;
      }

      spin.paused = false;
      spin.idleSign = signFromVelocity(spin.velocity, spin.idleSign);
      const idleTarget = idleTargetVelocity(false, prefersReducedMotion, spin.idleSign);
      startEase(spin.velocity, idleTarget);
    }

    applyAngle();
    frame = window.requestAnimationFrame(tick);

    const observer = new IntersectionObserver(
      ([entry]) => {
        spin.visible = entry.isIntersecting;
        if (entry.isIntersecting) spin.lastTickAt = 0;
      },
      { threshold: 0 },
    );
    observer.observe(root);

    hit.addEventListener("pointerdown", onPointerDown);
    hit.addEventListener("pointermove", onPointerMove);
    hit.addEventListener("pointerup", onPointerUp);
    hit.addEventListener("pointercancel", onPointerUp);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      hit.removeEventListener("pointerdown", onPointerDown);
      hit.removeEventListener("pointermove", onPointerMove);
      hit.removeEventListener("pointerup", onPointerUp);
      hit.removeEventListener("pointercancel", onPointerUp);
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className="relative w-full max-w-[340px] shrink-0 select-none">
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 origin-[52.8676%_48.3696%] will-change-transform"
      >
        <Image
          src="/images/about/about-image-dashed-ring-only.png"
          alt=""
          width={RING_IMAGE_WIDTH}
          height={RING_IMAGE_HEIGHT}
          draggable={false}
          className="h-full w-full"
          sizes="340px"
        />
      </div>
      <Image
        src="/images/about/about-image-stickers-only.png"
        alt="Illustrated stickers of hobbies and interests arranged in a circle"
        width={RING_IMAGE_WIDTH}
        height={RING_IMAGE_HEIGHT}
        draggable={false}
        className="pointer-events-none relative h-auto w-full"
        sizes="340px"
      />
      <svg
        ref={hitRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${RING_IMAGE_WIDTH} ${RING_IMAGE_HEIGHT}`}
        aria-hidden
      >
        <circle
          cx={RING_CENTER_X}
          cy={RING_CENTER_Y}
          r={RING_RADIUS}
          fill="none"
          stroke="transparent"
          strokeWidth={HIT_STROKE_WIDTH}
          className="touch-none cursor-grab"
          style={{ pointerEvents: "stroke" }}
        />
      </svg>
    </div>
  );
}
