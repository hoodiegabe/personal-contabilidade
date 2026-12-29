import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: "pt_BR",
      type: "website",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
    },
  };
}
