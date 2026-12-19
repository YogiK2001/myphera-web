"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface IndexEntry {
  index: string;
  title: string;
  meta?: string;
  body: string;
  details?: string[];
}

export default function EditorialIndex({
  entries,
  defaultOpen = 0,
}: {
  entries: IndexEntry[];
  defaultOpen?: number | null;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpen);

  return (
    <div className="border-t border-hairline">
      {entries.map((entry, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={entry.index} className="border-b border-hairline">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-4 py-6 text-left sm:py-7"
            >
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="w-10 shrink-0 text-xs font-medium tracking-[0.2em] text-brass">
                  {entry.index}
                </span>
                <div>
                  <h3 className="font-display text-[28px] leading-[1.1] text-ink transition-colors group-hover:text-kumkum sm:text-[34px]">
                    {entry.title}
                  </h3>
                  {entry.meta && (
                    <p className="mt-1 text-[11px] font-medium tracking-[0.16em] uppercase text-stone">
                      {entry.meta}
                    </p>
                  )}
                </div>
              </div>

              <span className="mt-1.5 shrink-0 text-ink/70 transition-colors group-hover:text-kumkum">
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="pb-7 sm:pl-[72px] sm:pr-12">
                <p className="font-editorial text-[17px] leading-[1.7] text-stone sm:text-[18px]">
                  {entry.body}
                </p>
                {entry.details && entry.details.length > 0 && (
                  <ul className="mt-5 space-y-2 border-l border-brass/60 pl-4">
                    {entry.details.map((d) => (
                      <li
                        key={d}
                        className="text-sm leading-relaxed text-ink/85"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
