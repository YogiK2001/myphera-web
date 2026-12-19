"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";

export default function StickyMobileBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const inquire = document.getElementById("inquire");
      const nearForm = inquire
        ? inquire.getBoundingClientRect().top < window.innerHeight * 0.78
        : false;
      setVisible(y > 500 && !nearForm);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Namaste Dr. Reeta ji, we came across MyPhera and would love to check your availability for our wedding."
  )}`;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-brass/35 bg-obsidian/96 text-parchment backdrop-blur-md transition-all duration-300 md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="grid grid-cols-2 divide-x divide-hairline-dark">
        <a
          href="#inquire"
          className="flex items-center justify-center bg-kumkum py-4 text-[11px] font-medium tracking-[0.18em] uppercase text-parchment"
        >
          Check Date
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1 py-4 text-[11px] font-medium tracking-[0.18em] uppercase text-brass-pale"
        >
          <span>WhatsApp</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
