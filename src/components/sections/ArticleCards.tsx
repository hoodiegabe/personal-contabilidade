import Link from "next/link";
import type { Article } from "@/content/articles";

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

export function ArticleCards({ articles, level = "h3" }: { articles: Article[]; level?: "h2" | "h3" }) {
  const Heading = level;
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <li
          key={article.slug}
          className="relative flex flex-col rounded-md border border-line bg-white p-6 transition-colors hover:border-accent"
        >
          <Heading className="order-2 mt-3 text-xl leading-snug font-bold text-brand">
            <Link href={`/conteudos/${article.slug}`} className="after:absolute after:inset-0">
              {article.title}
            </Link>
          </Heading>
          <p className="order-1 text-sm font-semibold text-accent-strong">
            {article.category}
            {!article.approved && " (rascunho em revisão)"}
          </p>
          <p className="order-3 mt-3 text-muted">{article.summary}</p>
          <time dateTime={article.date} className="order-4 mt-auto pt-5 text-sm text-muted">
            {formatDate(article.date)}
          </time>
        </li>
      ))}
    </ul>
  );
}
