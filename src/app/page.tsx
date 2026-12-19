import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import SaptapadiExplorer from "@/components/SaptapadiExplorer";
import EditorialIndex from "@/components/EditorialIndex";
import InquiryForm from "@/components/InquiryForm";
import StickyMobileBar from "@/components/StickyMobileBar";
import InstagramIcon from "@/components/InstagramIcon";
import {
  CEREMONY_OFFERINGS,
  DOCTOR_LEDGER,
  EDITORIAL_PLATES,
  FAQS,
  FILM_REELS,
  SITE_CONFIG,
} from "@/data/content";

export default function HomePage() {
  const faqEntries = FAQS.map((f) => ({
    index: f.index,
    title: f.question,
    body: f.answer,
  }));

  return (
    <div className="min-h-screen bg-parchment text-ink pb-14 md:pb-0">
      <Navbar />

      <main>
        {/* ================= CHAPTER 0: EDITORIAL COVER HERO ================= */}
        <section className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden bg-obsidian text-parchment">
          {/* Portrait photograph tailored for mobile viewports */}
          <Image
            src="/images/hero-tivoli.jpg"
            alt="Dr. Reeta Maheshwari officiating a sunlit Vivah Sanskar under floral garlands at Tivoli, New Delhi"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top sm:hidden"
          />
          {/* Landscape sacred-fire photograph tailored for tablet & desktop viewports */}
          <Image
            src="/images/ceremony-booklet.jpg"
            alt="Dr. Reeta Maheshwari guiding Deeksha and Raunaq through wedding vows beside the sacred Agni at Sattvik, New Delhi"
            fill
            priority
            sizes="100vw"
            className="hidden object-cover object-center sm:block"
          />

          {/* Smoked editorial vignette — keeps faces clear while anchoring typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/25"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-brass-pale">
                  {SITE_CONFIG.founderName} &nbsp;·&nbsp; {SITE_CONFIG.credentials}
                </p>

                <h1 className="mt-4 font-display text-[56px] leading-[0.94] tracking-tight text-parchment sm:text-[82px] lg:text-[98px]">
                  Pheras you will{" "}
                  <span className="italic text-brass-pale">actually</span>{" "}
                  remember.
                </h1>
              </div>

              <div className="lg:col-span-4 lg:pb-2">
                <p className="font-editorial text-lg leading-relaxed text-parchment/85 sm:text-[19px]">
                  Authentic Vedic <em>Vivah Sanskar</em>, gently translated in
                  Hindi and English so couples and elders share every single vow.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-white/20 pt-5">
                  <a
                    href="#inquire"
                    className="inline-flex items-center gap-2 bg-kumkum px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-parchment transition-colors hover:bg-kumkum-deep"
                  >
                    <span>Check Wedding Date</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href="#films"
                    className="inline-flex items-center gap-2 border-b border-brass-pale/70 pb-1 text-xs font-medium tracking-[0.16em] uppercase text-parchment/90 transition-colors hover:text-brass-pale"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>20.1K Reel</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Hairline Ledger Strip */}
          <div className="relative z-10 border-t border-white/15 bg-obsidian/70 backdrop-blur-xs">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3.5 text-[11px] tracking-[0.18em] uppercase text-parchment/75 sm:px-8">
              <span>{SITE_CONFIG.regions}</span>
              <span className="hidden sm:inline">Sanskrit · Hindi · English</span>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brass-pale hover:underline"
              >
                Instagram {SITE_CONFIG.instagramHandle} ↗
              </a>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 1: THE OPENING LETTER ================= */}
        <section className="px-5 py-20 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-devanagari text-xl text-kumkum">विवाह संस्कार</p>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-stone">
                Chapter 01 — The Premise
              </p>
              <div className="mt-5 h-px w-14 bg-brass" />
            </div>

            <div className="lg:col-span-8">
              <p className="font-editorial text-[24px] leading-[1.48] text-ink sm:text-[32px] sm:leading-[1.42]">
                Most Indian weddings spend months perfecting the floral mandap,
                yet the sacred hour at its center passes in hurried chants
                almost nobody understands.
              </p>
              <p className="mt-6 max-w-2xl font-editorial text-lg leading-[1.75] text-stone sm:text-[19px]">
                <em>MyPhera</em> was created to give that hour back to you.
                Without losing a single syllable of Vedic authenticity, each
                step is spoken calmly on a wireless microphone, explained with
                warmth, and shaped so both sets of parents—and every guest in
                the room—feel deeply moved.
              </p>
              <p className="mt-8 font-display text-3xl italic text-kumkum">
                — Dr. Reeta Maheshwari
              </p>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 2: INTERACTIVE SEVEN VOWS (SAPTAPADI) ================= */}
        <SaptapadiExplorer />

        {/* ================= CHAPTER 3: CEREMONY FILMS (CONTACT SHEET) ================= */}
        <section
          id="films"
          className="border-b border-hairline px-5 py-20 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-7 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-brass">
                  Chapter 03 — In Motion
                </p>
                <h2 className="mt-2 font-display text-[44px] leading-[0.98] text-ink sm:text-6xl">
                  Hear the Voice in the{" "}
                  <span className="italic text-kumkum">Mandap</span>
                </h2>
              </div>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] uppercase text-ink hover:text-kumkum"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>All Reels on {SITE_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-12">
              {FILM_REELS.map((reel) => (
                <a
                  key={reel.index}
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="mb-3 flex items-center justify-between text-[11px] font-medium tracking-[0.18em] uppercase text-stone">
                    <span>
                      {reel.index} — {reel.venue}
                    </span>
                    <span className="text-kumkum">{reel.stats}</span>
                  </div>

                  <div className="relative aspect-[4/4] w-full overflow-hidden border border-hairline bg-obsidian sm:aspect-[16/11]">
                    <Image
                      src={reel.image}
                      alt={reel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-obsidian/25 transition-colors duration-500 group-hover:bg-obsidian/15" />

                    <div className="absolute bottom-5 left-5 flex items-center gap-3 bg-obsidian/85 px-4 py-2.5 text-parchment backdrop-blur-xs">
                      <Play className="h-3.5 w-3.5 fill-brass-pale text-brass-pale" />
                      <span className="text-[11px] font-medium tracking-[0.18em] uppercase">
                        Watch on Instagram
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-3xl leading-tight text-ink transition-colors group-hover:text-kumkum">
                        {reel.title}
                      </h3>
                      <p className="mt-1.5 font-editorial text-base leading-relaxed text-stone">
                        {reel.caption}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1.5 h-5 w-5 shrink-0 text-stone transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-kumkum" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 4: THE PHYSICIAN & THE PUROHITA ================= */}
        <section
          id="purohita"
          className="border-b border-hairline bg-parchment-deep/55 px-5 py-20 sm:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12">
            {/* Editorial Plate: Elder Respect */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/4] w-full overflow-hidden border border-hairline bg-parchment sm:aspect-[4/5]">
                <Image
                  src="/images/family-blessings.jpg"
                  alt="Family elder greeting Dr. Reeta Maheshwari with folded hands after the Vivah Sanskar at Sattvik, New Delhi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-stone">
                <span>Sattvik, New Delhi</span>
                <span>Gratitude After the Pheras</span>
              </div>
            </div>

            {/* Bio + Architectural Ledger */}
            <div className="lg:col-span-6 lg:pt-4">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-brass">
                Chapter 04 — The Officiant
              </p>
              <h2 className="mt-2 font-display text-[46px] leading-[0.98] text-ink sm:text-6xl">
                A Physician&apos;s Calm.{" "}
                <span className="italic text-kumkum">
                  A Purohita&apos;s Devotion.
                </span>
              </h2>

              <div className="mt-6 space-y-4 font-editorial text-[18px] leading-[1.72] text-stone">
                <p>
                  <strong className="font-medium text-ink">
                    Dr. Reeta Maheshwari
                  </strong>{" "}
                  brings an extraordinary dual calling to the wedding mandap: the
                  composure and empathy of an{" "}
                  <strong className="font-medium text-ink">
                    MBBS, MD doctor
                  </strong>
                  , and the formal scriptural grounding of a{" "}
                  <strong className="font-medium text-ink">
                    Certified Purohita
                  </strong>
                  .
                </p>
                <p>
                  For modern couples, she offers inclusivity without losing
                  heritage. For parents and grandparents, she offers immediate
                  dignity, clear pronunciation, and reverence for tradition.
                </p>
              </div>

              {/* Clean Hairline Credentials Ledger */}
              <dl className="mt-9 border-t border-hairline">
                {DOCTOR_LEDGER.map((row) => (
                  <div
                    key={row.key}
                    className="flex flex-col justify-between gap-1 border-b border-hairline py-3.5 sm:flex-row sm:items-baseline"
                  >
                    <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-stone">
                      {row.key}
                    </dt>
                    <dd className="font-editorial text-base font-medium text-ink sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 5: ASYMMETRIC WEDDING MONOGRAPH ================= */}
        <section
          id="journal"
          className="border-b border-hairline px-5 py-20 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-7 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-brass">
                  Chapter 05 — Monograph
                </p>
                <h2 className="mt-2 font-display text-[44px] leading-[0.98] text-ink sm:text-6xl">
                  From Recent{" "}
                  <span className="italic text-kumkum">Mandaps</span>
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-stone">
                Intimate gardens in New Delhi, floral courtyards, and destination
                resorts across Igatpuri and Mumbai.
              </p>
            </div>

            {/* Staggered Asymmetric 2-Column Editorial Plates */}
            <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-10">
              {EDITORIAL_PLATES.map((item, idx) => {
                const colSpan =
                  idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
                const topOffset = idx === 1 ? "md:mt-16" : "";
                return (
                  <figure
                    key={item.plate}
                    className={`${colSpan} ${topOffset}`}
                  >
                    <div className="mb-2.5 flex items-center justify-between text-[10px] font-medium tracking-[0.2em] uppercase text-stone">
                      <span>{item.plate}</span>
                      <span>{item.venue}</span>
                    </div>
                    <div
                      className={`relative ${item.aspect} w-full overflow-hidden border border-hairline bg-parchment-deep`}
                    >
                      <Image
                        src={item.image}
                        alt={`${item.title} at ${item.venue}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                      />
                    </div>
                    <figcaption className="mt-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <span className="font-display text-2xl text-ink">
                        {item.title}
                      </span>
                      <span className="font-editorial text-sm italic text-stone">
                        {item.note}
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 6: CEREMONIES & PARENT QUESTIONS ================= */}
        <section id="ceremonies" className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-brass">
                  Chapter 06 — Offerings
                </p>
                <h2 className="mt-2 font-display text-[44px] leading-[0.98] text-ink sm:text-5xl">
                  How We{" "}
                  <span className="italic text-kumkum">Prepare</span>
                </h2>
                <p className="mt-4 font-editorial text-base leading-relaxed text-stone">
                  Every ceremony begins long before the wedding morning—with a
                  calm conversation between Dr. Reeta, the couple, and both
                  families.
                </p>
              </div>
              <div className="lg:col-span-8">
                <EditorialIndex entries={CEREMONY_OFFERINGS} defaultOpen={0} />
              </div>
            </div>

            {/* Parent & Planner Questions */}
            <div
              id="questions"
              className="mt-24 grid gap-10 border-t border-hairline pt-20 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-brass">
                  For Parents &amp; Planners
                </p>
                <h2 className="mt-2 font-display text-[44px] leading-[0.98] text-ink sm:text-5xl">
                  Thoughtful{" "}
                  <span className="italic text-kumkum">Questions</span>
                </h2>
                <p className="mt-4 font-editorial text-base leading-relaxed text-stone">
                  Everything elders and wedding planners usually ask before
                  confirming a date.
                </p>
              </div>
              <div className="lg:col-span-8">
                <EditorialIndex entries={faqEntries} defaultOpen={null} />
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 7: PATRIKA BOOKING INQUIRY ================= */}
        <section
          id="inquire"
          className="bg-obsidian px-5 py-20 text-parchment sm:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-devanagari text-xl text-brass-pale">शुभमस्तु</p>
              <h2 className="mt-3 font-display text-[48px] leading-[0.96] text-parchment sm:text-6xl">
                Reserve Your{" "}
                <span className="italic text-brass-pale">Sacred Date</span>
              </h2>
              <p className="mt-5 font-editorial text-lg leading-relaxed text-parchment/75">
                Because Dr. Reeta personally prepares with every couple and
                family, only a select number of weddings are accepted each
                season. Share your date and venue to begin a warm conversation
                on WhatsApp.
              </p>

              <div className="mt-8 space-y-2.5 border-t border-hairline-dark pt-6 text-xs tracking-[0.16em] uppercase text-parchment/65">
                <p>{SITE_CONFIG.regions}</p>
                <p>
                  Instagram:{" "}
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brass-pale hover:underline"
                  >
                    {SITE_CONFIG.instagramHandle} ↗
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm />
            </div>
          </div>
        </section>
      </main>

      {/* ================= QUIET LETTERPRESS FOOTER ================= */}
      <footer className="border-t border-hairline bg-parchment px-5 py-12 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-3xl leading-none text-ink">
              MyPhera
            </p>
            <p className="mt-1.5 text-xs tracking-[0.14em] uppercase text-stone">
              {SITE_CONFIG.founderName} · {SITE_CONFIG.credentials}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[11px] font-medium tracking-[0.16em] uppercase text-stone">
            <a href="#saptapadi" className="hover:text-kumkum">
              Seven Vows
            </a>
            <a href="#films" className="hover:text-kumkum">
              Films
            </a>
            <a href="#purohita" className="hover:text-kumkum">
              Dr. Reeta
            </a>
            <a href="#journal" className="hover:text-kumkum">
              Weddings
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-kumkum hover:underline"
            >
              @myphera ↗
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-6xl flex-col justify-between gap-2 border-t border-hairline pt-5 text-[11px] text-stone/80 sm:flex-row">
          <span>© 2026 MyPhera by Dr. Reeta Maheshwari.</span>
          <span className="font-devanagari text-brass">
            सप्तपदी · विवाह संस्कार
          </span>
        </div>
      </footer>

      <StickyMobileBar />
    </div>
  );
}
