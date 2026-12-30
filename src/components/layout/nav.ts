import { hasArticles } from "@/content/articles";

export const navItems = [
  { href: "/servicos", label: "Serviços" },
  { href: "/reforma-tributaria", label: "Reforma Tributária" },
  { href: "/sobre", label: "Sobre" },
  { href: "/calendario", label: "Calendário" },
  ...(hasArticles ? [{ href: "/conteudos", label: "Conteúdos" }] : []),
  { href: "/contato", label: "Contato" },
];
