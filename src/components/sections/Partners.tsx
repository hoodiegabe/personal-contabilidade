import { partners } from "@/content/partners";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { whatsappUrl } from "@/lib/whatsapp";

export function Partners() {
  return (
    <Section id="parceiros" tone="surface" compact title="Parceiros e descontos para clientes">
      <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner) => (
          <div key={partner.title} className="border-t border-line py-5">
            <dt className="font-display text-lg font-bold text-brand">{partner.title}</dt>
            <dd className="mt-1 text-muted">{partner.text}</dd>
          </div>
        ))}
      </dl>
      <Button
        href={whatsappUrl("Olá! Vim pelo site e quero saber mais sobre os parceiros do escritório.")}
        variant="secondary"
        className="mt-5"
      >
        Falar sobre parceiros
      </Button>
    </Section>
  );
}
