import { PageHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <PageHeader title="Página não encontrada" intro="O endereço pode ter mudado ou não existe mais.">
      <Button href="/">Voltar ao início</Button>
    </PageHeader>
  );
}
