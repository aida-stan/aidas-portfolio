"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { computeChipTilt } from "@/lib/chipTilt";
import { cn } from "@/lib/utils";

const LEAVE_MS = 200;
const PERSPECTIVE_PX = 600;

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getReducedMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function TiltChip({
  children,
  className,
  maxRotateDeg = 15,
}: {
  children: ReactNode;
  className?: string;
  maxRotateDeg?: number;
}) {
  const shellRef = useRef<HTMLSpanElement>(null);
  const faceRef = useRef<HTMLSpanElement>(null);
  const leaveTimeoutRef = useRef(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    () => false,
  );

  useEffect(() => {
    const shellEl = shellRef.current;
    const faceEl = faceRef.current;
    if (!shellEl || !faceEl || prefersReducedMotion) return;
    // Re-bind after the guard so nested functions keep the narrowed element types.
    const shell = shellEl;
    const face = faceEl;

    function resetFace() {
      face.style.transition = "";
      face.style.transform = "";
      face.style.willChange = "";
      shell.style.zIndex = "";
      shell.style.perspective = "";
    }

    function onPointerMove(event: PointerEvent) {
      window.clearTimeout(leaveTimeoutRef.current);
      const rect = shell.getBoundingClientRect();
      const nx = rect.width === 0 ? 0 : ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = rect.height === 0 ? 0 : ((event.clientY - rect.top) / rect.height) * 2 - 1;
      const { rotateX, rotateY } = computeChipTilt(nx, ny, maxRotateDeg);

      shell.style.zIndex = "1";
      shell.style.perspective = `${PERSPECTIVE_PX}px`;
      face.style.willChange = "transform";
      face.style.transition = "none";
      face.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }

    function onPointerLeave() {
      face.style.transition = `transform ${LEAVE_MS}ms ease-out`;
      face.style.transform = "rotateX(0deg) rotateY(0deg)";
      window.clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = window.setTimeout(resetFace, LEAVE_MS);
    }

    shell.addEventListener("pointermove", onPointerMove);
    shell.addEventListener("pointerleave", onPointerLeave);
    shell.addEventListener("pointercancel", onPointerLeave);

    return () => {
      window.clearTimeout(leaveTimeoutRef.current);
      shell.removeEventListener("pointermove", onPointerMove);
      shell.removeEventListener("pointerleave", onPointerLeave);
      shell.removeEventListener("pointercancel", onPointerLeave);
      resetFace();
    };
  }, [maxRotateDeg, prefersReducedMotion]);

  return (
    <span ref={shellRef} className={cn("relative inline-flex leading-none", className)}>
      <span ref={faceRef} className="inline-flex origin-center pointer-events-none">
        {children}
      </span>
    </span>
  );
}
