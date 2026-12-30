import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { newClientMessage } from "@/lib/whatsapp";
import { PageHeader, Section } from "@/components/ui/Section";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Differentials } from "@/components/sections/Differentials";
import { Insurance } from "@/components/sections/Insurance";

export const metadata = pageMetadata(
  "Sobre o escritório",
  "Contador em Estrela/RS desde 1980, com atendimento próximo, seguro profissional, processos digitais e atuação no Vale do Taquari.",
  "/sobre",
);

const areas = [
  ["Contábil", "Registra e explica o resultado da empresa, com demonstrações e relatórios para decisão."],
  ["Fiscal", "Apura impostos, entrega declarações e acompanha certidões e mudanças na legislação."],
  ["Pessoal", "Cuida da folha, de admissões, rescisões, encargos e eSocial."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Desde 1980 ao lado de quem empreende na região"
        intro="Combinamos a experiência de décadas com processos digitais para atender empresas da abertura ao crescimento."
      />
      <Section id="proposito" title="Atender bem para atender sempre">
        <div className="grid gap-8 text-lg text-muted md:grid-cols-2 md:gap-14">
          <p>
            Esse é o nosso propósito. Na prática, significa conhecer a realidade de cada cliente, avisar antes do
            vencimento e explicar os números em linguagem clara.
          </p>
          <p>
            Estamos no Centro de Estrela e atendemos empresas de todo o Vale do Taquari. Clientes de outras cidades
            contam com o mesmo atendimento, por meios digitais.
          </p>
        </div>
      </Section>
      <Section id="diferenciais" tone="surface" title="Como trabalhamos">
        <Differentials />
      </Section>
      <Insurance />
      <Section id="areas" title="Atendimento por área">
        <dl className="grid gap-8 md:grid-cols-3">
          {areas.map(([title, text]) => (
            <div key={title} className="border-t-2 border-accent pt-5">
              <dt className="font-display text-xl font-bold text-brand">{title}</dt>
              <dd className="mt-2 text-muted">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-14 border-t border-line pt-8">
          <h3 className="text-xl font-bold text-brand">Equipe</h3>
          <p className="mt-2 text-muted">{site.team}</p>
          <h3 className="mt-8 text-xl font-bold text-brand">Responsáveis técnicos</h3>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {site.accountants.map((person) => (
              <li key={person.crc}>
                <p className="text-lg font-semibold text-brand">{person.name}</p>
                <p className="text-muted">{person.crc}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <ClosingCta
        title="Quer conhecer o escritório?"
        text="Marque uma conversa em Estrela ou por vídeo."
        label="Quero ser cliente"
        message={newClientMessage}
      />
    </>
  );
}
