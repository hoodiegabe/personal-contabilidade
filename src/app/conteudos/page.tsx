import { notFound } from "next/navigation";
import { hasArticles, visibleArticles } from "@/content/articles";
import { pageMetadata } from "@/lib/metadata";
import { Container, PageHeader } from "@/components/ui/Section";
import { ArticleCards } from "@/components/sections/ArticleCards";

export const metadata = pageMetadata(
  "Conteúdos",
  "Análises sobre legislação tributária, precificação e gestão empresarial.",
  "/conteudos",
);

export default function ArticlesPage() {
  if (!hasArticles) notFound();
  return (
    <>
      <PageHeader title="Conteúdos" intro="Análises sobre legislação tributária, precificação e gestão empresarial." />
      <Container className="py-14 sm:py-20">
        <ArticleCards articles={visibleArticles} level="h2" />
      </Container>
    </>
  );
}
