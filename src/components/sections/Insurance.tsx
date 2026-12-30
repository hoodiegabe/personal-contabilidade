import { InView } from "@/components/ui/InView";
import { Container } from "@/components/ui/Section";

export function Insurance() {
  return (
    <section id="seguro" aria-labelledby="seguro-titulo" className="on-brand bg-brand py-12 text-white">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
        <InView className="shrink-0">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-20 text-accent-soft sm:size-24"
          >
            <path
              className="motion-draw"
              pathLength={1}
              d="M24 4 7 10v12c0 11 7 18.5 17 22 10-3.5 17-11 17-22V10L24 4Z"
            />
            <path className="motion-draw" pathLength={1} d="m16 24 6 6 11-12" />
          </svg>
        </InView>
        <div className="max-w-3xl">
          <h2 id="seguro-titulo" className="text-2xl leading-tight font-bold sm:text-3xl">
            Seguro profissional que protege a sua empresa
          </h2>
          <p className="mt-3 text-lg text-on-brand">
            Contamos com Seguro de Responsabilidade Civil Profissional e garantimos o nosso serviço. Mais tranquilidade
            para você, conforme as condições da apólice.
          </p>
        </div>
      </Container>
    </section>
  );
}
