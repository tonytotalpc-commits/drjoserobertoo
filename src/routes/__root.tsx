import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useLocation,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { areas } from "../content/areas";
import { site } from "../content/site";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";
import { WhatsAppFloat } from "../components/site/WhatsAppFloat";
import { buttonGold, buttonOutline } from "../components/site/styles";

const siteTitle = "José Roberto Rodrigues Junior | Advocacia em Mogi das Cruzes";
const siteDescription =
  "Escritório de advocacia multidisciplinar em Mogi das Cruzes, com atuação nas áreas criminal, civil, de família, trabalhista, imobiliária, sucessória, empresarial e do consumidor.";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5 pt-24">
      <div className="max-w-md text-center">
        <p className="font-serif text-7xl text-primary">404</p>
        <h1 className="mt-4 text-3xl uppercase tracking-[0.08em] text-foreground">
          Página não encontrada
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          O endereço acessado não existe ou foi alterado.
        </p>
        <div className="mt-8">
          <Link to="/" className={buttonGold}>
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <h1 className="text-3xl uppercase tracking-[0.08em] text-foreground">
          Não foi possível carregar a página
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Ocorreu um erro inesperado. Tente novamente ou volte ao início.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={buttonGold}
          >
            Tentar novamente
          </button>
          <a href="/" className={buttonOutline}>
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    // Always the official address, so every host (preview included) points search engines to it.
    const origin = site.url;
    const pathname = matches[matches.length - 1]?.pathname ?? "/";
    const path = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const url = `${origin}${path}`;
    const officeName = `${site.name} — ${site.practice}`;

    return {
      // Each content route sets its own title and description. Never add og:image here.
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#07131D" },
        { title: siteTitle },
        { name: "description", content: siteDescription },
        { name: "author", content: site.name },
        { property: "og:site_name", content: officeName },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:title", content: siteTitle },
        { property: "og:description", content: siteDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:url", content: url },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        // Office mark (JR monogram) in every format browsers and search engines ask for.
        { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "icon", href: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
        { rel: "icon", href: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Mulish:wght@400;500;600;700&display=swap",
        },
        { rel: "canonical", href: url },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "LegalService",
                "@id": `${origin}/#escritorio`,
                name: officeName,
                alternateName: site.practiceVariants,
                description: siteDescription,
                url: `${origin}/`,
                image: `${origin}/assets/jose-roberto-compartilhamento.jpg`,
                logo: `${origin}/favicon-512x512.png`,
                telephone: site.phoneE164,
                email: site.email,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Rua Manuel de Oliveira, 269, Torre 2, Sala 417, Patteo Mogilar",
                  addressLocality: "Mogi das Cruzes",
                  addressRegion: "SP",
                  addressCountry: "BR",
                },
                areaServed: [
                  { "@type": "City", name: "Mogi das Cruzes" },
                  { "@type": "Country", name: "Brasil" },
                ],
                knowsAbout: areas.map((area) => area.title),
                sameAs: [site.instagramUrl],
                founder: { "@id": `${origin}/#advogado` },
              },
              {
                "@type": "Person",
                "@id": `${origin}/#advogado`,
                name: site.name,
                alternateName: site.nameVariants,
                givenName: "José Roberto",
                familyName: "Rodrigues Junior",
                honorificPrefix: "Dr.",
                jobTitle: "Advogado",
                identifier: site.oab,
                url: `${origin}/`,
                image: `${origin}/assets/jose-roberto-retrato.webp`,
                telephone: site.phoneE164,
                email: site.email,
                worksFor: { "@id": `${origin}/#escritorio` },
                workLocation: { "@type": "Place", name: "Mogi das Cruzes — SP" },
                sameAs: [site.instagramUrl],
              },
              {
                "@type": "WebSite",
                "@id": `${origin}/#site`,
                url: `${origin}/`,
                name: officeName,
                alternateName: [site.name, ...site.practiceVariants],
                inLanguage: "pt-BR",
                publisher: { "@id": `${origin}/#escritorio` },
              },
            ],
          }),
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Ir para o conteúdo
      </a>
      <SiteHeader />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <main id="conteudo-principal" key={pathname} className="page-enter">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </QueryClientProvider>
  );
}
