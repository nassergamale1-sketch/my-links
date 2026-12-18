"use client";

import { useEffect, type PointerEvent, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";
import { ArrowUpRight, MapPin, Send, UserRoundPlus } from "lucide-react";
import { asset, learning, platforms, projects, site, socials, ui, visible, type Lang, type LinkItem, type Project } from "@/config/site";
import { mark } from "@/lib/nameGlyphs";
import { useLang } from "@/lib/useLang";
import { CopyButton } from "./CopyButton";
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
        <span className="card-detail"><bdi>{item.detail[lang]}</bdi></span>
      </span>
      <ArrowUpRight className="card-arrow" size={20} aria-hidden />
      <NewTab url={item.url} lang={lang} />
    </m.a>
  );
}

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const links = visible(project.links);
  return (
    <li className="card card-project">
      <span className="card-icon"><Icon name={project.icon} size={22} /></span>
      <div className="project-text">
        <h3 className="card-label"><bdi>{project.name[lang]}</bdi></h3>
        <p className="mt-1 text-sm leading-relaxed text-mute">{project.description[lang]}</p>
      </div>
      <div className="project-links">
        {links.length === 0 && <span className="text-sm text-mute">{ui.notPublic[lang]}</span>}
        {links.map((l) => (
          <m.a key={l.kind} {...tap} {...external(l.url)} href={l.url} className="chip">
            {l.kind === "github" ? <Icon name="github" size={16} /> : <ArrowUpRight size={16} aria-hidden />}
            {ui[l.kind][lang]}
            <span className="sr-only"> {project.name[lang]}</span>
            <NewTab url={l.url} lang={lang} />
          </m.a>
        ))}
      </div>
    </li>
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

export function Hub() {
  const [lang, setLang] = useLang();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `${site.name[lang]} | ${lang === "ar" ? "مهندس ذكاء اصطناعي" : "AI Engineer"}`;
  }, [lang]);

  // Moves the card glow to the pointer. Written to CSS variables, so no re-render.
  const trackGlow = (e: PointerEvent) => {
    const card = (e.target as Element).closest<HTMLElement>(".card");
    if (!card || e.pointerType !== "mouse") return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - box.left}px`);
    card.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  const [portfolio, ...otherPlatforms] = visible(platforms);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#links" className="skip">{ui.skip[lang]}</a>
        <div className="shell" onPointerMove={trackGlow}>
          <header className="flex items-center justify-between py-5">
            <svg viewBox="20 -675 746 970" className="h-8 text-electric" aria-hidden="true">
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
                    sizes="(min-width: 900px) 300px, 34vw"
                    width={560}
                    height={700}
                    alt={ui.portrait[lang]}
                    fetchPriority="high"
                  />
                </div>
              </div>
              <div className="hero-text">
                <h1>{site.name[lang]}</h1>
                <p className="mt-2 font-medium text-sky md:text-lg">{site.role[lang]}</p>
                <p className="mt-4 max-w-[46ch] leading-relaxed text-mute">{site.bio[lang]}</p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <MapPin size={16} className="text-sky" aria-hidden />{site.location[lang]}
                  </li>
                  {site.available && (
                    <li className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-live" aria-hidden />{ui.available[lang]}
                    </li>
                  )}
                </ul>
                <div className="actions mt-6">
                  <m.a {...tap} href={asset("/nasser-gamal.vcf")} download className="btn btn-primary">
                    <UserRoundPlus size={18} aria-hidden />{ui.saveContact[lang]}
                  </m.a>
                  <m.a {...tap} {...external(portfolio.url)} href={portfolio.url} className="btn">
                    <Icon name="portfolio" size={18} />{ui.viewPortfolio[lang]}<NewTab url={portfolio.url} lang={lang} />
                  </m.a>
                </div>
              </div>
            </div>

            <div id="links" tabIndex={-1} className="sections">
              <Section id="social" title={ui.socials[lang]}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {visible(socials).filter((l) => l.featured).map((l) => (
                    <LinkCard key={l.id} item={l} lang={lang} variant="card-social" />
                  ))}
                </div>
                <div className="tiles">
                  {visible(socials).filter((l) => !l.featured).map((l) => (
                    <LinkCard key={l.id} item={l} lang={lang} variant="card-small" />
                  ))}
                </div>
              </Section>

              <Section id="platforms" title={ui.platforms[lang]}>
                <LinkCard item={portfolio} lang={lang} variant="card-feature" />
                <div className="tiles">
                  {otherPlatforms.map((l) => (
                    <LinkCard
                      key={l.id}
                      item={l}
                      lang={lang}
                      // Phones already show these accounts directly above, so skip the repeat.
                      variant={`card-small ${socials.some((s) => s.url === l.url) ? "max-sm:hidden" : ""}`}
                    />
                  ))}
                </div>
              </Section>

              <Section id="projects" title={ui.projects[lang]}>
                <ul className="grid gap-3 md:grid-cols-3">
                  {projects.map((p) => <ProjectCard key={p.id} project={p} lang={lang} />)}
                </ul>
              </Section>

              <Section id="learning" title={ui.learning[lang]}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {visible(learning).map((l) => <LinkCard key={l.id} item={l} lang={lang} />)}
                </div>
              </Section>

              <section id="contact" aria-labelledby="contact-title" className="contact">
                <h2 id="contact-title">{ui.contactTitle[lang]}</h2>
                {site.email && (
                  <p className="mt-4"><bdi className="select-all break-all text-lg text-sky">{site.email}</bdi></p>
                )}
                <div className="actions mt-7">
                  {site.email && (
                    <>
                      <m.a {...tap} href={`mailto:${site.email}`} className="btn btn-primary">
                        <Send size={18} aria-hidden />{ui.sendEmail[lang]}
                      </m.a>
                      <CopyButton getText={() => site.email} label={ui.copyEmail[lang]} lang={lang} />
                    </>
                  )}
                  {visible(socials).filter((l) => l.contact).map((l, i) => (
                    <m.a
                      key={l.id}
                      {...tap}
                      {...external(l.url)}
                      href={l.url}
                      className={`btn ${!site.email && i === 0 ? "btn-primary" : ""}`}
                    >
                      <Icon name={l.icon} size={18} />{l.label[lang]}<NewTab url={l.url} lang={lang} />
                    </m.a>
                  ))}
                </div>
              </section>
            </div>
          </main>
          <footer className="py-8 text-sm text-mute">{site.name[lang]}</footer>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
