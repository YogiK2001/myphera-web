"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SAPTAPADI_VOWS } from "@/data/content";

export default function SaptapadiExplorer() {
  const [active, setActive] = useState(0);
  const current = SAPTAPADI_VOWS[active];

  const prev = () =>
    setActive((i) => (i === 0 ? SAPTAPADI_VOWS.length - 1 : i - 1));
  const next = () =>
    setActive((i) => (i === SAPTAPADI_VOWS.length - 1 ? 0 : i + 1));

  return (
    <section
      id="saptapadi"
      className="bg-obsidian px-5 py-20 text-parchment sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Ledger Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline-dark pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-devanagari text-base text-brass-pale">
              सप्तपदी · The Seven Steps
            </p>
            <h2 className="mt-2 font-display text-[42px] leading-[1.02] tracking-tight text-parchment sm:text-6xl">
              What the Seven Pheras{" "}
              <span className="italic text-brass-pale">Actually Promise</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-parchment/70">
            In a MyPhera ceremony, no vow passes untranslated. Tap each step
            below to read how Dr. Reeta brings the ancient Saptapadi alive.
          </p>
        </div>

        {/* Roman Numeral Step Selector — Mobile Swipeable Hairline Tabs */}
        <div
          role="tablist"
          aria-label="Seven Pheras"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar sm:gap-3"
        >
          {SAPTAPADI_VOWS.map((vow, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={vow.roman}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(idx)}
                className={`flex shrink-0 items-baseline gap-2 border px-4 py-2.5 text-left transition-all ${
                  isSelected
                    ? "border-brass bg-brass/12 text-parchment"
                    : "border-hairline-dark bg-transparent text-parchment/55 hover:border-parchment/35 hover:text-parchment"
                }`}
              >
                <span className="font-display text-xl leading-none">
                  {vow.roman}
                </span>
                <span className="hidden text-[11px] tracking-[0.14em] uppercase sm:inline">
                  {vow.sanskrit}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Vow Editorial Reading Stage */}
        <div className="mt-10 grid items-end gap-8 border-t border-hairline-dark pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="block font-display text-[84px] leading-[0.82] text-brass/25 sm:text-[116px]">
              {current.roman}
            </span>
            <p className="mt-4 font-devanagari text-2xl text-brass-pale">
              {current.devanagari}
            </p>
            <p className="mt-1 text-xs tracking-[0.2em] uppercase text-parchment/55">
              {current.sanskrit} — Step {active + 1} of 7
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-brass-pale">
              {current.theme}
            </p>
            <blockquote className="mt-4 font-editorial text-2xl leading-[1.42] text-parchment sm:text-[34px] sm:leading-[1.34]">
              &ldquo;{current.meaning}&rdquo;
            </blockquote>

            <div className="mt-10 flex items-center justify-between border-t border-hairline-dark pt-6">
              <span className="text-xs tracking-[0.14em] uppercase text-parchment/50">
                Explained live in Hindi &amp; English
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous phera"
                  className="flex h-10 w-10 items-center justify-center border border-hairline-dark text-parchment/80 transition-colors hover:border-brass hover:text-brass-pale"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next phera"
                  className="flex h-10 w-10 items-center justify-center border border-hairline-dark text-parchment/80 transition-colors hover:border-brass hover:text-brass-pale"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
