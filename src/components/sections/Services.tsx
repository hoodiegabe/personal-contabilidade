import Link from "next/link";
import { services } from "@/content/services";
import { CheckList } from "@/components/ui/CheckList";
import { Section } from "@/components/ui/Section";

const hrefFor = (slug: string) => (slug === "reforma-tributaria" ? "/reforma-tributaria" : `/servicos#${slug}`);

export function Services() {
  const [main, ...others] = services;
  return (
    <Section
      id="servicos"
      title="O que fazemos pela sua empresa"
      intro="Da obrigação mensal à decisão estratégica, com a mesma equipe acompanhando os números."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article className="relative rounded-md border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-8 md:col-span-full md:grid md:grid-cols-2 md:gap-10">
          <div>
            <h3 className="text-2xl font-bold text-brand sm:text-3xl">
              <Link href={hrefFor(main.slug)} className="after:absolute after:inset-0">
                {main.title}
              </Link>
            </h3>
            <p className="mt-3 text-lg text-muted">{main.summary}</p>
          </div>
          <CheckList items={main.items} className="mt-6 md:mt-1" />
        </article>
        {others.map((service) => (
          <article
            key={service.slug}
            className="relative rounded-md border border-line bg-white p-6 transition-colors hover:border-accent sm:p-8"
          >
            <h3 className="text-xl font-bold text-brand">
              <Link href={hrefFor(service.slug)} className="after:absolute after:inset-0">
                {service.title}
              </Link>
            </h3>
            <p className="mt-2 text-muted">{service.summary}</p>
            <CheckList items={service.items} className="mt-5" />
          </article>
        ))}
      </div>
    </Section>
  );
}
