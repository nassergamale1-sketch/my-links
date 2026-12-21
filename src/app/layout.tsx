import type { Metadata, Viewport } from "next";
import { Alexandria } from "next/font/google";
import { site, socials, visible } from "@/config/site";
import "./globals.css";

const alexandria = Alexandria({ subsets: ["latin", "arabic"], variable: "--font-alexandria", display: "swap" });

const title = `${site.name.en} | AI Engineer`;
const description = `${site.name.en}, AI Engineer in Egypt. LinkedIn, GitHub, Instagram, TikTok and contact in one place.`;
const image = { url: "/og.png", width: 1200, height: 630, alt: `${site.name.en}, AI Engineer` };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Browser tab: Arabic name first, next to the round photo icon.
  title: `${site.name.ar} | ${site.name.en}`,
  description,
  authors: [{ name: site.name.en }],
  keywords: [site.name.en, site.name.ar, "AI Engineer", "AI automation", "Egypt"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name.en,
    title,
    description,
    locale: "en_US",
    alternateLocale: "ar_EG",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name.en,
    alternateName: site.name.ar,
    jobTitle: "AI Engineer",
    description: site.bio.en,
    image: `${site.url}/nasser-560.webp`,
    url: site.url,
    address: { "@type": "PostalAddress", addressCountry: "EG" },
    sameAs: [...visible(socials).map((l) => l.url), site.portfolio],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={alexandria.variable} suppressHydrationWarning>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
