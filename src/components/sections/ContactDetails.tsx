import { mapsUrl, site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/layout/SocialLinks";

export function ContactDetails() {
  const { address } = site;
  const link = "font-display text-xl font-bold text-brand hover:text-accent-strong hover:underline";
  return (
    <div>
      <dl className="space-y-5">
        <div>
          <dt className="text-muted">WhatsApp</dt>
          <dd>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={link}>
              {site.whatsapp.display}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-muted">Telefone fixo</dt>
          <dd>
            <a href={`tel:${site.landline.number}`} className={link}>{site.landline.display}</a>
          </dd>
        </div>
        {site.email && (
          <div>
            <dt className="text-muted">E-mail</dt>
            <dd>
              <a href={`mailto:${site.email}`} className={`${link} break-all`}>{site.email}</a>
            </dd>
          </div>
        )}
        <div>
          <dt className="text-muted">Endereço</dt>
          <dd className="text-lg text-ink">
            {address.street}, {address.complement.toLowerCase()}
            <br />
            {address.district}, {address.city} - {address.state}, {address.zip}
          </dd>
        </div>
        {site.openingHours && (
          <div>
            <dt className="text-muted">Atendimento</dt>
            <dd className="text-lg text-ink">{site.openingHours}</dd>
          </div>
        )}
      </dl>
      <Button href={mapsUrl} variant="secondary" className="mt-6">Abrir no Google Maps</Button>
      <div className="mt-4">
        <SocialLinks />
      </div>
    </div>
  );
}
