import { site, socials, platforms, visible } from "@/config/site";

export const dynamic = "force-static";

// Contact card generated from the config, so it never goes out of date.
export function GET() {
  const links = [platforms.find((l) => l.id === "portfolio")!, ...visible(socials)];
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Edris;Nasser;Gamal;;",
    `FN:${site.name.en}`,
    "TITLE:AI Engineer",
    ...(site.email ? [`EMAIL;TYPE=INTERNET:${site.email}`] : []),
    ...links.flatMap((l, i) => [`item${i + 1}.URL:${l.url}`, `item${i + 1}.X-ABLabel:${l.label.en}`]),
    "ADR;TYPE=WORK:;;;;;;Egypt",
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
}
