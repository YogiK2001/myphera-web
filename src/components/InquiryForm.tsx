"use client";

import { useState, FormEvent } from "react";
import { MessageCircle, CheckCircle2, Copy, Check } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { SITE_CONFIG } from "@/data/content";

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [ceremonyType, setCeremonyType] = useState("Vivah Sanskar & Pheras");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildMessage = () => {
    const formattedDate = date || "Flexible / TBD";
    const formattedCity = city.trim() || "To be decided";
    const lines = [
      `Namaste Dr. Reeta ji 🙏`,
      `We would love to check your availability for our upcoming ceremony via MyPhera.`,
      ``,
      `• Name: ${name.trim()}`,
      `• Ceremony: ${ceremonyType}`,
      `• Wedding Date: ${formattedDate}`,
      `• City / Venue: ${formattedCity}`,
    ];
    if (notes.trim()) {
      lines.push(`• Note: ${notes.trim()}`);
    }
    lines.push(``, `Looking forward to connecting with you.`);
    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      buildMessage()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="rounded-3xl border border-marigold/35 bg-white p-6 shadow-[0_18px_50px_rgba(35,28,26,0.08)] sm:p-8 lg:p-10">
      {submitted ? (
        <div className="py-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/10 text-sage">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-serif text-3xl font-semibold text-ink">
            Inquiry Ready on WhatsApp
          </h3>
          <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-muted">
            Your wedding details have been formatted for{" "}
            <strong className="text-ink">{SITE_CONFIG.founderName}</strong>. If
            WhatsApp didn&apos;t open automatically, tap below or copy your message
            to send via Instagram DM.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                buildMessage()
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sage px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp Message
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sand bg-ivory px-5 py-3.5 text-sm font-semibold text-ink hover:bg-almond"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-sage" />
                  Copied Details
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Message
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-5 text-xs font-medium text-muted underline underline-offset-4 hover:text-sindoor"
          >
            Edit inquiry details
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="mb-2">
            <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold">
              Check Availability
            </span>
            <h3 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-[34px]">
              Reserve Your Sacred Date
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-[15px]">
              Share a few details below — your inquiry opens directly in WhatsApp
              for a personal response from Dr. Reeta Maheshwari.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-semibold tracking-wide uppercase text-ink/80"
              >
                Your Name *
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ananya & Kabir"
                className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 focus:border-sindoor focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="date"
                className="mb-1.5 block text-xs font-semibold tracking-wide uppercase text-ink/80"
              >
                Wedding Date
              </label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-[15px] text-ink focus:border-sindoor focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="city"
                className="mb-1.5 block text-xs font-semibold tracking-wide uppercase text-ink/80"
              >
                City / Wedding Venue *
              </label>
              <input
                id="city"
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., New Delhi / Udaipur / Mumbai"
                className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 focus:border-sindoor focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ceremony"
                className="mb-1.5 block text-xs font-semibold tracking-wide uppercase text-ink/80"
              >
                Ceremony Type
              </label>
              <select
                id="ceremony"
                value={ceremonyType}
                onChange={(e) => setCeremonyType(e.target.value)}
                className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-[15px] text-ink focus:border-sindoor focus:bg-white focus:outline-none"
              >
                <option>Vivah Sanskar &amp; Pheras</option>
                <option>Inter-Regional / Fusion Wedding</option>
                <option>Destination Wedding Ceremony</option>
                <option>Engagement / Other Sanskar</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="notes"
              className="mb-1.5 block text-xs font-semibold tracking-wide uppercase text-ink/80"
            >
              Anything special you&apos;d like us to know? (Optional)
            </label>
            <textarea
              id="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Daytime pheras, English + Hindi explanations, approx. guest count..."
              className="w-full resize-none rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 focus:border-sindoor focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-sindoor px-6 py-4 text-sm font-semibold tracking-wide text-ivory shadow-md transition-all hover:bg-sindoor-dark active:scale-[0.99] sm:text-[15px]"
          >
            <MessageCircle className="h-4 w-4" />
            Check Availability on WhatsApp
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted">
            <span>Prefer Instagram?</span>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-sindoor hover:underline"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              Message {SITE_CONFIG.instagramHandle}
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
