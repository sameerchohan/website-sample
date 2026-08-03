import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyCallBar } from "@/components/layout/StickyCallBar";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | Katy & Houston, TX`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "roof cleaning Katy Texas",
    "power washing Houston Texas",
    "pressure washing Katy TX",
    "soft wash roof cleaning",
    "black streak roof removal",
    "house washing Houston",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.legalName,
    description: siteConfig.description,
    telephone: siteConfig.phone.href.replace("tel:", ""),
    foundingDate: String(siteConfig.foundedYear),
    slogan: siteConfig.tagline,
    url: siteConfig.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    areaServed: [
      "Houston, TX",
      "Katy, TX",
      "Cypress, TX",
      "Fulshear, TX",
      "Sugar Land, TX",
      "Richmond, TX",
      "Rosenberg, TX",
      "Spring, TX",
      "The Woodlands, TX",
      "Pearland, TX",
      "Kingwood, TX",
      "Tomball, TX",
      "Brookshire, TX",
    ],
    priceRange: "$$",
    sameAs: [siteConfig.social.facebookPage, siteConfig.social.facebookGroup, siteConfig.social.youtube].filter(
      Boolean,
    ),
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-16 lg:pb-0">
        <JsonLd data={localBusinessJsonLd} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
