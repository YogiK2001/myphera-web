"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { SITE_CONFIG } from "@/data/content";

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [ceremony, setCeremony] = useState("Vivah Sanskar & Pheras");
  const [notes, setNotes] = useState("");
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildMessage = () => {
    const lines = [
      `Namaste Dr. Reeta ji,`,
      `We found MyPhera and would love to inquire about your availability for our wedding ceremony.`,
      ``,
      `Name: ${name.trim()}`,
      `Ceremony: ${ceremony}`,
      `Date: ${date || "Flexible / TBD"}`,
      `City / Venue: ${city.trim() || "To be finalized"}`,
    ];
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    lines.push(``, `Warm regards.`);
    return lines.join("\n");
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildMessage()
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setReady(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore
    }
  };

  if (ready) {
    return (
      <div className="border border-hairline bg-parchment p-7 sm:p-10">
        <p className="font-devanagari text-base text-brass">शुभमस्तु</p>
        <h3 className="mt-2 font-display text-4xl leading-none text-ink">
          Your Note Is Prepared
        </h3>
        <p className="mt-3 font-editorial text-base leading-relaxed text-stone">
          Your wedding details have been formatted for{" "}
          <span className="text-ink">{SITE_CONFIG.founderName}</span>. Continue
          in WhatsApp or copy the note below to share on Instagram.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-kumkum px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-parchment transition-colors hover:bg-kumkum-deep"
          >
            <span>Open WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex items-center justify-center gap-2 border border-hairline px-5 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-ink transition-colors hover:border-ink"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-kumkum" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Note</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setReady(false)}
          className="mt-6 text-xs tracking-[0.14em] uppercase text-stone underline underline-offset-4 hover:text-kumkum"
        >
          Edit Details
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hairline bg-parchment p-6 text-ink sm:p-10"
    >
      <div className="flex items-baseline justify-between border-b border-hairline pb-4">
        <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-stone">
          Wedding Inquiry · Patrika
        </span>
        <span className="font-devanagari text-sm text-brass">निमंत्रण</span>
      </div>

      <div className="mt-7 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="couple-name"
              className="block text-[11px] font-medium tracking-[0.18em] uppercase text-stone"
            >
              Couple / Family Name *
            </label>
            <input
              id="couple-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Meera & Rohan"
              className="mt-2 w-full border-b border-hairline bg-transparent pb-2.5 font-editorial text-lg text-ink placeholder:text-stone/45 focus:border-kumkum focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="wedding-date"
              className="block text-[11px] font-medium tracking-[0.18em] uppercase text-stone"
            >
              Ceremony Date
            </label>
            <input
              id="wedding-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-2 w-full border-b border-hairline bg-transparent pb-2.5 font-editorial text-lg text-ink focus:border-kumkum focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="wedding-city"
              className="block text-[11px] font-medium tracking-[0.18em] uppercase text-stone"
            >
              City or Venue *
            </label>
            <input
              id="wedding-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="New Delhi / Mumbai / Udaipur"
              className="mt-2 w-full border-b border-hairline bg-transparent pb-2.5 font-editorial text-lg text-ink placeholder:text-stone/45 focus:border-kumkum focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="ceremony-kind"
              className="block text-[11px] font-medium tracking-[0.18em] uppercase text-stone"
            >
              Ceremony
            </label>
            <select
              id="ceremony-kind"
              value={ceremony}
              onChange={(e) => setCeremony(e.target.value)}
              className="mt-2 w-full border-b border-hairline bg-transparent pb-2.5 font-editorial text-lg text-ink focus:border-kumkum focus:outline-none"
            >
              <option>Vivah Sanskar &amp; Pheras</option>
              <option>Inter-Regional / Modern Wedding</option>
              <option>Destination Wedding</option>
              <option>Engagement / Family Sanskar</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="ceremony-notes"
            className="block text-[11px] font-medium tracking-[0.18em] uppercase text-stone"
          >
            A Brief Note (Optional)
          </label>
          <textarea
            id="ceremony-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Daytime pheras, language preference, or traditions you'd love to honor..."
            className="mt-2 w-full resize-none border-b border-hairline bg-transparent pb-2 font-editorial text-lg text-ink placeholder:text-stone/45 focus:border-kumkum focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-kumkum px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-parchment transition-colors hover:bg-kumkum-deep active:scale-[0.99]"
        >
          <span>Send Inquiry via WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <a
          href={SITE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-stone hover:text-kumkum"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
          <span>Or DM {SITE_CONFIG.instagramHandle}</span>
        </a>
      </div>
    </form>
  );
}
