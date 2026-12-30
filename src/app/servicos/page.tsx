import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button, TextLink } from "@/components/ui/Button";
import { Container, PageHeader } from "@/components/ui/Section";
import { Partners } from "@/components/sections/Partners";
import { Steps } from "@/components/sections/Steps";

export const metadata = pageMetadata(
  "Serviços contábeis e consultoria",
  "Contabilidade, fiscal, folha, Reforma Tributária, societário, holdings, precificação, valuation e abertura de empresas em Estrela/RS.",
  "/servicos",
);

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Serviços para manter a empresa em dia e decidir com números"
        intro="Contrate a rotina completa ou um trabalho específico. O escopo é definido conforme o tamanho e o momento da empresa."
      >
        <nav aria-label="Serviços nesta página">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {services.map((service) => (
              <li key={service.slug}>
                <TextLink href={`#${service.slug}`}>{service.title}</TextLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <Container className="py-6 sm:py-10">
        {services.map((service) => (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-titulo`}
            className="grid gap-8 border-b border-line py-12 last:border-0 lg:grid-cols-2 lg:gap-16"
          >
            <div>
              <h2 id={`${service.slug}-titulo`} className="text-3xl leading-tight font-bold text-brand">
                {service.title}
              </h2>
              <p className="mt-3 text-lg text-ink">{service.summary}</p>
              <p className="mt-4 text-muted">{service.detail}</p>
              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
                <Button href={whatsappUrl(service.message)}>Falar sobre este serviço</Button>
                {service.slug === "reforma-tributaria" && <TextLink href="/reforma-tributaria">Ver o cronograma</TextLink>}
              </div>
            </div>
            <dl>
              {service.scope.map((item) => (
                <div key={item.title} className="border-t border-line py-5">
                  <dt className="font-display text-lg font-bold text-brand">{item.title}</dt>
                  <dd className="mt-1 text-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </Container>
      <Steps />
      <Partners />
    </>
  );
}
