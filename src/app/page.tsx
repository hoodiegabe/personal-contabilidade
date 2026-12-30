import { site } from "@/config/site";
import { hasArticles, visibleArticles } from "@/content/articles";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button, TextLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Container, Section } from "@/components/ui/Section";
import { TimelineCompact, TimelineFull } from "@/components/ui/Timeline";
import { ArticleCards } from "@/components/sections/ArticleCards";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { ContactForm } from "@/components/sections/ContactForm";
import { Differentials } from "@/components/sections/Differentials";
import { Insurance } from "@/components/sections/Insurance";
import { Partners } from "@/components/sections/Partners";
import { Services } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";
import { UpcomingDates } from "@/components/sections/UpcomingDates";

export default function Home() {
  return (
    <>
      <div className="bg-surface">
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="font-semibold text-accent-strong">Contabilidade consultiva em Estrela/RS</p>
            <h1 className="mt-4 text-[2.125rem] leading-[1.12] font-bold tracking-tight text-brand sm:text-5xl xl:text-[3.25rem]">
              Segurança fiscal e números claros para atravessar a Reforma Tributária
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Cuidamos da rotina contábil, fiscal e de folha da sua empresa e mostramos o que muda em preço, margem e
              regime tributário antes de você decidir.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappUrl()}>Agendar diagnóstico</Button>
              <Button href="/servicos" variant="secondary">Conhecer os serviços</Button>
            </div>
            <a
              href="#seguro"
              className="mt-6 inline-flex min-h-11 items-center gap-2.5 font-semibold text-brand hover:text-accent-strong hover:underline"
            >
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true" className="size-6 shrink-0 text-accent">
                <path d="M24 4 7 10v12c0 11 7 18.5 17 22 10-3.5 17-11 17-22V10L24 4Z" />
                <path d="m16 24 6 6 11-12" />
              </svg>
              Seguro profissional que protege a sua empresa
            </a>
          </div>
          <TimelineCompact />
        </Container>
      </div>

      <div className="border-y border-line bg-white">
        <Container>
          <dl className="grid gap-x-8 py-3 sm:grid-cols-2 sm:py-5 lg:grid-cols-4">
            {site.stats.map((stat) => (
              <div key={stat.value} className="flex flex-col-reverse justify-end py-4">
                <dt className="text-muted">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-brand">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Services />

      <Section
        id="reforma"
        tone="brand"
        title="A transição começa a pesar no caixa em 2027"
        intro="CBS, IBS e Imposto Seletivo mudam a forma de calcular preço, crédito e margem. Analisamos os números da sua empresa e mostramos o que ajustar em cada etapa."
      >
        <TimelineFull />
        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Button href={whatsappUrl("Olá! Vim pelo site e quero agendar uma conversa sobre a Reforma Tributária.")} variant="light">
            Agendar conversa diagnóstica
          </Button>
          <TextLink href="/reforma-tributaria" className="text-white! decoration-accent-soft! hover:decoration-white!">
            Entender o que muda
          </TextLink>
        </div>
      </Section>

      <Section
        id="escritorio"
        title="Um escritório de Estrela, perto de quem decide"
        intro="Desde 1980, atendemos empresas de Estrela e da região. Para outras cidades, o atendimento é digital."
      >
        <Differentials />
        <TextLink href="/sobre" className="mt-4">Conhecer o escritório</TextLink>
      </Section>

      <Steps />
      <Insurance />
      <Partners />
      <UpcomingDates />

      {hasArticles && (
        <Section id="conteudos" tone="surface" title="Conteúdos para decidir melhor" intro="Análises sobre legislação tributária, precificação e gestão.">
          <ArticleCards articles={visibleArticles.slice(0, 3)} />
          <TextLink href="/conteudos" className="mt-6">Ver todos os conteúdos</TextLink>
        </Section>
      )}

      <Section
        id="contato"
        tone={hasArticles ? "white" : "surface"}
        title="Vamos conversar sobre a sua empresa"
        intro="Conte o que você precisa. A primeira conversa serve para entender a situação e indicar o caminho."
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <ContactDetails />
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
