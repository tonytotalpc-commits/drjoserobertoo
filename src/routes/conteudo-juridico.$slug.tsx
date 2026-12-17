import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { buttonOutline, container, eyebrow } from "@/components/site/styles";
import { articles, formatArticleDate } from "@/content/articles";
import { site } from "@/content/site";

export const Route = createFileRoute("/conteudo-juridico/$slug")({
  loader: ({ params }) => {
    const article = articles.find((item) => item.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Conteúdo Jurídico | José Roberto Rodrigues Junior" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.title} | José Roberto Rodrigues Junior`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.title,
            description: loaderData.description,
            datePublished: loaderData.publishedAt,
            author: { "@type": "Person", name: site.name },
          }),
        },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function BackLink() {
  return (
    <Link to="/conteudo-juridico" className={buttonOutline}>
      <ArrowLeft className="size-4" strokeWidth={1.5} />
      Conteúdo jurídico
    </Link>
  );
}

function ArticleNotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pt-28">
      <div className={`${container} text-center`}>
        <h1 className="text-3xl uppercase tracking-[0.08em] text-foreground">
          Artigo não encontrado
        </h1>
        <p className="mb-8 mt-3 text-sm text-muted-foreground">
          Este conteúdo não existe ou foi removido.
        </p>
        <BackLink />
      </div>
    </section>
  );
}

function ArticleError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className="flex min-h-[70vh] items-center pt-28">
      <div className={`${container} text-center`}>
        <h1 className="text-3xl uppercase tracking-[0.08em] text-foreground">
          Não foi possível carregar o artigo
        </h1>
        <p className="mb-8 mt-3 text-sm text-muted-foreground">Tente novamente em instantes.</p>
        <BackLink />
      </div>
    </section>
  );
}

function ArticlePage() {
  const article = Route.useLoaderData();

  return (
    <article className="pb-20 pt-32 sm:pt-40 lg:pb-28">
      <div className={`${container} max-w-3xl`}>
        <p className={eyebrow}>{article.topic}</p>
        <h1 className="mt-5 text-4xl leading-[1.1] text-foreground sm:text-5xl">{article.title}</h1>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4 text-primary" strokeWidth={1.5} />
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
          <span aria-hidden="true">·</span>
          {site.name}
        </p>
        <div className="mt-10 aspect-[16/9] overflow-hidden border border-gold-line">
          <img
            src={article.cover.url}
            alt={article.cover.alt}
            fetchPriority="high"
            className="size-full object-cover"
          />
        </div>
        <div className="mt-10 space-y-6 text-[1.02rem] leading-[1.8] text-silver">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-12 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
          Conteúdo de caráter informativo, que não substitui uma análise jurídica individualizada.
        </p>
        <div className="mt-10">
          <BackLink />
        </div>
      </div>
    </article>
  );
}
