import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { whatsappUrl } from "@/lib/whatsapp";

const partners = [
  { title: "Certificado digital", text: "Emissão e renovação do certificado da empresa e dos sócios." },
  { title: "Recuperação tributária", text: "Análise de tributos pagos a mais e pedido dos valores, quando houver direito." },
  { title: "Emissor de notas", text: "Sistema para emitir as notas fiscais da sua empresa." },
];

export function Partners() {
  return (
    <Section
      id="parceiros"
      title="Parceiros com desconto para clientes"
      intro="Indicamos empresas parceiras que oferecem desconto aos clientes do escritório."
    >
      <dl className="grid gap-5 md:grid-cols-3">
        {partners.map((partner) => (
          <div key={partner.title} className="rounded-md border border-line bg-surface p-6 sm:p-7">
            <dt className="font-display text-xl font-bold text-brand">{partner.title}</dt>
            <dd className="mt-2 text-muted">{partner.text}</dd>
          </div>
        ))}
      </dl>
      <Button
        href={whatsappUrl("Olá! Vim pelo site e quero saber os descontos com parceiros.")}
        variant="secondary"
        className="mt-8"
      >
        Consultar descontos
      </Button>
    </Section>
  );
}
