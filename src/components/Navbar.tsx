"use client";

import { useState, useEffect } from "react";
import { Menu, X, CalendarHeart } from "lucide-react";

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#about", label: "Dr. Reeta" },
  { href: "#ceremonies", label: "Ceremonies" },
  { href: "#weddings", label: "Weddings" },
  { href: "#faqs", label: "FAQs" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/92 backdrop-blur-md border-b border-sand/80 shadow-[0_4px_24px_rgba(35,28,26,0.04)]"
          : "bg-ivory/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a href="#" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-tight text-sindoor sm:text-[26px]">
            MyPhera
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-[0.16em] uppercase text-muted">
            by Dr. Reeta Maheshwari
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-sindoor"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="#inquire"
            className="inline-flex items-center gap-1.5 rounded-full bg-sindoor px-4 py-2 text-xs font-semibold tracking-wide text-ivory shadow-sm transition-all hover:bg-sindoor-dark active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <CalendarHeart className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>Check Date</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-white/70 text-ink transition-colors hover:bg-almond md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {open && (
        <div className="border-t border-sand/80 bg-ivory px-5 pb-6 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col divide-y divide-sand/60" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3.5 text-base font-medium text-ink transition-colors hover:text-sindoor"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-2">
            <a
              href="#inquire"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-sindoor px-5 py-3.5 text-sm font-semibold text-ivory shadow-sm"
            >
              <CalendarHeart className="h-4 w-4" />
              Check Your Wedding Date
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
