import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

type Props = { title: string; text: string; label: string; message?: string };

export function ClosingCta({ title, text, label, message }: Props) {
  return (
    <div className="border-t border-line bg-surface py-14">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-brand sm:text-3xl">{title}</h2>
          <p className="mt-2 text-lg text-muted">{text}</p>
        </div>
        <Button href={whatsappUrl(message)} className="shrink-0 self-start md:self-auto">{label}</Button>
      </Container>
    </div>
  );
}
