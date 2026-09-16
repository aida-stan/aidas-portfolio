"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import { cn } from "@/lib/utils";
import { Pacman } from "@/components/ui/icons/Pacman";
import { SectionSeparatorDesktopDots } from "@/components/ui/icons/SectionSeparatorDesktop";
import { SectionSeparatorMobileDots } from "@/components/ui/icons/SectionSeparatorMobile";

type SectionSeparatorProps = {
  className?: string;
  hideOnMobile?: boolean;
  hideOnDesktop?: boolean;
};

const PLAY_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const RESPAWN_DELAY_MS = 600;
const CHOMP_MS = 90;
const MOVE_THRESHOLD_PX = 2;

function subscribeToPlay(onStoreChange: () => void) {
  const play = window.matchMedia(PLAY_QUERY);
  const motion = window.matchMedia(REDUCED_MOTION_QUERY);
  play.addEventListener("change", onStoreChange);
  motion.addEventListener("change", onStoreChange);
  return () => {
    play.removeEventListener("change", onStoreChange);
    motion.removeEventListener("change", onStoreChange);
  };
}

function canPlayPacman() {
  return (
    window.matchMedia(PLAY_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

export function SectionSeparator({ className, hideOnMobile, hideOnDesktop }: SectionSeparatorProps) {
  const playfieldRef = useRef<HTMLDivElement>(null);
  const hoveredIdRef = useRef<string | null>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const chompTimeoutRef = useRef(0);
  const respawnTimeoutsRef = useRef(new Map<string, number>());
  const eatenIdsRef = useRef(new Set<string>());

  const playable = useSyncExternalStore(subscribeToPlay, canPlayPacman, () => false);

  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [angle, setAngle] = useState(0);
  const [chomping, setChomping] = useState(false);
  const [eatenIds, setEatenIds] = useState<ReadonlySet<string>>(() => new Set());

  const clearRespawn = useCallback((id: string) => {
    const timeoutId = respawnTimeoutsRef.current.get(id);
    if (timeoutId === undefined) return;
    window.clearTimeout(timeoutId);
    respawnTimeoutsRef.current.delete(id);
  }, []);

  const scheduleRespawn = useCallback((id: string) => {
    clearRespawn(id);
    const timeoutId = window.setTimeout(() => {
      respawnTimeoutsRef.current.delete(id);
      if (!eatenIdsRef.current.has(id)) return;
      eatenIdsRef.current.delete(id);
      setEatenIds(new Set(eatenIdsRef.current));
    }, RESPAWN_DELAY_MS);
    respawnTimeoutsRef.current.set(id, timeoutId);
  }, [clearRespawn]);

  const resetPlayfield = useCallback(() => {
    window.clearTimeout(chompTimeoutRef.current);
    for (const timeoutId of respawnTimeoutsRef.current.values()) {
      window.clearTimeout(timeoutId);
    }
    respawnTimeoutsRef.current.clear();
    hoveredIdRef.current = null;
    lastPosRef.current = null;
    eatenIdsRef.current = new Set();
    setActive(false);
    setAngle(0);
    setChomping(false);
    setEatenIds(new Set());
  }, []);

  useEffect(() => {
    if (playable) return;
    resetPlayfield();
  }, [playable, resetPlayfield]);

  useEffect(() => {
    return () => {
      window.clearTimeout(chompTimeoutRef.current);
      for (const timeoutId of respawnTimeoutsRef.current.values()) {
        window.clearTimeout(timeoutId);
      }
      respawnTimeoutsRef.current.clear();
    };
  }, []);

  function hitDotId(clientX: number, clientY: number) {
    const dots = playfieldRef.current?.querySelectorAll<SVGGElement>("[data-dot-id]");
    if (!dots) return null;

    for (const dot of dots) {
      const rect = dot.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX < rect.right &&
        clientY >= rect.top &&
        clientY < rect.bottom
      ) {
        return dot.dataset.dotId ?? null;
      }
    }

    return null;
  }

  function chomp() {
    window.clearTimeout(chompTimeoutRef.current);
    setChomping(true);
    chompTimeoutRef.current = window.setTimeout(() => {
      setChomping(false);
    }, CHOMP_MS);
  }

  function eat(id: string) {
    if (eatenIdsRef.current.has(id)) return;
    eatenIdsRef.current.add(id);
    setEatenIds(new Set(eatenIdsRef.current));
    chomp();
  }

  function updateDirection(clientX: number, clientY: number) {
    const last = lastPosRef.current;
    lastPosRef.current = { x: clientX, y: clientY };
    if (!last) return;

    const dx = clientX - last.x;
    const dy = clientY - last.y;
    if (dx * dx + dy * dy < MOVE_THRESHOLD_PX * MOVE_THRESHOLD_PX) return;
    setAngle(Math.atan2(dy, dx));
  }

  function updateHoveredDot(clientX: number, clientY: number) {
    const nextId = hitDotId(clientX, clientY);
    const prevId = hoveredIdRef.current;
    if (nextId === prevId) return;

    if (prevId) scheduleRespawn(prevId);
    if (nextId) {
      clearRespawn(nextId);
      eat(nextId);
    }
    hoveredIdRef.current = nextId;
  }

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (!playable) return;
    setActive(true);
    setPos({ x: event.clientX, y: event.clientY });
    updateDirection(event.clientX, event.clientY);
    updateHoveredDot(event.clientX, event.clientY);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!playable) return;
    setActive(true);
    setPos({ x: event.clientX, y: event.clientY });
    updateDirection(event.clientX, event.clientY);
    updateHoveredDot(event.clientX, event.clientY);
  }

  function handlePointerLeave() {
    if (!playable) return;
    const hoveredId = hoveredIdRef.current;
    if (hoveredId) scheduleRespawn(hoveredId);
    hoveredIdRef.current = null;
    lastPosRef.current = null;
    window.clearTimeout(chompTimeoutRef.current);
    setActive(false);
    setAngle(0);
    setChomping(false);
  }

  return (
    <div
      ref={playfieldRef}
      role="presentation"
      aria-hidden
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "flex flex-col items-center justify-center px-2 py-12 text-gray-200 lg:px-2.5 lg:py-16",
        playable && active && "cursor-none",
        hideOnMobile && "hidden lg:flex",
        hideOnDesktop && "lg:hidden",
        className,
      )}
    >
      <SectionSeparatorMobileDots className="lg:hidden" />
      <SectionSeparatorDesktopDots className="hidden lg:block" eatenIds={eatenIds} />
      {playable && active ? (
        <div
          className="pointer-events-none fixed z-50"
          style={{
            left: pos.x,
            top: pos.y,
            transform: `translate(-50%, -50%) rotate(${angle}rad)`,
          }}
        >
          <Pacman chomping={chomping} />
        </div>
      ) : null}
    </div>
  );
}
