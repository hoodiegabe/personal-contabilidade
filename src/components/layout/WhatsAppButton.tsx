import { whatsappUrl } from "@/lib/whatsapp";
import { BrandIcon } from "@/components/ui/BrandIcon";

export function WhatsAppButton() {
  return (
    <aside aria-label="Atalho para o WhatsApp">
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-30 grid size-13 place-items-center rounded-full border-2 border-white bg-brand text-white shadow-md transition-colors hover:bg-accent-strong sm:right-6 sm:bottom-6"
    >
      <BrandIcon name="whatsapp" className="size-6" />
      <span className="sr-only">Conversar pelo WhatsApp (abre em nova aba)</span>
    </a>
    </aside>
  );
}
