import { services } from "@/content/services";
import { site } from "@/config/site";
import type { Article } from "@/content/articles";

export function organizationSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${site.url}/#escritorio`,
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/logo-personal-contabilidade.png`,
    image: `${site.url}/opengraph-image.png`,
    telephone: [site.landline.number, `+${site.whatsapp.number}`],
    taxID: site.cnpj,
    foundingDate: String(site.foundedIn),
    ...(site.email && { email: site.email }),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.complement}, ${site.address.district}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "BR",
    },
    openingHoursSpecification: site.openingHours.flatMap(({ days, periods }) =>
      periods.map(([opens, closes]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes })),
    ),
    areaServed: [
      { "@type": "City", name: "Estrela" },
      { "@type": "Place", name: "Vale do Taquari, RS" },
      { "@type": "Country", name: "Brasil" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: `${site.url}/servicos#${service.slug}`,
        },
      })),
    },
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export function articleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    inLanguage: "pt-BR",
    mainEntityOfPage: `${site.url}/conteudos/${article.slug}`,
    author: { "@type": "Person", name: site.accountants[0].name },
    publisher: { "@id": `${site.url}/#escritorio` },
  };
}
