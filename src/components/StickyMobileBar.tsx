"use client";

import { useEffect, useState } from "react";
import { CalendarHeart, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";

export default function StickyMobileBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const inquireEl = document.getElementById("inquire");
      let nearForm = false;
      if (inquireEl) {
        const rect = inquireEl.getBoundingClientRect();
        nearForm = rect.top < window.innerHeight * 0.75;
      }
      setVisible(y > 420 && !nearForm);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const quickWhatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Namaste Dr. Reeta ji, we came across MyPhera and would love to check your availability for our upcoming wedding ceremony."
  )}`;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-sand/90 bg-ivory/95 px-4 py-3 backdrop-blur-md shadow-[0_-8px_30px_rgba(35,28,26,0.08)] transition-all duration-300 md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href="#inquire"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-sindoor px-4 py-3 text-sm font-semibold text-ivory shadow-sm active:scale-[0.98]"
        >
          <CalendarHeart className="h-4 w-4" />
          Check Wedding Date
        </a>
        <a
          href={quickWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Inquire on WhatsApp"
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-sage/30 bg-sage/10 px-4 py-3 text-sm font-semibold text-sage active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
