"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Compass } from "@/components/ui/icons/Compass";
import { cn } from "@/lib/utils";

export type CaseStudyStickyNavItem = {
  label: string;
  href?: `#${string}`;
};

type CaseStudyStickyNavProps = {
  items: CaseStudyStickyNavItem[];
};

const WIDE_QUERY = "(min-width: 1440px)";
const SWIPE_THRESHOLD = 40;

function getHeaderHeight() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-height").trim();
  return Number.parseFloat(raw) || 0;
}

function hrefToId(href: `#${string}`) {
  return href.slice(1);
}

function NavItems({ items, activeHref }: { items: CaseStudyStickyNavItem[]; activeHref: string | null }) {
  return items.map((item) => {
    const isActive = Boolean(item.href) && item.href === activeHref;
    const className = cn(
      "block w-full text-left text-sm leading-none transition-[color,font-weight] duration-200 motion-reduce:transition-none",
      isActive ? "font-bold text-gray-600" : "font-normal text-gray-500",
    );

    if (!item.href) {
      return (
        <span
          key={item.label}
          className={className}>
          {item.label}
        </span>
      );
    }

    return (
      <a
        key={item.href}
        href={item.href}
        className={className}>
        {item.label}
      </a>
    );
  });
}

export function CaseStudyStickyNav({ items }: CaseStudyStickyNavProps) {
  const panelId = useId();
  const [mounted, setMounted] = useState(false);
  const [isWide, setIsWide] = useState(false);
  const [inRange, setInRange] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);

  const startX = useRef(0);
  const startY = useRef(0);
  const tracking = useRef(false);
  const ignoreOverlayClick = useRef(false);

  const visible = mounted && inRange;

  useEffect(() => {
    const mql = window.matchMedia(WIDE_QUERY);
    const linked = items.filter((item): item is CaseStudyStickyNavItem & { href: `#${string}` } => Boolean(item.href));
    const startId = linked[0] ? hrefToId(linked[0].href) : null;
    const endId = linked.at(-1) ? hrefToId(linked.at(-1)!.href) : null;

    const update = () => {
      const wide = mql.matches;
      setIsWide(wide);

      const headerHeight = getHeaderHeight();
      const startEl = startId ? document.getElementById(startId) : null;
      const endEl = endId ? document.getElementById(endId) : null;

      const reachedStart = startEl ? startEl.getBoundingClientRect().top <= headerHeight + 8 : true;
      const pastEnd = endEl ? endEl.getBoundingClientRect().bottom <= headerHeight : false;

      setInRange(wide ? reachedStart && !pastEnd : !pastEnd);

      let current: string | null = null;
      for (const item of linked) {
        const el = document.getElementById(hrefToId(item.href));
        if (!el) continue;
        if (el.getBoundingClientRect().top <= headerHeight + 8) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    setMounted(true);
    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    mql.addEventListener("change", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mql.removeEventListener("change", update);
    };
  }, [items]);

  useEffect(() => {
    if (!inRange || isWide) setOpen(false);
  }, [inRange, isWide]);

  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    startX.current = touch.clientX;
    startY.current = touch.clientY;
    tracking.current = true;
  };

  const onTouchEnd = (event: React.TouchEvent, intent: "open" | "close") => {
    if (!tracking.current) return;
    tracking.current = false;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - startX.current;
    const dy = touch.clientY - startY.current;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;

    if (intent === "open" && dx < 0) {
      ignoreOverlayClick.current = true;
      window.setTimeout(() => {
        ignoreOverlayClick.current = false;
      }, 400);
      setOpen(true);
    }
    if (intent === "close" && dx > 0) setOpen(false);
  };

  return (
    <>
      {open && visible && (
        <button
          type="button"
          className="fixed inset-0 z-20 wide:hidden"
          aria-label="Close case study menu"
          onClick={() => {
            if (ignoreOverlayClick.current) return;
            setOpen(false);
          }}
        />
      )}

      <div
        className={cn("fixed top-0 right-0 z-30 h-dvh w-8 touch-pan-y wide:hidden", !visible && "pointer-events-none")}
        aria-hidden
        onTouchStart={onTouchStart}
        onTouchEnd={(event) => onTouchEnd(event, open ? "close" : "open")}
      />

      <button
        type="button"
        className={cn(
          "fixed top-1/2 right-0 z-30 size-10 -translate-y-1/2 rounded-l-lg bg-gray-100 p-2 text-gray-800 shadow-sticky-nav-mobile transition-[transform,opacity] duration-300 touch-pan-y motion-reduce:transition-none wide:hidden",
          !visible && "pointer-events-none opacity-0",
          open && "pointer-events-none translate-x-full opacity-0",
        )}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Open case study sections"
        tabIndex={visible && !open ? 0 : -1}
        onClick={() => setOpen(true)}
        onTouchStart={onTouchStart}
        onTouchEnd={(event) => onTouchEnd(event, "open")}>
        <Compass className="size-6" />
      </button>

      <nav
        id={panelId}
        className={cn(
          "fixed top-1/2 right-0 z-30 flex w-max -translate-y-1/2 flex-col gap-4 rounded-l-2xl bg-gray-100 p-4 transition-[transform,opacity] duration-300 touch-pan-y motion-reduce:transition-none wide:hidden",
          open && visible && "shadow-sticky-nav-mobile",
          (!visible || !open) && "pointer-events-none translate-x-full",
          !visible && "opacity-0",
        )}
        aria-label="Case study sections"
        aria-hidden={!visible || !open}
        inert={!visible || !open}
        onTouchStart={onTouchStart}
        onTouchEnd={(event) => onTouchEnd(event, "close")}>
        <NavItems
          items={items}
          activeHref={activeHref}
        />
      </nav>

      <nav
        className={cn(
          "case-study-sticky-nav fixed left-5 z-30 hidden w-max flex-col gap-4 rounded-2xl bg-gray-50 p-4 shadow-sticky-nav-desktop wide:flex",
          !visible && "pointer-events-none opacity-0",
        )}
        aria-label="Case study sections"
        aria-hidden={!visible}
        inert={!visible}>
        <NavItems
          items={items}
          activeHref={activeHref}
        />
      </nav>
    </>
  );
}
