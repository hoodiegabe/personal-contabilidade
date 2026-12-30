import { mapsUrl, openingHours, site } from "@/config/site";
import { newClientMessage, whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Container, Section } from "@/components/ui/Section";
import { Insurance } from "@/components/sections/Insurance";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { ServiceCards } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";

export default function Home() {
  const { address } = site;
  return (
    <>
      <div className="bg-surface">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <h1 className="text-[2.125rem] leading-[1.12] font-bold tracking-tight text-brand sm:text-5xl">
              Contabilidade em Estrela/RS para empresas que querem crescer com segurança
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Contábil, fiscal e folha em dia, com orientação próxima para decidir sobre impostos, preços e Reforma
              Tributária.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappUrl(newClientMessage)}>Quero ser cliente</Button>
              <Button href="/servicos" variant="secondary">Conhecer os serviços</Button>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
            {site.stats.map((stat) => (
              <div key={stat.value} className="flex flex-col-reverse justify-end bg-white p-4 sm:p-5">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="font-display text-xl font-bold whitespace-nowrap text-brand sm:text-2xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Section id="servicos" compact title="O que fazemos pela sua empresa">
        <ServiceCards heading="h3" />
      </Section>

      <section aria-labelledby="reforma-titulo" className="on-brand bg-accent-strong py-10 text-white">
        <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 id="reforma-titulo" className="text-2xl leading-tight font-bold sm:text-3xl">
              Reforma Tributária: em 2027 a CBS substitui PIS e Cofins
            </h2>
            <p className="mt-2">Avaliamos o impacto em preço, margem e regime da sua empresa.</p>
          </div>
          <Button href="/reforma-tributaria" variant="light" className="shrink-0 self-start md:self-auto">
            Ver o que muda
          </Button>
        </Container>
      </section>

      <Steps />
      <Insurance />
      <PartnersStrip />

      <Section id="contato" compact title="Fale com o escritório">
        <dl className="grid gap-6 md:grid-cols-3">
          <div>
            <dt className="text-muted">WhatsApp e telefone</dt>
            {[
              [whatsappUrl(), site.whatsapp.display],
              [`tel:${site.landline.number}`, site.landline.display],
            ].map(([href, label]) => (
              <dd key={href}>
                <a
                  href={href}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex min-h-9 items-center font-display text-xl font-bold text-brand hover:text-accent-strong hover:underline"
                >
                  {label}
                  {href.startsWith("http") && <span className="sr-only"> (abre em nova aba)</span>}
                </a>
              </dd>
            ))}
          </div>
          <div>
            <dt className="text-muted">Endereço</dt>
            <dd className="mt-1">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-strong hover:underline">
                {address.street}, {address.complement.toLowerCase()}
                <br />
                {address.district}, {address.city} - {address.state}, {address.zip}
                <span className="sr-only"> (abre o mapa em nova aba)</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">Horário de atendimento</dt>
            {openingHours.map(({ label, periods }) => (
              <dd key={label} className="mt-1">
                <span className="font-semibold">{label}</span>
                <br />
                {periods.join(" e ")}
              </dd>
            ))}
          </div>
        </dl>
        <Button href="/contato" variant="secondary" className="mt-7">Enviar mensagem</Button>
      </Section>
    </>
  );
}
