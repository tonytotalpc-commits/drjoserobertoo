import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin } from "lucide-react";

import { AreaCard, AttendanceSteps } from "@/components/site/Areas";
import { ArticleCard, ArticleTopics } from "@/components/site/Articles";
import { Faq } from "@/components/site/Faq";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import {
  buttonGold,
  buttonOutline,
  container,
  externalLink,
  eyebrow,
} from "@/components/site/styles";
import { areas } from "@/content/areas";
import { articles } from "@/content/articles";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

// Photos are plain files in public/assets, served from the site's own address on any host.
const portrait = { url: "/assets/jose-roberto-retrato.webp" };
const portraitSmall = { url: "/assets/jose-roberto-retrato-720.webp" };
const speaking = { url: "/assets/jose-roberto-microfone.webp" };
const shareImage = { url: "/assets/jose-roberto-compartilhamento.jpg" };

const title = "José Roberto Rodrigues Junior | Advogado em Mogi das Cruzes";
const description =
  "Dr. José Roberto Rodrigues Junior, advogado em Mogi das Cruzes. Atuação criminal, civil, de família, trabalhista, imobiliária, sucessória, empresarial e do consumidor.";

export const Route = createFileRoute("/")({
  head: () => {
    const image = `${site.url}${shareImage.url}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:type", content: "image/jpeg" },
        { property: "og:image:alt", content: `${site.name} — ${site.practice}` },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
    };
  },
  component: Index,
});

const section = "py-16 sm:py-20 lg:py-24";

function Index() {
  const latest = articles.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section id="inicio" className="relative isolate overflow-hidden pt-[4.5rem] lg:pt-0">
        <div className="relative overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%]">
          <img
            src={portrait.url}
            srcSet={`${portraitSmall.url} 720w, ${portrait.url} 1200w`}
            sizes="(min-width: 1024px) 56vw, 100vw"
            alt="José Roberto Rodrigues Junior, advogado em Mogi das Cruzes, em seu escritório"
            width={1200}
            height={1200}
            fetchPriority="high"
            className="hero-photo aspect-[5/4] w-full object-cover object-[50%_18%] sm:aspect-[16/9] lg:aspect-auto lg:h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-background via-background/15 to-transparent lg:bg-linear-to-r lg:via-background/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 hidden h-32 bg-linear-to-t from-background to-transparent lg:block"
          />
        </div>

        <div
          className={cn(
            container,
            "relative -mt-14 pb-16 lg:mt-0 lg:flex lg:min-h-[46rem] lg:items-center lg:pb-20 lg:pt-28",
          )}
        >
          <div className="max-w-xl">
            <p className={cn(eyebrow, "hero-rise")}>Escritório de advocacia · Mogi das Cruzes</p>
            <h1
              className="hero-rise mt-5 uppercase text-foreground"
              style={{ animationDelay: "120ms" }}
            >
              <span className="block text-[2.6rem] leading-[1.02] tracking-[0.03em] sm:text-6xl lg:text-[4.25rem]">
                José Roberto
                <br />
                Rodrigues Junior
              </span>
              <span className="mt-4 block font-sans text-sm font-semibold tracking-[0.42em] text-primary sm:text-base">
                {site.practice}
              </span>
            </h1>
            <span
              aria-hidden="true"
              className="hero-rise mt-7 block h-px w-16 bg-primary"
              style={{ animationDelay: "220ms" }}
            />
            <p
              className="hero-rise mt-7 font-serif text-2xl italic leading-snug text-foreground sm:text-[1.7rem]"
              style={{ animationDelay: "280ms" }}
            >
              “Estratégia jurídica, ética e compromisso com o Direito.”
            </p>
            <p
              className="hero-rise mt-6 text-[0.95rem] leading-relaxed text-silver"
              style={{ animationDelay: "360ms" }}
            >
              Escritório de advocacia com atuação multidisciplinar, dedicado à defesa dos direitos e
              interesses de pessoas físicas e jurídicas, oferecendo assessoria, consultoria e
              representação nas principais áreas do Direito.
            </p>
            <div
              className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "440ms" }}
            >
              <Link to="/" hash="atuacao" className={buttonGold}>
                Conheça as áreas
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </Link>
              <Link to="/" hash="contato" className={buttonOutline}>
                Entre em contato
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Áreas de atuação */}
      <section id="atuacao" className={cn(section, "border-y border-border bg-surface-deep")}>
        <div className={container}>
          <SectionHeading
            title="Áreas de Atuação"
            subtitle="Atuação multidisciplinar para pessoas físicas e jurídicas, em oito áreas do Direito."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {areas.map((area, index) => (
              <Reveal key={area.slug} delay={index * 110} className="h-full">
                <AreaCard area={area} number={index + 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className={section}>
        <div className={cn(container, "grid items-center gap-12 lg:grid-cols-2 lg:gap-16")}>
          <Reveal className="grid grid-cols-2 gap-3 sm:gap-5">
            <div className="aspect-[3/4] overflow-hidden border border-gold-line shadow-soft">
              <img
                src={speaking.url}
                alt="José Roberto Rodrigues Junior falando ao microfone em ambiente profissional"
                width={900}
                height={990}
                loading="lazy"
                className="size-full object-cover object-[45%_20%] transition-transform duration-[1200ms] hover:scale-[1.03]"
              />
            </div>
            <div className="mt-10 aspect-[3/4] overflow-hidden border border-gold-line shadow-soft">
              <img
                src={portraitSmall.url}
                alt="Retrato de José Roberto Rodrigues Junior em seu escritório de advocacia"
                width={720}
                height={720}
                loading="lazy"
                className="size-full object-cover transition-transform duration-[1200ms] hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className={cn(eyebrow, "flex items-center gap-4")}>
              <span aria-hidden="true" className="h-px w-10 bg-gold-line" />
              Sobre o advogado
            </p>
            <h2 className="mt-5 text-balance text-[2rem] uppercase leading-[1.1] tracking-[0.05em] text-foreground sm:text-[2.6rem]">
              Conheça José Roberto Rodrigues Junior
            </h2>
            <div className="mt-7 space-y-5 text-[0.98rem] leading-relaxed text-silver">
              <p>
                A advocacia exige conhecimento técnico, responsabilidade e uma análise cuidadosa de
                cada situação.
              </p>
              <p>
                José Roberto Rodrigues Junior é advogado e está à frente de um escritório de atuação
                multidisciplinar, com atendimento a pessoas físicas e jurídicas em Mogi das Cruzes
                e em todo o território nacional.
              </p>
              <p>
                Em sua atuação profissional, o Direito Criminal ocupa lugar de destaque, ao lado
                da atuação nas áreas civil, de família, trabalhista, imobiliária, sucessória,
                empresarial e do consumidor.
              </p>
            </div>
            <Link to="/" hash="atuacao" className={cn(buttonOutline, "mt-9")}>
              Áreas de atuação
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Destaque */}
      <section className={cn(section, "border-y border-border bg-surface-deep")}>
        <div className={cn(container, "grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20")}>
          <Reveal>
            <p className={cn(eyebrow, "flex items-center gap-4")}>
              <span aria-hidden="true" className="h-px w-10 bg-gold-line" />
              Pessoas físicas e jurídicas
            </p>
            <h2 className="mt-5 text-balance text-[2.1rem] uppercase leading-[1.08] tracking-[0.05em] text-foreground sm:text-5xl">
              Uma atuação jurídica <span className="text-primary">abrangente</span>
            </h2>
            <span aria-hidden="true" className="mt-7 block h-px w-16 bg-primary" />
            <p className="mt-7 font-serif text-[1.35rem] leading-relaxed text-silver sm:text-2xl">
              A atuação jurídica exige conhecimento, responsabilidade e atenção às particularidades
              de cada demanda. O escritório atende nas áreas criminal, civil, de família, trabalhista,
              imobiliária, sucessória, empresarial e do consumidor, buscando oferecer orientação
              jurídica adequada às necessidades de cada situação.
            </p>
            <ul className="mt-9 grid border-t border-border sm:grid-cols-2 sm:gap-x-10">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link
                    to="/areas-de-atuacao/$slug"
                    params={{ slug: area.slug }}
                    className="group flex items-center justify-between gap-4 border-b border-border py-4 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-primary"
                  >
                    {area.title}
                    <ArrowRight
                      className="size-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                      strokeWidth={1.5}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <span
              aria-hidden="true"
              className="absolute -right-3 -top-3 hidden h-full w-full border border-gold-line sm:block"
            />
            <div className="relative aspect-[4/5] overflow-hidden border border-gold-line shadow-soft">
              <img
                src={speaking.url}
                alt="José Roberto Rodrigues Junior, advogado, falando ao microfone em ambiente profissional"
                width={900}
                height={990}
                loading="lazy"
                className="size-full object-cover object-[45%_20%]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Atendimento */}
      <section className={section}>
        <div className={container}>
          <SectionHeading title="Como funciona o atendimento" />
          <AttendanceSteps />
        </div>
      </section>

      {/* Conteúdo jurídico */}
      <section id="conteudo" className={cn(section, "border-y border-border bg-surface-deep")}>
        <div className={container}>
          <SectionHeading
            title="Informação Jurídica"
            subtitle="Conteúdo jurídico educativo para ampliar o conhecimento sobre direitos e legislação."
          />
          {latest.length > 0 ? (
            <>
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {latest.map((article, index) => (
                  <Reveal key={article.slug} delay={index * 110} className="h-full">
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </div>
              <div className="mt-10 text-center">
                <Link to="/conteudo-juridico" className={buttonOutline}>
                  Ver todos os artigos
                  <ArrowRight className="size-4" strokeWidth={1.5} />
                </Link>
              </div>
            </>
          ) : (
            <ArticleTopics />
          )}
        </div>
      </section>

      {/* Localização */}
      <section id="localizacao" className={section}>
        <div className={cn(container, "grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16")}>
          <Reveal>
            <p className={cn(eyebrow, "flex items-center gap-4")}>
              <span aria-hidden="true" className="h-px w-10 bg-gold-line" />
              Mogi das Cruzes — SP
            </p>
            <h2 className="mt-5 text-balance text-[2rem] uppercase leading-[1.1] tracking-[0.05em] text-foreground sm:text-[2.6rem]">
              Nossa localização
            </h2>
            <address className="mt-7 flex gap-4 text-base not-italic leading-relaxed text-silver">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" strokeWidth={1.4} />
              <span>
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </address>
            <a href={site.mapsUrl} {...externalLink} className={cn(buttonOutline, "mt-9 w-full sm:w-auto")}>
              Ver localização
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </a>
          </Reveal>
          <Reveal delay={120} className="aspect-[4/3] overflow-hidden border border-gold-line shadow-soft lg:aspect-[16/10]">
            <iframe
              title="Mapa do escritório de José Roberto Rodrigues Junior em Mogi das Cruzes"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="size-full border-0"
            />
          </Reveal>
        </div>
      </section>

      {/* Dúvidas frequentes */}
      <section id="duvidas" className={cn(section, "border-y border-border bg-surface-deep")}>
        <div className={container}>
          <SectionHeading
            title="Dúvidas Frequentes"
            subtitle="Informações gerais sobre as áreas de atuação e o atendimento jurídico."
          />
          <Faq />
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className={section}>
        <div className={container}>
          <SectionHeading
            title="Entre em contato"
            subtitle="Para informações sobre atendimento jurídico, utilize um dos canais oficiais de comunicação."
          />
          <Reveal className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
            <a
              href={site.whatsappUrl}
              {...externalLink}
              className="flex items-center gap-5 rounded-sm bg-primary px-6 py-5 text-primary-foreground transition-colors duration-300 hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <WhatsAppIcon className="size-8 shrink-0" />
              <span className="min-w-0">
                <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em]">
                  Falar pelo WhatsApp
                </span>
                <span className="mt-1 block text-lg font-semibold">{site.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={site.instagramUrl}
              {...externalLink}
              className="flex items-center gap-5 rounded-sm border border-gold-line px-6 py-5 text-foreground transition-colors duration-300 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <InstagramIcon className="size-8 shrink-0 text-primary" />
              <span className="min-w-0">
                <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em]">
                  Acessar Instagram
                </span>
                <span className="mt-1 block truncate text-lg font-semibold">
                  {site.instagramHandle}
                </span>
              </span>
            </a>
            <a
              href={site.emailUrl}
              className="flex items-center gap-5 rounded-sm border border-gold-line px-6 py-5 text-foreground transition-colors duration-300 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:col-span-2"
            >
              <Mail className="size-8 shrink-0 text-primary" strokeWidth={1.3} />
              <span className="min-w-0">
                <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em]">
                  Enviar e-mail
                </span>
                <span className="mt-1 block break-all text-lg font-semibold">{site.email}</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
