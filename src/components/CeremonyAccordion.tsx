"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { CEREMONY_OFFERINGS } from "@/data/content";

export default function CeremonyAccordion() {
  const [openId, setOpenId] = useState<string>(CEREMONY_OFFERINGS[0].id);

  return (
    <div className="space-y-3.5">
      {CEREMONY_OFFERINGS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "border-marigold/60 bg-white shadow-[0_8px_28px_rgba(35,28,26,0.05)]"
                : "border-sand/90 bg-white/65 hover:bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-6"
            >
              <div>
                <span className="inline-block rounded-full bg-almond px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-sindoor">
                  {item.tag}
                </span>
                <h3 className="mt-2.5 font-serif text-2xl font-semibold text-ink sm:text-[26px]">
                  {item.title}
                </h3>
              </div>
              <span
                className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand transition-transform duration-300 ${
                  isOpen ? "rotate-180 bg-sindoor text-ivory border-sindoor" : "bg-ivory text-ink"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            {isOpen && (
              <div className="border-t border-sand/60 px-5 pb-6 pt-4 sm:px-6">
                <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                  {item.summary}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {item.includes.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90 sm:text-[15px]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-marigold" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
