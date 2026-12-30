import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { whatsappUrl } from "@/lib/whatsapp";

const partners = [
  { title: "Certificado digital", text: "Emissão e renovação online, com desconto para clientes." },
  { title: "Recuperação tributária", text: "Estudo de viabilidade sem custo inicial para a empresa." },
  { title: "Marcas e patentes", text: "Registro e acompanhamento por escritório especializado." },
  { title: "Emissor de notas", text: "Sistema para emitir as notas fiscais da empresa." },
  { title: "Cálculo de aposentadoria", text: "Revisão e projeção do benefício." },
];

export function Partners() {
  return (
    <Section id="parceiros" tone="surface" compact title="Parceiros do escritório">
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
