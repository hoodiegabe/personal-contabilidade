import { Button } from "@/components/ui/Button";
import { InView } from "@/components/ui/InView";
import { Section } from "@/components/ui/Section";
import { whatsappUrl } from "@/lib/whatsapp";

const points = [
  {
    title: "Proteção para a sua empresa",
    text: "Se uma falha profissional nossa causar prejuízo, há um seguro contratado para esse tipo de situação, conforme as condições da apólice.",
  },
  {
    title: "Garantia do nosso serviço",
    text: "Respondemos pelo trabalho que entregamos e tratamos qualquer correção diretamente com você.",
  },
];

export function Insurance() {
  return (
    <Section
      id="seguro"
      tone="brand"
      title="Seguro profissional que protege a sua empresa"
      intro="Sua contabilidade envolve impostos, folha e prazos. Por isso, o nosso trabalho tem o respaldo de um seguro profissional."
    >
      <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
        <InView>
          <svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-24 text-accent-soft lg:size-40"
          >
            <path
              className="motion-draw"
              pathLength={1}
              d="M24 4 7 10v12c0 11 7 18.5 17 22 10-3.5 17-11 17-22V10L24 4Z"
            />
            <path className="motion-draw" pathLength={1} d="m16 24 6 6 11-12" />
          </svg>
        </InView>
        <div>
          <dl className="grid gap-8 md:grid-cols-2">
            {points.map((point) => (
              <div key={point.title} className="border-t-2 border-accent-soft pt-5">
                <dt className="font-display text-xl font-bold">{point.title}</dt>
                <dd className="mt-2 text-on-brand">{point.text}</dd>
              </div>
            ))}
          </dl>
          <Button
            href={whatsappUrl("Olá! Vim pelo site e quero saber mais sobre o seguro profissional do escritório.")}
            variant="light"
            className="mt-10"
          >
            Saber mais sobre o seguro
          </Button>
        </div>
      </div>
    </Section>
  );
}
