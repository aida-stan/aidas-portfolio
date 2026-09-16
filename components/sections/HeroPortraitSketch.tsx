"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { cn } from "@/lib/utils";

const OVERFLOW_PX = 24;
const STROKE_WIDTH_PX = 4;
const HOLD_MS = 6_000;
const FADE_MS = 700;
const MIN_POINT_GAP = 0.12;

type Point = { x: number; y: number };

type Stroke = {
  id: number;
  segments: Point[][];
  fading: boolean;
};

function distanceFromCenter(point: Point) {
  return Math.hypot(point.x - 50, point.y - 50);
}

function toLocalPoint(
  svg: SVGSVGElement,
  clientX: number,
  clientY: number,
): Point {
  const rect = svg.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 100,
    y: ((clientY - rect.top) / rect.height) * 100,
  };
}

function imageRadius(svg: SVGSVGElement) {
  const size = Math.min(svg.clientWidth, svg.clientHeight);
  if (size <= 0) return 50;
  return ((size / 2 - OVERFLOW_PX) / size) * 100;
}

function pointsToPath(points: Point[]) {
  if (points.length === 0) return "";
  if (points.length === 1) {
    const [point] = points;
    return `M ${point.x} ${point.y} L ${point.x} ${point.y}`;
  }

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${points[i].x} ${points[i].y} ${midX} ${midY}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

function strokeToPath(stroke: Stroke) {
  return stroke.segments.map(pointsToPath).filter(Boolean).join(" ");
}

export function HeroPortraitSketch() {
  const drawingRef = useRef(false);
  const currentIdRef = useRef<number | null>(null);
  const skippedGapRef = useRef(false);
  const nextIdRef = useRef(0);
  const timersRef = useRef(new Map<number, number[]>());

  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [overPhoto, setOverPhoto] = useState(false);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const ids of timers.values()) {
        for (const id of ids) window.clearTimeout(id);
      }
      timers.clear();
    };
  }, []);

  function scheduleFade(strokeId: number) {
    const fadeTimer = window.setTimeout(() => {
      setStrokes((current) =>
        current.map((stroke) =>
          stroke.id === strokeId ? { ...stroke, fading: true } : stroke,
        ),
      );

      const removeTimer = window.setTimeout(() => {
        setStrokes((current) =>
          current.filter((stroke) => stroke.id !== strokeId),
        );
        timersRef.current.delete(strokeId);
      }, FADE_MS);

      const existing = timersRef.current.get(strokeId) ?? [];
      timersRef.current.set(strokeId, [...existing, removeTimer]);
    }, HOLD_MS);

    timersRef.current.set(strokeId, [fadeTimer]);
  }

  function updateHover(svg: SVGSVGElement, point: Point) {
    setOverPhoto(distanceFromCenter(point) <= imageRadius(svg));
  }

  function handlePointerDown(event: ReactPointerEvent<SVGSVGElement>) {
    const svg = event.currentTarget;
    const point = toLocalPoint(svg, event.clientX, event.clientY);
    if (distanceFromCenter(point) > imageRadius(svg)) return;

    event.preventDefault();
    try {
      svg.setPointerCapture(event.pointerId);
    } catch {
      // Untrusted or already-released pointer events can throw here.
    }
    drawingRef.current = true;
    skippedGapRef.current = false;
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    currentIdRef.current = id;
    setDrawing(true);
    setOverPhoto(true);
    setStrokes((current) => [
      ...current,
      { id, segments: [[point]], fading: false },
    ]);
  }

  function handlePointerMove(event: ReactPointerEvent<SVGSVGElement>) {
    const svg = event.currentTarget;
    const point = toLocalPoint(svg, event.clientX, event.clientY);

    if (!drawingRef.current) {
      updateHover(svg, point);
      return;
    }

    if (distanceFromCenter(point) > 50) {
      skippedGapRef.current = true;
      return;
    }

    const strokeId = currentIdRef.current;
    if (strokeId === null) return;

    setStrokes((current) =>
      current.map((stroke) => {
        if (stroke.id !== strokeId) return stroke;

        const segments = stroke.segments.map((segment) => segment.slice());
        if (skippedGapRef.current || segments.length === 0) {
          segments.push([point]);
          skippedGapRef.current = false;
          return { ...stroke, segments };
        }

        const lastSegment = segments[segments.length - 1];
        const lastPoint = lastSegment[lastSegment.length - 1];
        if (
          lastPoint &&
          Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) <
            MIN_POINT_GAP
        ) {
          return stroke;
        }

        lastSegment.push(point);
        return { ...stroke, segments };
      }),
    );
  }

  function endStroke(event: ReactPointerEvent<SVGSVGElement>) {
    if (!drawingRef.current) return;

    drawingRef.current = false;
    const strokeId = currentIdRef.current;
    currentIdRef.current = null;
    setDrawing(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const svg = event.currentTarget;
    updateHover(svg, toLocalPoint(svg, event.clientX, event.clientY));

    if (strokeId !== null) scheduleFade(strokeId);
  }

  function handlePointerLeave() {
    if (drawingRef.current) {
      skippedGapRef.current = true;
      return;
    }
    setOverPhoto(false);
  }

  const showPen = drawing || overPhoto;

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cn(
        "absolute -inset-6 z-10 touch-none select-none text-accent-900",
        showPen ? "cursor-hero-pen" : "cursor-default",
      )}
      style={
        showPen
          ? {
              cursor:
                'url("/cursors/hero-pen.png") 1 1, url("/cursors/hero-pen.svg") 1 1, crosshair',
            }
          : undefined
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endStroke}
      onPointerCancel={endStroke}
      onPointerLeave={handlePointerLeave}
    >
      <defs>
        <clipPath id="hero-portrait-sketch-clip">
          <circle cx="50" cy="50" r="50" />
        </clipPath>
      </defs>
      <rect width="100" height="100" fill="transparent" />
      <g clipPath="url(#hero-portrait-sketch-clip)">
        {strokes.map((stroke) => {
          const d = strokeToPath(stroke);
          if (!d) return null;
          return (
            <path
              key={stroke.id}
              d={d}
              fill="none"
              stroke="currentColor"
              strokeWidth={STROKE_WIDTH_PX}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              style={{
                opacity: stroke.fading ? 0 : 1,
                transition: `opacity ${FADE_MS}ms ease-out`,
              }}
            />
          );
        })}
      </g>
    </svg>
  );
}
