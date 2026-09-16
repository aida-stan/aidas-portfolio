"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Menu } from "@/components/ui/icons/Menu";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

const SCROLL_THRESHOLD = 64;
const TOP_OFFSET = 10;

const desktopLinkClass =
  "px-6 py-8 text-lg font-medium text-gray-800 transition-colors hover:text-accent-900 focus-visible:text-accent-900";

export function TopNav() {
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;

      if (current <= TOP_OFFSET) {
        setVisible(true);
      } else if (current > lastScrollY.current && current > SCROLL_THRESHOLD) {
        setVisible(false);
      } else if (current < lastScrollY.current) {
        setVisible(true);
      }

      lastScrollY.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-header-hidden", !visible);
    return () => document.documentElement.removeAttribute("data-header-hidden");
  }, [visible]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
    }

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-white shadow-[0_4px_2px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-in-out",
          !visible && "-translate-y-full",
        )}>
        <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
          <div className="flex items-center justify-between">
            <a
              href="/"
              className="flex items-center gap-3 py-4 transition-opacity hover:opacity-70">
              <span className="relative size-8 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/images/aida-profile.jpg"
                  alt=""
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </span>
              <span className="text-lg font-medium text-gray-1000">Aida Stan</span>
            </a>

            <nav
              className="hidden flex-1 items-center justify-center lg:flex"
              aria-label="Main">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={desktopLinkClass}>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden lg:block">
              <Button
                variant="primary"
                href="/#contact"
                className="w-auto flex-none px-10">
                Get in touch
              </Button>
            </div>

            <button
              type="button"
              className="p-2 text-gray-1000 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}>
              <Menu open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-(--header-height) z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={closeMenu}
          />

          <nav
            id="mobile-nav-drawer"
            className="absolute top-0 right-0 flex h-full w-[80%] flex-col bg-white px-6 pt-4 pb-8 shadow-[0_4px_2px_rgba(0,0,0,0.25)]"
            aria-label="Main">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-gray-200 py-5 text-lg font-medium text-gray-800"
                onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
