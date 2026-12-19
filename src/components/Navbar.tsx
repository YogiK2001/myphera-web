"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";

const LINKS = [
  { href: "#saptapadi", label: "The Seven Vows" },
  { href: "#films", label: "Ceremony Films" },
  { href: "#purohita", label: "Dr. Reeta" },
  { href: "#journal", label: "Weddings" },
  { href: "#ceremonies", label: "Offerings" },
  { href: "#questions", label: "Questions" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-hairline bg-parchment/95 text-ink backdrop-blur-md"
            : "border-b border-white/12 bg-gradient-to-b from-obsidian/70 to-transparent text-parchment"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-baseline gap-2.5">
            <span className="font-display text-[28px] leading-none tracking-tight sm:text-[32px]">
              MyPhera
            </span>
            <span
              className={`hidden text-[10px] tracking-[0.22em] uppercase sm:inline ${
                scrolled ? "text-stone" : "text-parchment/70"
              }`}
            >
              Dr. Reeta Maheshwari
            </span>
          </a>

          <span
            className={`hidden font-devanagari text-sm tracking-wide lg:block ${
              scrolled ? "text-brass" : "text-brass-pale"
            }`}
          >
            विवाह संस्कार
          </span>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
              {LINKS.slice(0, 4).map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={`text-xs font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-65 ${
                    scrolled ? "text-ink" : "text-parchment/90"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <a
              href="#inquire"
              className={`inline-flex items-center gap-1 border-b pb-0.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                scrolled
                  ? "border-kumkum text-kumkum hover:opacity-75"
                  : "border-brass-pale text-parchment hover:text-brass-pale"
              }`}
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={`text-xs font-medium tracking-[0.16em] uppercase md:hidden ${
                scrolled ? "text-ink" : "text-parchment"
              }`}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Mobile Overlay */}
      {open && (
        <div className="fixed inset-0 z-[70] flex flex-col justify-between bg-obsidian px-6 py-7 text-parchment md:hidden">
          <div className="flex items-center justify-between border-b border-hairline-dark pb-5">
            <span className="font-display text-3xl leading-none">MyPhera</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex items-center gap-1.5 text-xs tracking-[0.18em] uppercase text-parchment/80"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="my-auto flex flex-col divide-y divide-hairline-dark">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4"
              >
                <span className="font-display text-4xl leading-none text-parchment">
                  {l.label}
                </span>
                <span className="text-[11px] tracking-[0.2em] text-brass-pale">
                  0{i + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-hairline-dark pt-5">
            <p className="font-devanagari text-sm text-brass-pale">
              शुभमस्तु · विवाह संस्कार
            </p>
            <a
              href="#inquire"
              onClick={() => setOpen(false)}
              className="mt-4 flex w-full items-center justify-between bg-kumkum px-5 py-4 text-xs font-medium tracking-[0.18em] uppercase text-parchment"
            >
              <span>Check Wedding Date</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
