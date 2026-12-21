"use client";

import { useEffect, type PointerEvent, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, UserRoundPlus } from "lucide-react";
import { asset, site, socials, ui, visible, whatsappLink, type Lang, type LinkItem } from "@/config/site";
import { mark } from "@/lib/nameGlyphs";
import { useLang } from "@/lib/useLang";
import { Icon } from "./Icon";
import { ShareDialog } from "./ShareDialog";
import { Wordmark } from "./Wordmark";

const isWeb = (url: string) => url.startsWith("http");
const external = (url: string) => (isWeb(url) ? { target: "_blank", rel: "noopener noreferrer" } : {});
const tap = { whileTap: { scale: 0.975 } };

function NewTab({ url, lang }: { url: string; lang: Lang }) {
  return isWeb(url) ? <span className="sr-only"> ({ui.newTab[lang]})</span> : null;
}

function LinkCard({ item, lang, variant = "" }: { item: LinkItem; lang: Lang; variant?: string }) {
  return (
    <m.a {...tap} {...external(item.url)} href={item.url} className={`card ${variant}`}>
      <span className="card-icon"><Icon name={item.icon} size={22} /></span>
      <span className="min-w-0 flex-1">
        <span className="card-label">{item.label[lang]}</span>
        <span className="card-detail" dir="ltr"><bdi>{item.detail[lang]}</bdi></span>
      </span>
      <ArrowUpRight className="card-arrow" size={20} aria-hidden />
      <NewTab url={item.url} lang={lang} />
    </m.a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** WhatsApp and Email, each only when its value is set. */
function DirectContact({ lang, primary }: { lang: Lang; primary?: boolean }) {
  const cls = primary ? "btn" : "btn btn-compact";
  return (
    <>
      {site.whatsapp && (
        <m.a {...tap} {...external(whatsappLink(lang))} href={whatsappLink(lang)} className={`${cls} ${primary ? "btn-primary" : ""}`}>
          <Icon name="whatsapp" size={18} />{ui.whatsapp[lang]}<NewTab url={whatsappLink(lang)} lang={lang} />
        </m.a>
      )}
      {site.email && (
        <m.a {...tap} href={`mailto:${site.email}`} className={`${cls} ${primary && !site.whatsapp ? "btn-primary" : ""}`}>
          <Mail size={18} aria-hidden />{ui.email[lang]}
        </m.a>
      )}
    </>
  );
}

export function Hub() {
  const [lang, setLang] = useLang();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Moves the card glow to the pointer. Written to CSS variables, so no re-render.
  const trackGlow = (e: PointerEvent) => {
    const card = (e.target as Element).closest<HTMLElement>("a.card");
    if (!card || e.pointerType !== "mouse") return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - box.left}px`);
    card.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  const linkedin = socials.find((l) => l.id === "linkedin")!;
  const direct = Boolean(site.whatsapp || site.email);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#social" className="skip">{ui.skip[lang]}</a>
        <div className="shell" onPointerMove={trackGlow}>
          <header className="flex items-center justify-between py-5">
            <svg viewBox="20 -675 746 970" className="h-8 text-accent" aria-hidden="true">
              <path d={mark.d} fill="currentColor" />
            </svg>
            <div className="flex gap-2">
              <a href="#contact" className="chip max-sm:hidden">{ui.contact[lang]}</a>
              <ShareDialog lang={lang} />
              <button type="button" className="chip" onClick={() => setLang(lang === "en" ? "ar" : "en")} lang={lang === "en" ? "ar" : "en"}>
                {lang === "en" ? "العربية" : "English"}
              </button>
            </div>
          </header>

          <main>
            <div className="hero">
              <div className="hero-art">
                <Wordmark />
                <div className="portrait">
                  <img
                    src={asset("/nasser-560.webp")}
                    srcSet={`${asset("/nasser-320.webp")} 320w, ${asset("/nasser-560.webp")} 560w`}
                    sizes="(min-width: 700px) 28vw, 36vw"
                    width={560}
                    height={700}
                    alt={ui.portrait[lang]}
                    fetchPriority="high"
                  />
                </div>
              </div>
              <div className="hero-text">
                <h1>{site.name[lang]}</h1>
                <p className="mt-1.5 font-medium text-soft md:text-lg">{site.role[lang]}</p>
                <p className="mt-3 max-w-[46ch] leading-relaxed text-mute">{site.bio[lang]}</p>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <MapPin size={16} className="text-soft" aria-hidden />{site.location[lang]}
                  </li>
                  {site.available && (
                    <li className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-live" aria-hidden />{ui.available[lang]}
                    </li>
                  )}
                </ul>
                <div className="actions mt-5">
                  <m.a {...tap} href={asset("/nasser-gamal.vcf")} download className="btn btn-primary">
                    <UserRoundPlus size={18} aria-hidden />{ui.saveContact[lang]}
                  </m.a>
                  <m.a {...tap} {...external(site.portfolio)} href={site.portfolio} className="btn">
                    <Icon name="portfolio" size={18} />{ui.viewPortfolio[lang]}<NewTab url={site.portfolio} lang={lang} />
                  </m.a>
                  {direct && <div className="actions-compact"><DirectContact lang={lang} /></div>}
                </div>
              </div>
            </div>

            <div className="sections">
              <Section id="social" title={ui.socials[lang]}>
                <div className="social-grid">
                  {visible(socials).map((l) => <LinkCard key={l.id} item={l} lang={lang} variant="card-social" />)}
                </div>
              </Section>
            </div>
          </main>

          <footer id="contact" aria-labelledby="contact-title" className="contact">
            <h2 id="contact-title">{ui.contactTitle[lang]}</h2>
            <div className="actions mt-7">
              {direct ? (
                <DirectContact lang={lang} primary />
              ) : (
                // No WhatsApp or email configured: LinkedIn is the way to reach me.
                <m.a {...tap} {...external(linkedin.url)} href={linkedin.url} className="btn btn-primary">
                  <Icon name="linkedin" size={18} />{linkedin.label[lang]}<NewTab url={linkedin.url} lang={lang} />
                </m.a>
              )}
            </div>
            <p className="mt-12 text-sm text-mute">{site.name[lang]}</p>
          </footer>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
