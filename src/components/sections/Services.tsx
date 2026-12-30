import Link from "next/link";
import { services } from "@/content/services";

/** Cards curtos que levam à página de cada serviço. */
export function ServiceCards({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <li
          key={service.slug}
          className="relative rounded-md border border-line bg-white p-5 transition-colors hover:border-accent"
        >
          <Heading className="flex justify-between gap-3 text-lg font-bold text-brand">
            <Link href={`/servicos/${service.slug}`} className="after:absolute after:inset-0">
              {service.title}
            </Link>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="mt-1.5 size-4 shrink-0 text-accent"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Heading>
          <p className="mt-1.5 text-muted">{service.summary}</p>
        </li>
      ))}
    </ul>
  );
}
