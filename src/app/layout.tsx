import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Newsreader,
  Hanken_Grotesk,
  Tiro_Devanagari_Sanskrit,
} from "next/font/google";
import "./globals.css";
import { FAQS, SITE_CONFIG } from "@/data/content";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hanken",
  display: "swap",
});

const tiroDevanagari = Tiro_Devanagari_Sanskrit({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-tiro",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#181311",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://myphera.in"),
  title: "MyPhera — Dr. Reeta Maheshwari | Certified Purohita & Vedic Weddings",
  description:
    "Meaningful Vedic Vivah Sanskar and Pheras explained with clarity and grace. Officiated by Dr. Reeta Maheshwari — MBBS, MD Doctor & Certified Purohita.",
  keywords: [
    "MyPhera",
    "Dr. Reeta Maheshwari",
    "Female Wedding Priest India",
    "Certified Purohita Delhi",
    "Female Pandit Mumbai",
    "Vivah Sanskar",
    "Explained Vedic Pheras",
  ],
  openGraph: {
    title: "MyPhera — Dr. Reeta Maheshwari, MBBS, MD · Certified Purohita",
    description:
      "Pheras you will actually remember. Authentic Vedic rituals explained in Hindi and English for modern Indian families.",
    type: "website",
    locale: "en_IN",
    siteName: "MyPhera",
    images: [
      {
        url: "/images/ceremony-booklet.jpg",
        width: 1080,
        height: 810,
        alt: "Dr. Reeta Maheshwari guiding a couple through their sacred wedding vows beside the Agni",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyPhera — Dr. Reeta Maheshwari | Certified Purohita",
    description:
      "Meaningful Vedic Pheras rooted in tradition — by MBBS, MD Doctor & Certified Purohita Dr. Reeta Maheshwari.",
    images: ["/images/ceremony-booklet.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Dr. Reeta Maheshwari",
        alternateName: ["Dr. Purohita Reeta Maheshwari", "MyPhera"],
        jobTitle: "Certified Purohita & Hindu Wedding Officiant (MBBS, MD)",
        description:
          "MBBS, MD Doctor and Certified Purohita conducting meaningful, explained Vedic Vivah Sanskar ceremonies across India.",
        sameAs: [SITE_CONFIG.instagramUrl],
      },
      {
        "@type": "LocalBusiness",
        name: "MyPhera by Dr. Reeta Maheshwari",
        description:
          "Vedic Hindu wedding ceremonies (Vivah Sanskar & Saptapadi) explained clearly in Hindi, English, and Sanskrit.",
        areaServed: ["Delhi NCR", "Mumbai", "Igatpuri", "Destination Weddings India"],
        sameAs: [SITE_CONFIG.instagramUrl],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${newsreader.variable} ${hankenGrotesk.variable} ${tiroDevanagari.variable} scroll-smooth antialiased`}
    >
      <body className="paper-grain min-h-screen bg-parchment text-ink selection:bg-kumkum/15 selection:text-kumkum">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
