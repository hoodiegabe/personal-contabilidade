import { partners } from "@/content/partners";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

/** Faixa curta da página inicial. A lista completa fica em /servicos#parceiros. */
export function PartnersStrip() {
  return (
    <section aria-labelledby="vantagens-titulo" className="border-b border-line bg-surface py-9">
      <Container className="grid gap-6 lg:grid-cols-[1fr_2.6fr] lg:items-center lg:gap-10">
        <div>
          <h2 id="vantagens-titulo" className="text-xl leading-tight font-bold text-brand sm:text-2xl">
            Vantagens para quem é cliente
          </h2>
          <TextLink href="/servicos#parceiros" className="mt-1">Ver todos os parceiros</TextLink>
        </div>
        <dl className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {partners
            .filter(({ benefit }) => benefit)
            .map(({ title, benefit }) => (
              <div key={title} className="border-l-2 border-accent pl-4">
                <dt className="font-display text-lg font-bold text-brand">{title}</dt>
                <dd className="text-muted">{benefit}</dd>
              </div>
            ))}
        </dl>
      </Container>
    </section>
  );
}
