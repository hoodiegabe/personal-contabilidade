import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { whatsappUrl } from "@/lib/whatsapp";
import { StepList } from "./StepList";

export function Steps() {
  return (
    <Section
      id="trocar-de-contador"
      tone="surface"
      compact
      title="Facilitamos a sua troca de contador"
      intro="Cuidamos da migração para a nossa contabilidade, em um processo cordial e com respeito ao trabalho do colega que atende você hoje."
    >
      <StepList />
      <div className="mt-8">
        <Button href={whatsappUrl("Olá! Vim pelo site e quero trocar de contador.")}>Quero ser cliente</Button>
      </div>
    </Section>
  );
}
