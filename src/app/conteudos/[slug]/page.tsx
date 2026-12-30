import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { allArticles, visibleArticles } from "@/content/articles";
import { pageMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";
import { TextLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { formatDate } from "@/components/sections/ArticleCards";
import { ClosingCta } from "@/components/sections/ClosingCta";

type Props = PageProps<"/conteudos/[slug]">;

// Todos os artigos são gerados no build; endereços desconhecidos resolvem no servidor.
export const instant = false;

// Inclui os rascunhos: a rota existe, mas responde 404 até a aprovação.
export function generateStaticParams() {
  return allArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = visibleArticles.find((item) => item.slug === slug);
  if (!article) return { title: "Página não encontrada", robots: { index: false } };
  return {
    ...pageMetadata(article.title, article.summary, `/conteudos/${slug}`),
    ...(!article.approved && { robots: { index: false } }),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = visibleArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <TextLink href="/conteudos">Todos os conteúdos</TextLink>
        {!article.approved && (
          <p className="mt-4 rounded-md border border-danger p-4 font-semibold text-danger">
            Rascunho em revisão. Não aparece no site publicado.
          </p>
        )}
        <p className="mt-6 font-semibold text-accent-strong">{article.category}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold text-brand sm:text-[2.75rem]">{article.title}</h1>
        <p className="mt-5 text-xl text-muted">{article.summary}</p>
        <p className="mt-5 border-b border-line pb-8 text-sm text-muted">
          Por {site.accountants[0].name}, {site.accountants[0].crc}, em{" "}
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </p>
        <div className="text-lg leading-relaxed">
          {article.sections.map((section) => (
            <section key={section.heading ?? "abertura"} className="mt-8">
              {section.heading && <h2 className="mb-3 text-2xl font-bold text-brand">{section.heading}</h2>}
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 first:mt-0">{paragraph}</p>
              ))}
              {section.list && (
                <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-accent">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <footer className="mt-12 border-t border-line pt-6 text-muted">
          <h2 className="font-bold text-brand">Base legal</h2>
          <ul className="mt-2">
            {article.sources.map((source) => (
              <li key={source.label}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent-strong">
                  {source.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">Conteúdo informativo. A aplicação depende da análise de cada empresa.</p>
        </footer>
        {article.approved && <JsonLd data={articleSchema(article)} />}
      </article>
      <ClosingCta
        title="Como isso afeta a sua empresa?"
        text="Analisamos o seu caso com os números reais."
        label="Falar com especialista"
        message={`Olá! Li o conteúdo "${article.title}" no site e quero conversar.`}
      />
    </>
  );
}
