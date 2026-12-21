import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site, socials, visible } from "@/config/site";

export const dynamic = "force-static";

// vCard lines may be at most 75 characters; longer ones continue on lines starting with a space.
const fold = (line: string) => line.match(/.{1,74}/g)!.join("\r\n ");

// Contact card generated from the config, so it never goes out of date.
export function GET() {
  const photo = readFileSync(join(process.cwd(), "src/app/nasser-gamal.vcf/photo.jpg")).toString("base64");
  const links = [
    { url: site.portfolio, label: "Portfolio" },
    { url: `${site.url}/`, label: "Links" },
    ...visible(socials).map((l) => ({ url: l.url, label: l.label.en })),
  ];
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Edris;Nasser;Gamal;;",
    `FN:${site.name.en}`,
    "TITLE:AI Engineer",
    ...(site.whatsapp ? [`TEL;TYPE=CELL:+${site.whatsapp}`] : []),
    ...(site.email ? [`EMAIL;TYPE=INTERNET:${site.email}`] : []),
    `URL:${site.portfolio}`,
    ...links.flatMap((l, i) => [`item${i + 1}.URL:${l.url}`, `item${i + 1}.X-ABLabel:${l.label}`]),
    "ADR;TYPE=WORK:;;;;;;Egypt",
    `PHOTO;ENCODING=b;TYPE=JPEG:${photo}`,
    "END:VCARD",
  ];
  return new Response(lines.map(fold).join("\r\n") + "\r\n", { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
}
