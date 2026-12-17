import { createFileRoute } from "@tanstack/react-router";
import { ArticleCard, ArticleTopics } from "@/components/site/Articles";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { container } from "@/components/site/styles";
import { articles } from "@/content/articles";

const title = "Conteúdo Jurídico | José Roberto Rodrigues Junior — Advocacia";
const description =
  "Informação jurídica educativa sobre Direito Criminal, Civil, de Família, do Trabalho, Imobiliário, das Sucessões, Empresarial e Contratual e do Consumidor.";

export const Route = createFileRoute("/conteudo-juridico/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContentPage,
});

function ContentPage() {
  return (
    <section className="pb-20 pt-32 sm:pt-40 lg:pb-28">
      <div className={container}>
        <SectionHeading
          as="h1"
          title="Informação Jurídica"
          subtitle="Conteúdo jurídico educativo para ampliar o conhecimento sobre direitos e legislação."
        />
        {articles.length > 0 ? (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <Reveal key={article.slug} delay={(index % 3) * 110} className="h-full">
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        ) : (
          <ArticleTopics />
        )}
      </div>
    </section>
  );
}
