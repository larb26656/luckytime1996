"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { BrandLogo } from "@/components/BrandLogo";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

const SCROLL_THRESHOLD = 24;

function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("hashchange", onStoreChange);
  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("hashchange", onStoreChange);
  };
}

function getScrolledSnapshot() {
  return window.scrollY > SCROLL_THRESHOLD;
}

function getServerScrolledSnapshot() {
  return false;
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-4" aria-hidden="true">
      <span
        className={`absolute left-0 h-px w-full bg-ink transition-transform duration-200 ${
          open ? "top-1.5 rotate-45" : "top-0"
        }`}
      />
      <span
        className={`absolute top-1.5 left-0 h-px w-full bg-ink transition-opacity duration-200 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute left-0 h-px w-full bg-ink transition-transform duration-200 ${
          open ? "top-1.5 -rotate-45" : "top-3"
        }`}
      />
    </span>
  );
}

export function Navbar() {
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolledSnapshot,
    getServerScrolledSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    function onResize() {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[padding,background-color,border-color,backdrop-filter] duration-300 motion-reduce:transition-none ${
        isScrolled
          ? "border-b border-transparent bg-transparent px-4 pt-3 md:px-6"
          : "border-b border-white/50 bg-canvas/60 backdrop-blur-xl backdrop-saturate-150"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex w-full items-center justify-between transition-[max-width,height,padding,border-radius,border-color,background-color,box-shadow] duration-300 motion-reduce:transition-none ${
          isScrolled
            ? "h-12 w-full max-w-nav rounded-full border border-white/55 bg-canvas/55 px-4 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl backdrop-saturate-150 md:w-fit md:max-w-none md:gap-10 md:px-5"
            : "h-16 w-full max-w-nav px-6 md:px-8"
        }`}
      >
        <a
          href="#home"
          aria-label="Home"
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <BrandLogo variant="dark" preload />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-sans text-body text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
        >
          <MenuIcon open={isOpen} />
        </button>
      </nav>

      {isOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className={`mx-auto mt-2 w-full max-w-nav border border-white/55 bg-canvas/60 px-3 py-2 backdrop-blur-xl backdrop-saturate-150 md:hidden ${
            isScrolled
              ? "rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              : "rounded-none border-x-0"
          }`}
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 font-sans text-body text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
