import { pageMetadata } from "@/lib/metadata";
import { Container, PageHeader } from "@/components/ui/Section";
import { Partners } from "@/components/sections/Partners";
import { ServiceCards } from "@/components/sections/Services";

export const metadata = pageMetadata(
  "Serviços de contabilidade",
  "Contabilidade, fiscal, folha, abertura de empresa, troca de contador, planejamento tributário, holding, precificação e valuation em Estrela/RS.",
  "/servicos",
);

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Serviços de contabilidade para cada momento da empresa"
        intro="Escolha um tema para ver o que está incluído."
      />
      <Container className="py-12">
        <ServiceCards heading="h2" />
      </Container>
      <Partners />
    </>
  );
}
