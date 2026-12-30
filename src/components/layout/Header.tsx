import Link from "next/link";
import { site } from "@/config/site";
import { newClientMessage, whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import { NavGroup } from "./NavGroup";
import { NavLink } from "./NavLink";
import { navItems } from "./nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="shrink-0">
          <Logo eager />
          <span className="sr-only">, página inicial</span>
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex gap-5">
            {navItems.map((item) => (
              <li key={item.href}>
                {item.children ? <NavGroup {...item} /> : <NavLink {...item} />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {site.clientPortalUrl && (
            <a
              href={site.clientPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center rounded-md border border-brand px-4 text-sm font-semibold whitespace-nowrap text-brand hover:bg-surface sm:inline-flex"
            >
              Área do Cliente
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
          <Button href={whatsappUrl(newClientMessage)} className="min-h-11! px-3.5! py-2! text-sm sm:px-4!">
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Quero ser cliente</span>
          </Button>
          <MobileMenu items={navItems} portalUrl={site.clientPortalUrl} />
        </div>
      </div>
      <div className="brand-rule" />
    </header>
  );
}
