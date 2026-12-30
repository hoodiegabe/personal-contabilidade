import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button, TextLink } from "@/components/ui/Button";
import { Container, PageHeader } from "@/components/ui/Section";
import { StepList } from "@/components/sections/StepList";

type Props = PageProps<"/servicos/[slug]">;

// Todas as páginas são geradas no build; endereços desconhecidos resolvem no servidor.
export const instant = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function findService(params: Props["params"]) {
  const { slug } = await params;
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await findService(params);
  if (!service) return { title: "Página não encontrada", robots: { index: false } };
  return pageMetadata(service.title, service.description, `/servicos/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  if (!service) notFound();
  const others = services.filter(({ slug }) => slug !== service.slug);

  return (
    <>
      <PageHeader title={service.heading} intro={service.detail}>
        <Button href={whatsappUrl(service.message)}>Falar sobre este serviço</Button>
      </PageHeader>
      <Container className="py-12 sm:py-14">
        {service.scope.length === 0 ? (
          <StepList heading="h2" />
        ) : (
          <>
            <h2 className="text-2xl font-bold text-brand sm:text-3xl">
              {service.scope.some(({ separate }) => separate) ? "O que fazemos" : "O que está incluído"}
            </h2>
            <dl className="mt-6 grid gap-x-12 md:grid-cols-2">
              {service.scope.map((item) => (
                <div key={item.title} className="border-t border-line py-5">
                  <dt className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-lg font-bold text-brand">
                    {item.title}
                    {item.separate && (
                      <span className="rounded-sm border border-accent px-2 py-0.5 font-sans text-sm font-semibold text-accent-strong">
                        Contratado à parte
                      </span>
                    )}
                  </dt>
                  <dd className="mt-1 text-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {service.slug === "planejamento-tributario" && (
          <TextLink href="/reforma-tributaria" className="mt-4">
            Ver o que muda com a Reforma Tributária
          </TextLink>
        )}
      </Container>
      <nav aria-labelledby="outros-servicos" className="border-t border-line bg-surface py-10">
        <Container>
          <h2 id="outros-servicos" className="text-xl font-bold text-brand">
            Outros serviços
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            {others.map(({ slug, title }) => (
              <li key={slug}>
                <TextLink href={`/servicos/${slug}`}>{title}</TextLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </>
  );
}
