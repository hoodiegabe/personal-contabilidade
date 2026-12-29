import { Section } from "@/components/ui/Section";

const steps = [
  { title: "Conversa inicial", text: "Entendemos a operação, o regime atual e as pendências da empresa." },
  { title: "Proposta sob medida", text: "Você recebe o escopo e os valores conforme o tamanho da empresa." },
  { title: "Transferência", text: "Solicitamos os documentos ao escritório atual e assumimos as rotinas." },
];

export function Steps() {
  return (
    <Section id="trocar-de-contador" tone="surface" title="Como trocar de contador" intro="Três passos, sem parar a rotina da empresa.">
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="border-t-2 border-accent pt-5">
            <p aria-hidden="true" className="font-display text-3xl font-bold text-accent">
              {index + 1}
            </p>
            <h3 className="mt-2 text-xl font-bold text-brand">{step.title}</h3>
            <p className="mt-2 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
