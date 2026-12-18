import type { Metadata, Viewport } from "next";
import { Alexandria } from "next/font/google";
import { site, socials, platforms, visible } from "@/config/site";
import "./globals.css";

const alexandria = Alexandria({ subsets: ["latin", "arabic"], variable: "--font-alexandria", display: "swap" });

const title = `${site.name.en} | AI Engineer`;
const description = `${site.bio.en} Find my portfolio, projects, GitHub, LinkedIn and contact details.`;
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
    description: site.bio.en,
    locale: "en_US",
    alternateLocale: "ar_EG",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description: site.bio.en, images: [image] },
};

export const viewport: Viewport = { themeColor: "#050814", colorScheme: "dark" };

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
    sameAs: [...visible(socials).map((l) => l.url), platforms.find((l) => l.id === "portfolio")!.url],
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
