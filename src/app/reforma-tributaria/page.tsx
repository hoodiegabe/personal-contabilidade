import { taxReformCheckedOn } from "@/content/tax-reform";
import { pageMetadata } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { PageHeader, Section } from "@/components/ui/Section";
import { TimelineFull } from "@/components/ui/Timeline";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const metadata = pageMetadata(
  "Reforma Tributária para empresas",
  "Cronograma da transição para CBS e IBS, Simples Híbrido, revisão de preços e crédito de estoque. Diagnóstico para empresas em Estrela/RS e região.",
  "/reforma-tributaria",
);

const message = "Olá! Vim pelo site e quero agendar um diagnóstico sobre a Reforma Tributária.";

const topics = [
  {
    title: "Preço e margem",
    text: "A CBS e o IBS não integram a própria base de cálculo, e as compras podem gerar crédito. Um markup montado para PIS e Cofins precisa ser refeito, não apenas atualizado.",
    question: "Seu preço atual mantém a margem com a CBS?",
  },
  {
    title: "Simples Nacional ou Simples Híbrido",
    text: "O optante do Simples pode recolher CBS e IBS pelo regime regular. O mercado chama isso de Simples Híbrido, nome que não está na lei. A opção muda o crédito que o seu cliente aproveita e os controles que a sua empresa precisa ter.",
    question: "Seus clientes são empresas que aproveitam crédito?",
  },
  {
    title: "Crédito sobre o estoque",
    text: "Há um crédito presumido de CBS sobre o estoque existente em 1º de janeiro de 2027, restrito a quem está no regime regular da CBS e às hipóteses da lei. O prazo para apropriar vai até junho de 2027.",
    question: "O inventário da virada do ano está documentado?",
  },
  {
    title: "Imposto Seletivo",
    text: "Incide sobre bens e serviços prejudiciais à saúde ou ao meio ambiente. A cobrança começa quando as alíquotas fixadas em lei passarem a produzir efeito.",
    question: "Algum produto que você vende está na lista?",
  },
];

export default function TaxReformPage() {
  return (
    <>
      <PageHeader
        title="Reforma Tributária: o que muda na sua empresa e quando"
        intro="A transição vai até 2033. O impacto depende do que você compra, do que vende e de quem são os seus clientes."
      >
        <Button href={whatsappUrl(message)}>Agendar conversa diagnóstica</Button>
      </PageHeader>
      <Section id="cronograma" tone="brand" title="Cronograma da transição">
        <TimelineFull showBasis />
        <p className="mt-10 text-sm text-on-brand">
          Resumo informativo conferido na legislação em {taxReformCheckedOn}. Regras específicas podem alterar o
          resultado de cada empresa.
        </p>
      </Section>
      <Section id="impactos" title="O que vale analisar agora">
        <dl className="grid gap-x-12 md:grid-cols-2">
          {topics.map((topic) => (
            <div key={topic.title} className="border-t border-line py-7">
              <dt className="font-display text-xl font-bold text-brand">{topic.title}</dt>
              <dd className="mt-2 text-muted">
                {topic.text}
                <strong className="mt-3 block font-semibold text-ink">{topic.question}</strong>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section
        id="diagnostico"
        tone="surface"
        title="Como fazemos o diagnóstico"
        intro="Usamos os dados reais da empresa, não médias de mercado."
      >
        <ol className="grid gap-8 md:grid-cols-3">
          {[
            ["Levantamento", "Reunimos compras, vendas, contratos, folha e perfil dos clientes."],
            ["Simulação", "Comparamos regimes, preços e créditos em cada etapa da transição."],
            ["Plano de ajustes", "Você recebe as mudanças recomendadas, em ordem de prioridade."],
          ].map(([title, text], index) => (
            <li key={title} className="border-t-2 border-accent pt-5">
              <h3 className="text-xl font-bold text-brand">
                {index + 1}. {title}
              </h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <ClosingCta
        title="Comece pelos números da sua empresa"
        text="Na primeira conversa, indicamos quais dados separar para a simulação."
        label="Agendar conversa diagnóstica"
        message={message}
      />
    </>
  );
}
