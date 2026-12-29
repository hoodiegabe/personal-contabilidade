import { articles as all } from "./articles";

export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: "Legislação tributária" | "Precificação" | "Gestão empresarial";
  /** AAAA-MM-DD */
  date: string;
  /** Só vai ao ar com `true`, depois da revisão do responsável técnico. */
  approved: boolean;
  sections: { heading?: string; paragraphs: string[]; list?: string[] }[];
  sources: { label: string; url: string }[];
};

/** Rascunhos aparecem em desenvolvimento ou com SHOW_DRAFTS=true. */
export const showDrafts =
  process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "true";

export const allArticles = all;

export const visibleArticles = all
  .filter((article) => article.approved || showDrafts)
  .sort((a, b) => b.date.localeCompare(a.date));

export const hasArticles = visibleArticles.length > 0;
