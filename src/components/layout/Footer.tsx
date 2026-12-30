import Link from "next/link";
import { mapsUrl, openingHours, site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Section";
import { Logo } from "@/components/ui/Logo";
import { navItems } from "./nav";
import { SocialLinks } from "./SocialLinks";

const link = "inline-flex min-h-9 items-center hover:text-accent-strong hover:underline";

export function Footer() {
  const { address } = site;
  return (
    <footer className="bg-surface text-muted">
      <div className="brand-rule" />
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr]">
        <div>
          <Logo className="w-44" />
          <p className="mt-5 max-w-xs">
            Contabilidade, fiscal, departamento pessoal e consultoria para empresas de Estrela, do Vale do Taquari e de
            outras cidades.
          </p>
          <div className="mt-4">
            <SocialLinks />
          </div>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-bold text-brand">Navegação</h2>
          <ul className="mt-3">
            {[...navItems, { href: "/calendario", label: "Calendário de obrigações" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
            {site.clientPortalUrl && (
              <li>
                <a href={site.clientPortalUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  Área do Cliente<span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div>
          <h2 className="font-bold text-brand">Contato</h2>
          <address className="mt-3 not-italic">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-strong hover:underline">
              {address.street}, {address.complement.toLowerCase()}
              <br />
              {address.district}, {address.city} - {address.state}
              <br />
              CEP {address.zip}
              <span className="sr-only"> (abre o mapa em nova aba)</span>
            </a>
            <ul className="mt-3">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={link}>
                  WhatsApp {site.whatsapp.display}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
              <li>
                <a href={`tel:${site.landline.number}`} className={link}>
                  Telefone {site.landline.display}
                </a>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className={link}>
                    {site.email}
                  </a>
                </li>
              )}
            </ul>
          </address>
          <h3 className="mt-5 font-bold text-brand">Horário de atendimento</h3>
          <ul className="mt-2 space-y-2">
            {openingHours.map(({ label, periods }) => (
              <li key={label}>
                {label}
                <br />
                {periods.join(" e ")}
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-3 py-6 pr-20! text-sm sm:flex-row sm:flex-wrap sm:justify-between sm:gap-x-8">
          <p>
            {site.name}. CNPJ {site.cnpj}
            {site.firmCrc && `. ${site.firmCrc}`}
          </p>
          <p>
            Responsáveis técnicos: {site.accountants.map(({ name, crc }) => `${name}, ${crc}`).join("; ")}
          </p>
          <Link href="/politica-de-privacidade" className="underline underline-offset-4 hover:text-accent-strong">
            Política de Privacidade
          </Link>
        </Container>
      </div>
    </footer>
  );
}
