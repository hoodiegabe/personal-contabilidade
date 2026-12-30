import { hasArticles } from "@/content/articles";
import { services } from "@/content/services";

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export const navItems: NavItem[] = [
  {
    href: "/servicos",
    label: "Serviços",
    children: [
      ...services.map(({ slug, title }) => ({ href: `/servicos/${slug}`, label: title })),
      { href: "/servicos#parceiros", label: "Parceiros e descontos" },
    ],
  },
  { href: "/reforma-tributaria", label: "Reforma Tributária" },
  { href: "/sobre", label: "Sobre" },
  { href: "/calendario", label: "Calendário" },
  ...(hasArticles ? [{ href: "/conteudos", label: "Conteúdos" }] : []),
  { href: "/contato", label: "Contato" },
];
