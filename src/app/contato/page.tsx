import { pageMetadata } from "@/lib/metadata";
import { Container, PageHeader } from "@/components/ui/Section";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata = pageMetadata(
  "Contato",
  "Fale com a Personal Contabilidade pelo WhatsApp (51) 98151-9363 ou visite o escritório no Centro de Estrela/RS.",
  "/contato",
);

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Fale com o escritório" intro="Atendemos em Estrela/RS e, por meios digitais, empresas de outras cidades." />
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.4fr]">
        <ContactDetails />
        <ContactForm />
      </Container>
    </>
  );
}
