import Image from "next/image";
import {
  ArrowUpRight,
  CalendarHeart,
  Heart,
  MapPin,
  MessageCircle,
  Play,
  Sparkles,
  Stethoscope,
  BookOpenCheck,
  Quote,
} from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import Navbar from "@/components/Navbar";
import StickyMobileBar from "@/components/StickyMobileBar";
import CeremonyAccordion from "@/components/CeremonyAccordion";
import FaqAccordion from "@/components/FaqAccordion";
import InquiryForm from "@/components/InquiryForm";
import {
  FEATURED_REELS,
  PHILOSOPHY_PILLARS,
  REAL_WEDDINGS,
  SITE_CONFIG,
  TESTIMONIALS,
  TRUST_HIGHLIGHTS,
} from "@/data/content";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory text-ink pb-20 md:pb-0">
      <Navbar />

      <main>
        {/* ================= HERO SECTION (MOBILE-FIRST EDITORIAL) ================= */}
        <section className="relative overflow-hidden px-4 pb-12 pt-6 sm:px-6 sm:pt-10 lg:px-8 lg:pb-20 lg:pt-14">
          {/* Subtle warm radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-marigold/10 blur-3xl lg:h-[420px] lg:w-[420px]"
          />

          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="order-1 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-marigold/40 bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-sindoor shadow-xs sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 text-marigold" />
                <span>{SITE_CONFIG.credentials}</span>
              </div>

              <h1 className="mt-5 font-serif text-[44px] leading-[1.06] font-semibold tracking-tight text-ink sm:text-6xl lg:text-[66px]">
                Meaningful Pheras,{" "}
                <span className="italic font-normal text-sindoor">
                  Rooted in Tradition.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted sm:mt-5 sm:text-lg">
                Thoughtfully officiated Hindu <strong className="font-semibold text-ink">Vivah Sanskar</strong>{" "}
                ceremonies where every Vedic mantra is explained with warmth, dignity, and clarity—so both the couple and elders feel truly present.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#inquire"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-sindoor px-7 py-4 text-sm font-semibold tracking-wide text-ivory shadow-md transition-all hover:bg-sindoor-dark active:scale-[0.98] sm:text-[15px]"
                >
                  <CalendarHeart className="h-4 w-4" />
                  Check Your Wedding Date
                </a>

                <a
                  href="#experience"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-sand bg-white/80 px-6 py-4 text-sm font-semibold text-ink transition-colors hover:border-marigold/60 hover:bg-almond/70 sm:text-[15px]"
                >
                  <Play className="h-3.5 w-3.5 fill-sindoor text-sindoor" />
                  Watch Ceremony Clips
                </a>
              </div>

              {/* Micro Social Proof Row */}
              <div className="mt-7 flex items-center gap-3.5 border-t border-sand/80 pt-5">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-marigold/50">
                  <Image
                    src="/images/avatar.jpg"
                    alt="Dr. Reeta Maheshwari portrait"
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="text-xs leading-snug text-muted sm:text-sm">
                  <p className="font-semibold text-ink">
                    Officiated by {SITE_CONFIG.founderName}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-marigold" />
                    <span>{SITE_CONFIG.regions}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Editorial Photo */}
            <div className="order-2 lg:col-span-6">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-marigold/30 bg-almond shadow-[0_24px_60px_rgba(35,28,26,0.12)] sm:rounded-[34px]">
                  <Image
                    src="/images/hero-tivoli.jpg"
                    alt="Dr. Reeta Maheshwari smiling beside the bride and groom under floral jasmine garlands at Tivoli, New Delhi"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-2xl border border-white/20 bg-ink/45 px-4 py-3 text-ivory backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-marigold-light">
                        Featured Ceremony
                      </p>
                      <p className="mt-0.5 font-serif text-lg font-medium leading-tight sm:text-xl">
                        Vivah Sanskar under the Tree
                      </p>
                      <p className="text-xs text-ivory/80">Tivoli, New Delhi</p>
                    </div>
                    <a
                      href="https://www.instagram.com/p/DhDL1BgiXID/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/25"
                    >
                      <Heart className="h-3.5 w-3.5 fill-marigold-light text-marigold-light" />
                      <span>20.1K</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Highlights Strip */}
          <div className="mx-auto mt-10 max-w-6xl lg:mt-16">
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-sand/90 bg-white/75 p-4 sm:grid-cols-4 sm:gap-6 sm:p-6">
              {TRUST_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-marigold">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-ink sm:text-[15px]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE HER VOICE (REELS SHOWCASE) ================= */}
        <section
          id="experience"
          className="border-y border-sand/70 bg-almond/55 px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold">
                Experience the Atmosphere
              </span>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                Hear the Warmth of a{" "}
                <span className="italic font-normal text-sindoor">MyPhera</span>{" "}
                Ceremony
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">
                Loved by over 20,000 viewers on Instagram—glimpse how sacred
                mantras become heartfelt moments everyone in the mandap remembers.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:gap-7">
              {FEATURED_REELS.map((reel) => (
                <a
                  key={reel.id}
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/10 sm:aspect-[16/11]">
                    <Image
                      src={reel.image}
                      alt={reel.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />

                    {/* Badge */}
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-semibold text-sindoor shadow-xs">
                      <InstagramIcon className="h-3.5 w-3.5" />
                      {reel.badge}
                    </span>

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-sindoor/90 text-ivory shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </div>

                    {/* Metrics Bottom */}
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-medium text-ivory/95">
                      <span>{reel.venue}</span>
                      <span className="inline-flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Heart className="h-3.5 w-3.5 fill-marigold-light text-marigold-light" />
                          {reel.likes}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageCircle className="h-3.5 w-3.5" />
                          {reel.comments}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 items-start justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-ink group-hover:text-sindoor transition-colors">
                        {reel.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {reel.subtitle}
                      </p>
                    </div>
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand bg-ivory text-sindoor transition-colors group-hover:bg-sindoor group-hover:text-ivory">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PHILOSOPHY SECTION ================= */}
        <section id="philosophy" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Narrative + Iconic Booklet Photo */}
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold">
                  The MyPhera Way
                </span>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  Sacred Rituals That{" "}
                  <span className="italic font-normal text-sindoor">
                    Everyone Understands
                  </span>
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                  Too often, the most meaningful hour of an Indian wedding passes
                  in a blur of hurried chants that neither the couple nor their
                  guests can follow. MyPhera transforms the mandap into a serene,
                  intimate space of real connection.
                </p>

                <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-3xl border border-sand bg-almond shadow-md">
                  <Image
                    src="/images/ceremony-booklet.jpg"
                    alt="Dr. Reeta Maheshwari warmly guiding the bride and groom with a sacred ceremony booklet beside the havan fire"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
                <p className="mt-2.5 text-xs text-muted">
                  Guiding Deeksha &amp; Raunaq through their wedding vows at
                  Sattvik, New Delhi.
                </p>
              </div>

              {/* Right 4 Pillars */}
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="rounded-2xl border border-sand/90 bg-white/85 p-6 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <span className="font-serif text-2xl font-semibold text-marigold">
                      {pillar.number}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= MEET DR. REETA MAHESHWARI (PARENT TRUST ANCHOR) ================= */}
        <section
          id="about"
          className="border-y border-sand/70 bg-almond/55 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Visual Collage */}
            <div className="grid grid-cols-12 gap-3.5 lg:col-span-6">
              <div className="relative col-span-7 aspect-[3/4] overflow-hidden rounded-3xl border border-marigold/30 bg-white shadow-md">
                <Image
                  src="/images/family-blessings.jpg"
                  alt="Family elder greeting Dr. Reeta Maheshwari with folded hands beside the mandap"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-3.5">
                <div className="relative flex-1 overflow-hidden rounded-3xl border border-sand bg-white shadow-sm">
                  <Image
                    src="/images/portrait-sattvik.jpg"
                    alt="Dr. Reeta Maheshwari posing warmly with the bride and groom"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="rounded-2xl border border-marigold/35 bg-sindoor p-4 text-ivory shadow-sm">
                  <p className="font-serif text-2xl font-semibold leading-none">
                    MD &amp; Purohita
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory/85">
                    Bridging modern intellect with authentic Vedic reverence.
                  </p>
                </div>
              </div>
            </div>

            {/* Bio & Credentials */}
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold">
                Meet Your Officiant
              </span>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                {SITE_CONFIG.founderName}
              </h2>
              <p className="mt-1.5 text-sm font-semibold tracking-wide text-sindoor">
                MBBS, MD Doctor · Certified Purohita · Founder of MyPhera
              </p>

              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
                <p>
                  A qualified <strong className="font-semibold text-ink">MBBS, MD physician</strong> and a{" "}
                  <strong className="font-semibold text-ink">Certified Purohita</strong>, Dr. Reeta Maheshwari founded{" "}
                  <em>MyPhera</em> with a simple calling: to help modern Indian couples experience the beauty of Hindu wedding rituals without feeling disconnected from them.
                </p>
                <p>
                  Whether officiating under a floral tree in New Delhi or at an intimate resort in Igatpuri, she brings calm poise, deep scriptural training, and heartfelt personal warmth—ensuring both sets of parents feel honored and every guest leaves moved.
                </p>
              </div>

              {/* Dual Authority Badges */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-sand bg-white/90 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-almond text-sindoor">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      MBBS, MD Doctor
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      Composed presence, clear communication, and deep empathy
                      for families.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-sand bg-white/90 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-almond text-sindoor">
                    <BookOpenCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Certified Purohita
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      Formally trained in Vedic Vivah Sanskar, Sanskrit shlokas,
                      and ritual meaning.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CEREMONIES & HOW IT WORKS ================= */}
        <section id="ceremonies" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold">
                Offerings &amp; Ceremony Flow
              </span>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-ink sm:text-5xl">
                Designed Around Your{" "}
                <span className="italic font-normal text-sindoor">
                  Story &amp; Traditions
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
                Tap each ceremony below to see how we prepare with your family
                and bring grace, clarity, and structure to your wedding day.
              </p>
            </div>

            <div className="mt-10">
              <CeremonyAccordion />
            </div>

            {/* 4-Step Simple Journey */}
            <div className="mt-12 rounded-3xl border border-sand bg-almond/60 p-6 sm:p-8">
              <p className="text-center text-xs font-semibold tracking-[0.16em] uppercase text-sindoor">
                From First Message to Saat Phere
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-4">
                {[
                  { step: "1", title: "Check Date", text: "Share your wedding date & venue on WhatsApp." },
                  { step: "2", title: "Warm Call", text: "Speak with Dr. Reeta to align on traditions & wishes." },
                  { step: "3", title: "Easy Prep", text: "Receive your Samagri list & sound/planner checklist." },
                  { step: "4", title: "Sacred Pheras", text: "Experience an unrushed, explained Vivah Sanskar." },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sindoor font-serif text-lg font-semibold text-ivory">
                      {s.step}
                    </span>
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-ink">
                        {s.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                        {s.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= REAL WEDDINGS GALLERY (MOBILE SWIPE STRIP) ================= */}
        <section
          id="weddings"
          className="border-y border-sand/70 bg-almond/55 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold">
                  Real Celebrations
                </span>
                <h2 className="mt-2 font-serif text-4xl font-semibold text-ink sm:text-5xl">
                  Moments From the{" "}
                  <span className="italic font-normal text-sindoor">Mandap</span>
                </h2>
              </div>
              <p className="text-xs font-medium tracking-wide uppercase text-muted sm:hidden">
                Swipe left to explore →
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 text-sm font-semibold text-sindoor hover:underline sm:inline-flex"
              >
                <InstagramIcon className="h-4 w-4" />
                See more on {SITE_CONFIG.instagramHandle}
              </a>
            </div>
          </div>

          {/* Horizontal Touch Carousel on Mobile / 3-Col Grid on Desktop */}
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:px-6 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-8">
            {REAL_WEDDINGS.map((wedding) => (
              <article
                key={wedding.id}
                className="w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-3xl border border-sand bg-white shadow-xs lg:w-auto lg:max-w-none"
              >
                <div className="relative aspect-[4/4] w-full overflow-hidden bg-almond">
                  <Image
                    src={wedding.image}
                    alt={`${wedding.title} — ${wedding.venue}`}
                    fill
                    sizes="(max-width: 1024px) 82vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-ivory/92 px-3 py-1 text-[11px] font-semibold text-sindoor backdrop-blur-xs">
                    {wedding.tag}
                  </span>
                </div>
                <div className="p-5">
                  <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-marigold">
                    <MapPin className="h-3.5 w-3.5" />
                    {wedding.venue}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                    {wedding.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {wedding.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= TESTIMONIALS (COUPLE & FAMILY LOVE) ================= */}
        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold">
                Blessings &amp; Reflections
              </span>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-ink sm:text-5xl">
                Loved by Couples &amp;{" "}
                <span className="italic font-normal text-sindoor">Parents Alike</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.author}
                  className="flex flex-col justify-between rounded-3xl border border-sand/90 bg-white p-6 shadow-xs sm:p-7"
                >
                  <div>
                    <Quote className="h-7 w-7 text-marigold/60" />
                    <blockquote className="mt-3 font-serif text-[21px] leading-snug text-ink">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-sand/70 pt-4">
                    <p className="text-sm font-semibold text-sindoor">
                      {t.author}
                    </p>
                    <p className="text-xs text-muted">{t.location}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FAQS FOR FAMILIES & PLANNERS ================= */}
        <section
          id="faqs"
          className="border-t border-sand/70 bg-almond/45 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold">
                Common Questions
              </span>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-ink sm:text-5xl">
                For Couples, Parents &amp;{" "}
                <span className="italic font-normal text-sindoor">Planners</span>
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* ================= BOOKING / INQUIRY SECTION ================= */}
        <section
          id="inquire"
          className="relative overflow-hidden bg-sindoor px-4 py-16 text-ivory sm:px-6 lg:px-8 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-marigold/15 blur-3xl"
          />

          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-marigold-light">
                2026 – 2027 Wedding Season
              </span>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
                Begin Your Sacred Journey{" "}
                <span className="italic font-normal text-marigold-light">
                  With Intention
                </span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ivory/85 sm:text-base">
                Because Dr. Reeta personally prepares with every couple and
                family, only a select number of weddings are accepted each
                month. Share your wedding date and venue to check availability.
              </p>

              <div className="mt-7 space-y-3 border-t border-white/15 pt-6 text-sm text-ivory/90">
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-marigold-light" />
                  <span>{SITE_CONFIG.regions}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <InstagramIcon className="h-4 w-4 text-marigold-light" />
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-marigold-light"
                  >
                    instagram.com/myphera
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

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-sand bg-ivory px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-serif text-2xl font-semibold text-sindoor">
              MyPhera
            </p>
            <p className="mt-0.5 text-xs text-muted">
              by {SITE_CONFIG.founderName} · {SITE_CONFIG.credentials}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-muted">
            <a href="#experience" className="hover:text-sindoor">
              Experience
            </a>
            <a href="#philosophy" className="hover:text-sindoor">
              Philosophy
            </a>
            <a href="#about" className="hover:text-sindoor">
              About
            </a>
            <a href="#ceremonies" className="hover:text-sindoor">
              Ceremonies
            </a>
            <a href="#faqs" className="hover:text-sindoor">
              FAQs
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-sindoor hover:underline"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              @myphera
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-6xl border-t border-sand/70 pt-5 text-center text-[11px] text-muted/80 sm:text-left">
          © 2026 MyPhera by Dr. Reeta Maheshwari. All rights reserved.
        </div>
      </footer>

      {/* Mobile-only floating thumb-zone CTA */}
      <StickyMobileBar />
    </div>
  );
}
