import { site } from "@/config/site";

export const defaultMessage =
  "Olá! Vim pelo site e gostaria de agendar um diagnóstico para a minha empresa.";

export function whatsappUrl(message: string = defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
