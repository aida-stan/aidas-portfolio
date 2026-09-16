"use client";

import { useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

export function WiggleEmoji({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const [take, setTake] = useState(0);

  function play() {
    setTake((n) => n + 1);
  }

  function handlePointerEnter(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType === "mouse") play();
  }

  function handlePointerUp(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse") play();
  }

  return (
    <span
      aria-hidden
      className={cn(
        "inline-block origin-bottom cursor-pointer touch-manipulation select-none motion-reduce:animate-none",
        take % 2 === 0 ? "animate-wiggle" : "animate-wiggle-again",
        className,
      )}
      onPointerEnter={handlePointerEnter}
      onPointerUp={handlePointerUp}
    >
      {children}
    </span>
  );
}
