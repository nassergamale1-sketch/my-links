// =============================================================
//  ALL LINKS AND TEXT LIVE HERE. Edit this file only.
//
//  - Add a link:     copy an entry, change id / label / url.
//  - Hide a link:    set `hidden: true` (it is not rendered at all).
//  - Check links:    npm run check-links
// =============================================================

export type Lang = "en" | "ar";
export type Text = Record<Lang, string>;
export type IconName =
  | "linkedin" | "github" | "instagram" | "facebook" | "youtube" | "x"
  | "telegram" | "tiktok" | "snapchat"
  | "portfolio" | "cv" | "email" | "award" | "media"
  | "blood" | "route" | "career";

export interface LinkItem {
  id: string;
  label: Text;
  /** Short second line: a handle, domain or explanation. */
  detail: Text;
  url: string;
  icon: IconName;
  hidden?: boolean;
  /** Socials only: show as a large card. */
  featured?: boolean;
  /** Socials only: repeat as a button in the contact section. */
  contact?: boolean;
}

export interface Project {
  id: string;
  name: Text;
  description: Text;
  icon: IconName;
  links: { kind: "demo" | "github"; url: string; hidden?: boolean }[];
}

const both = (s: string): Text => ({ en: s, ar: s });

/** Set NEXT_PUBLIC_CONTACT_EMAIL before building. Without it, every email element is hidden. */
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

/** Public address of THIS site, used for the canonical URL, sitemap and share image. */
const url = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

/** "" on a root domain, "/my-links" on a GitHub Pages project address. */
export const basePath = new URL(url).pathname.replace(/\/$/, "");

/** Address of a file in /public. Plain <img> and <a> tags do not get the base path by themselves. */
export const asset = (path: string) => basePath + path;

export const site = {
  url,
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
  email,
};

const github = "https://github.com/nassergamale1-sketch";
const linkedin = "https://linkedin.com/in/nasser-gamal";
const portfolio = "https://nassergamal.com";

export const socials: LinkItem[] = [
  { id: "linkedin", label: both("LinkedIn"), detail: both("in/nasser-gamal"), url: linkedin, icon: "linkedin", featured: true, contact: true },
  { id: "github", label: both("GitHub"), detail: both("nassergamale1-sketch"), url: github, icon: "github", featured: true, contact: true },
  { id: "instagram", label: both("Instagram"), detail: { en: "Follow me", ar: "تابعني" }, url: "https://www.instagram.com/nasser.gamal.official/", icon: "instagram" },
  { id: "tiktok", label: both("TikTok"), detail: both("nasser_gamal1"), url: "https://www.tiktok.com/@nasser_gamal1", icon: "tiktok" },
  { id: "facebook", label: both("Facebook"), detail: { en: "View profile", ar: "الصفحة الشخصية" }, url: "https://www.facebook.com/nasser.gamal.officail", icon: "facebook" },
  { id: "snapchat", label: both("Snapchat"), detail: both("nasser_gamal1"), url: "https://www.snapchat.com/@nasser_gamal1", icon: "snapchat" },
  // Placeholder: set url to "https://t.me/<username>" and remove `hidden`. Never use a phone-number link here.
  { id: "telegram", label: both("Telegram"), detail: { en: "Message me", ar: "راسلني" }, url: "", icon: "telegram", contact: true, hidden: true },
];

export const platforms: LinkItem[] = [
  {
    id: "portfolio",
    label: { en: "Personal portfolio", ar: "الموقع الشخصي" },
    detail: both("nassergamal.com"),
    url: portfolio,
    icon: "portfolio",
  },
  {
    id: "cv",
    label: { en: "Professional CV", ar: "السيرة الذاتية" },
    detail: { en: "Open the PDF", ar: "افتح ملف PDF" },
    // Hidden until a CV without private details is ready. Hidden entries still ship in the
    // JavaScript bundle, so leave the address empty until then.
    url: "",
    icon: "cv",
    hidden: true,
  },
  { id: "github", label: both("GitHub"), detail: { en: "Code", ar: "الأكواد" }, url: github, icon: "github" },
  { id: "linkedin", label: both("LinkedIn"), detail: { en: "Work profile", ar: "الملف المهني" }, url: linkedin, icon: "linkedin" },
  {
    id: "email",
    label: { en: "Email", ar: "البريد الإلكتروني" },
    detail: { en: "Write to me", ar: "راسلني" },
    url: `mailto:${email}`,
    icon: "email",
    hidden: !email,
  },
];

export const projects: Project[] = [
  {
    id: "bloodlink",
    name: both("BloodLink Agents"),
    description: {
      en: "Coordinates blood donation between hospitals and donors.",
      ar: "تنسيق التبرع بالدم بين المستشفيات والمتبرعين.",
    },
    icon: "blood",
    links: [
      { kind: "demo", url: "https://relife-demo.onrender.com/" },
      // Hidden: the repository is private, so visitors would get a 404.
      { kind: "github", url: `${github}/ReLife-Agents`, hidden: true },
    ],
  },
  {
    id: "mwasalaty",
    name: both("Mwasalaty Express"),
    description: {
      en: "Plans and compares public transport trips in Egypt. By Team RouteX.",
      ar: "تخطيط ومقارنة رحلات المواصلات العامة في مصر. من فريق RouteX.",
    },
    icon: "route",
    links: [
      { kind: "demo", url: "https://nassergamale1-sketch.github.io/Mwasalaty_EX/" },
      { kind: "github", url: `${github}/Mwasalaty_EX` },
    ],
  },
  {
    id: "careerx",
    name: both("CareerX"),
    description: {
      en: "Android app for building CVs and practising interviews with AI.",
      ar: "تطبيق أندرويد لإنشاء السيرة الذاتية والتدرب على المقابلات بالذكاء الاصطناعي.",
    },
    icon: "career",
    links: [
      // Hidden: the repository is private and no public demo or store page was found.
      { kind: "github", url: `${github}/careerx`, hidden: true },
    ],
  },
];

export const learning: LinkItem[] = [
  {
    id: "credentials",
    label: { en: "Certificates", ar: "الشهادات" },
    detail: { en: "AI courses, training and awards", ar: "دورات الذكاء الاصطناعي والتدريب والجوائز" },
    url: `${portfolio}/credentials/`,
    icon: "award",
  },
  {
    id: "media",
    label: { en: "Talks and TV interviews", ar: "اللقاءات التلفزيونية والندوات" },
    detail: { en: "Conversations about AI", ar: "حوارات عن الذكاء الاصطناعي" },
    url: `${portfolio}/media/`,
    icon: "media",
  },
];

/** Interface wording. */
export const ui = {
  viewPortfolio: { en: "View portfolio", ar: "زيارة موقعي" },
  contact: { en: "Contact", ar: "تواصل" },
  share: { en: "Share", ar: "مشاركة" },
  saveContact: { en: "Save contact", ar: "حفظ جهة الاتصال" },
  copyEmail: { en: "Copy email", ar: "نسخ البريد" },
  copied: { en: "Copied", ar: "تم النسخ" },
  copyFailed: { en: "Copy blocked", ar: "تعذّر النسخ" },
  copyLink: { en: "Copy link", ar: "نسخ الرابط" },
  sendEmail: { en: "Send an email", ar: "أرسل بريدًا" },
  available: { en: "Available for work", ar: "متاح للعمل" },
  socials: { en: "Find me on", ar: "حساباتي" },
  platforms: { en: "My platforms", ar: "منصّاتي" },
  projects: { en: "Projects", ar: "المشاريع" },
  learning: { en: "Learning and talks", ar: "التعلّم واللقاءات" },
  contactTitle: { en: "Have something to build? Tell me about it.", ar: "عندك فكرة تريد تنفيذها؟ احكِ لي عنها." },
  demo: { en: "Live demo", ar: "تجربة مباشرة" },
  github: { en: "Code", ar: "الكود" },
  notPublic: { en: "Not public yet", ar: "غير متاح للعامة بعد" },
  newTab: { en: "opens in a new tab", ar: "يفتح في تبويب جديد" },
  shareTitle: { en: "Scan to open this page", ar: "امسح الرمز لفتح الصفحة" },
  close: { en: "Close", ar: "إغلاق" },
  skip: { en: "Skip to links", ar: "انتقل إلى الروابط" },
  portrait: { en: "Portrait of Nasser Gamal Edris", ar: "صورة ناصر جمال إدريس" },
} satisfies Record<string, Text>;

export const visible = <T extends { hidden?: boolean }>(items: T[]): T[] => items.filter((i) => !i.hidden);
