import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { allArticles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = allArticles.filter((article) => article.approved);
  const pages = [
    "", "/servicos", "/reforma-tributaria", "/sobre", "/calendario", "/contato", "/politica-de-privacidade",
    ...(articles.length > 0 ? ["/conteudos"] : []),
  ];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...articles.map((article) => ({ url: `${site.url}/conteudos/${article.slug}`, lastModified: article.date })),
  ];
}
