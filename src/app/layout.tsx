import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FAQS, SITE_CONFIG } from "@/data/content";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF6F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://myphera.in"),
  title: "MyPhera by Dr. Reeta Maheshwari | Female Wedding Priest & Certified Purohita",
  description:
    "Conducting meaningful, inclusive Vedic Vivah Sanskar and Pheras rooted in tradition. Led by Dr. Reeta Maheshwari — MBBS, MD Doctor & Certified Purohita. Available across Delhi NCR, Mumbai & Destination Weddings.",
  keywords: [
    "MyPhera",
    "Dr. Reeta Maheshwari",
    "Female Wedding Priest India",
    "Female Purohita Delhi",
    "Female Pandit Mumbai",
    "Vivah Sanskar",
    "Modern Hindu Wedding Pheras",
    "Explained Vedic Wedding",
  ],
  openGraph: {
    title: "MyPhera by Dr. Reeta Maheshwari — Meaningful Vedic Pheras",
    description:
      "MBBS, MD Doctor & Certified Purohita conducting heartfelt, explained Hindu wedding ceremonies rooted in tradition.",
    type: "website",
    locale: "en_IN",
    siteName: "MyPhera",
    images: [
      {
        url: "/images/hero-tivoli.jpg",
        width: 1080,
        height: 1382,
        alt: "Dr. Reeta Maheshwari officiating a Vivah Sanskar ceremony under floral garlands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyPhera by Dr. Reeta Maheshwari | Certified Purohita",
    description:
      "Meaningful, explained Vedic Pheras rooted in tradition — by MBBS, MD Doctor & Certified Purohita Dr. Reeta Maheshwari.",
    images: ["/images/hero-tivoli.jpg"],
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
          "MBBS, MD Doctor and Certified Purohita conducting meaningful, articulated Vivah Sanskar and Vedic Pheras across India.",
        sameAs: [SITE_CONFIG.instagramUrl],
      },
      {
        "@type": "LocalBusiness",
        name: "MyPhera by Dr. Reeta Maheshwari",
        description:
          "Meaningful, inclusive Vedic Hindu wedding ceremonies (Vivah Sanskar & Pheras) explained clearly in Hindi and English.",
        areaServed: ["Delhi NCR", "Mumbai", "Igatpuri", "India", "Destination Weddings"],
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
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-ivory text-ink selection:bg-sindoor/15 selection:text-sindoor">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
