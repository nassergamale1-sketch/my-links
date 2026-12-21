// =============================================================
//  ALL LINKS AND TEXT LIVE HERE. Edit this file only.
//
//  - Add a link:     copy an entry, change id / label / url.
//  - Reorder:        move the entry; the page follows this order.
//  - Hide a link:    set `hidden: true` (it is not rendered at all).
//  - Check links:    npm run check-links
// =============================================================

export type Lang = "en" | "ar";
export type Text = Record<Lang, string>;
export type IconName =
  | "linkedin" | "github" | "instagram" | "facebook" | "youtube" | "x"
  | "telegram" | "tiktok" | "snapchat" | "whatsapp"
  | "portfolio" | "cv" | "email";

export interface LinkItem {
  id: string;
  label: Text;
  /** Second line: the account handle or a short explanation. */
  detail: Text;
  url: string;
  icon: IconName;
  hidden?: boolean;
}

const both = (s: string): Text => ({ en: s, ar: s });

/**
 * Where the site is published. The share QR code, "Copy link", canonical URL, sitemap and
 * share image always use this address, also when you run the site on localhost.
 */
const PRODUCTION_URL = "https://nassergamale1-sketch.github.io/my-links";

const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

/**
 * "" when running locally, "/my-links" when the build is for the GitHub Pages address.
 * Set from NEXT_PUBLIC_SITE_URL, which the deploy workflow passes to the build.
 */
export const basePath = envUrl ? new URL(envUrl).pathname.replace(/\/$/, "") : "";

/** Address of a file in /public. Plain <img> and <a> tags do not get the base path by themselves. */
export const asset = (path: string) => basePath + path;

/**
 * Private contact details are read at build time, so they are never written in this file.
 * Put them in .env.local (see .env.example). Empty means the button is hidden.
 */
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";
/** International format with country code, digits only, e.g. 2010xxxxxxxx. */
const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, "");

export const site = {
  url: envUrl || PRODUCTION_URL,
  name: { en: "Nasser Gamal Edris", ar: "ناصر جمال إدريس" } satisfies Text,
  role: {
    en: "AI Engineer | AI Systems & Automation",
    ar: "مهندس ذكاء اصطناعي | أنظمة ذكية وأتمتة",
  } satisfies Text,
  bio: {
    en: "Building intelligent systems, exploring AI, and turning ideas into real-world solutions.",
    ar: "أبني أنظمة ذكية، وأستكشف الذكاء الاصطناعي، وأحوّل الأفكار إلى حلول واقعية.",
  } satisfies Text,
  location: { en: "Egypt", ar: "مصر" } satisfies Text,
  /** Same status as the one shown on nassergamal.com. Set to false to hide. */
  available: true,
  portfolio: "https://nassergamal.com",
  email,
  whatsapp,
};

/** wa.me link with a short greeting already typed in the visitor's language. */
export const whatsappLink = (lang: Lang) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(ui.whatsappMessage[lang])}`;

/** "Find me on", in display order. Handles are taken from the profile addresses. */
export const socials: LinkItem[] = [
  { id: "linkedin", label: both("LinkedIn"), detail: both("in/nasser-gamal"), url: "https://linkedin.com/in/nasser-gamal", icon: "linkedin" },
  { id: "github", label: both("GitHub"), detail: both("nassergamale1-sketch"), url: "https://github.com/nassergamale1-sketch", icon: "github" },
  { id: "instagram", label: both("Instagram"), detail: both("@nasser.gamal.official"), url: "https://www.instagram.com/nasser.gamal.official/", icon: "instagram" },
  { id: "tiktok", label: both("TikTok"), detail: both("@nasser_gamal1"), url: "https://www.tiktok.com/@nasser_gamal1", icon: "tiktok" },
  // "officail" is the spelling Facebook itself uses for this profile address.
  { id: "facebook", label: both("Facebook"), detail: both("nasser.gamal.officail"), url: "https://www.facebook.com/nasser.gamal.officail", icon: "facebook" },
  { id: "snapchat", label: both("Snapchat"), detail: both("@nasser_gamal1"), url: "https://www.snapchat.com/@nasser_gamal1", icon: "snapchat" },
  // Placeholder: set url to "https://t.me/<username>" and remove `hidden`. Never use a phone-number link here.
  { id: "telegram", label: both("Telegram"), detail: both(""), url: "", icon: "telegram", hidden: true },
];


/** Interface wording. */
export const ui = {
  viewPortfolio: { en: "View portfolio", ar: "زيارة موقعي" },
  contact: { en: "Contact", ar: "تواصل" },
  share: { en: "Share", ar: "مشاركة" },
  shareVia: { en: "Share via…", ar: "مشاركة عبر…" },
  saveContact: { en: "Save contact", ar: "حفظ جهة الاتصال" },
  whatsapp: { en: "WhatsApp", ar: "واتساب" },
  email: { en: "Email", ar: "البريد" },
  whatsappMessage: { en: "Hi Nasser, I found your page and would like to talk.", ar: "أهلاً يا ناصر، شفت صفحتك وحابب أتكلم معاك." },
  copied: { en: "Copied", ar: "تم النسخ" },
  copyFailed: { en: "Copy blocked", ar: "تعذّر النسخ" },
  copyLink: { en: "Copy link", ar: "نسخ الرابط" },
  available: { en: "Available for work", ar: "متاح للعمل" },
  socials: { en: "Find me on", ar: "حساباتي" },
  contactTitle: { en: "Have something to build? Tell me about it.", ar: "عندك فكرة تريد تنفيذها؟ احكِ لي عنها." },
  newTab: { en: "opens in a new tab", ar: "يفتح في تبويب جديد" },
  shareTitle: { en: "Scan to open this page", ar: "امسح الرمز لفتح الصفحة" },
  close: { en: "Close", ar: "إغلاق" },
  skip: { en: "Skip to links", ar: "انتقل إلى الروابط" },
  portrait: { en: "Portrait of Nasser Gamal Edris", ar: "صورة ناصر جمال إدريس" },
} satisfies Record<string, Text>;

export const visible = <T extends { hidden?: boolean }>(items: T[]): T[] => items.filter((i) => !i.hidden);
