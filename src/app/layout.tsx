import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://numestudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NUME STUDIO — Natural Vegetable-Tanned Leather Footwear",
    template: "%s | NUME STUDIO",
  },
  description:
    "Second skin, shaped by time. Architectural vegetable-tanned leather sneakers crafted from 1.5mm LWG full-grain cowhide on a cushioned European crepe cupsole. $175 USD / £134 UK Duty-Free.",
  keywords: [
    "vegetable tanned leather sneakers",
    "veg-tan GAT sneakers",
    "Hender Scheme alternative under 200",
    "PANE style sneakers",
    "natural nume patina leather shoes",
    "LWG certified leather sneakers",
    "chrome-free leather trainers",
  ],
  openGraph: {
    title: "NUME STUDIO — Natural Vegetable-Tanned Leather Footwear",
    description:
      "1.5mm LWG vegetable-tanned cowhide meets cushioned European crepe cupsole engineering. Founding Batch #01 — $175 USD / £134 UK Duty-Free.",
    type: "website",
    locale: "en_US",
    siteName: "NUME STUDIO",
    images: [
      {
        url: "/images/hero-editorial.png",
        width: 1600,
        height: 900,
        alt: "NUME STUDIO 01 / GAT Nume Natural Vegetable-Tanned Sneakers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NUME STUDIO — Natural Vegetable-Tanned Leather Footwear",
    description:
      "Second skin, shaped by time. 1.5mm LWG veg-tan cowhide on an EVA-cushioned natural crepe cupsole.",
    images: ["/images/hero-editorial.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NUME STUDIO",
  url: siteUrl,
  description:
    "Global DTC artisanal footwear house crafting natural vegetable-tanned leather sneakers on a cushioned European crepe cupsole.",
  sameAs: ["https://numestudio.com"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "atelier@numestudio.com",
      availableLanguage: ["English"],
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "wholesale@numestudio.com",
      availableLanguage: ["English"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8F5F0] text-[#1E1815] antialiased flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <StoreProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
