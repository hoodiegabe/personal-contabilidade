import { InView } from "@/components/ui/InView";

const steps = [
  {
    title: "Conversa e proposta",
    text: "Entendemos o que a empresa precisa e enviamos o escopo e os valores.",
    icon: "M4 5h16v11H10l-4 4v-4H4V5Zm4 4h8M8 12h5",
  },
  {
    title: "Contato entre os escritórios",
    text: "Solicitamos os documentos e combinamos a passagem diretamente com o seu contador atual.",
    icon: "M4 8h14m-4-4 4 4-4 4M20 16H6m4-4-4 4 4 4",
  },
  {
    title: "Início do atendimento",
    text: "Organizamos as rotinas e apresentamos a equipe que vai atender você.",
    icon: "M5 4h14v17H5V4Zm4-2h6v4H9V2Zm0 11 2.5 2.5L15.5 11",
  },
];

/** Os três passos da troca de contador. */
export function StepList({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="relative">
      <InView className="absolute top-9 right-1/3 left-0 hidden md:block">
        <div className="motion-line origin-left border-t border-accent/40" />
      </InView>
      <ol className="relative grid gap-8 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <li key={step.title}>
            <InView order={index} className="relative">
              <div
                aria-hidden="true"
                className="motion-pop relative grid size-18 place-items-center rounded-full bg-brand text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-8"
                >
                  <path d={step.icon} />
                </svg>
                <span className="absolute -top-1 -right-2 grid size-8 place-items-center rounded-full border border-line bg-white font-display font-bold text-accent-strong">
                  {index + 1}
                </span>
              </div>
              <Heading className="motion-rise mt-5 text-xl font-bold text-brand">{step.title}</Heading>
              <p className="motion-rise mt-2 text-muted">{step.text}</p>
            </InView>
          </li>
        ))}
      </ol>
    </div>
  );
}
