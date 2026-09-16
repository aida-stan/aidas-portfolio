"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollBehavior() {
  return prefersReducedMotion() ? "auto" : "smooth";
}

function scrollToHash(hash: string, updateHistory: boolean) {
  const target = document.querySelector(hash);
  if (!(target instanceof HTMLElement)) return false;

  target.scrollIntoView({
    behavior: scrollBehavior(),
    block: "start",
  });

  if (updateHistory && window.location.hash !== hash) {
    history.pushState(null, "", hash);
  }

  return true;
}

export function scrollToTop(updateHistory: boolean) {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });

  if (updateHistory && window.location.hash) {
    history.pushState(null, "", window.location.pathname);
  }
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element).closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.origin !== window.location.origin) return;

      const { hash, pathname: hrefPathname } = anchor;
      if (hrefPathname !== window.location.pathname) return;

      if (hash) {
        const target = document.querySelector(hash);
        if (!(target instanceof HTMLElement)) return;
        event.preventDefault();
        scrollToHash(hash, true);
        return;
      }

      if (hrefPathname !== "/") return;

      event.preventDefault();
      scrollToTop(true);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;

    const frame = requestAnimationFrame(() => {
      scrollToHash(window.location.hash, false);
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
