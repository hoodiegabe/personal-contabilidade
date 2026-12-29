import { site } from "@/config/site";
import { BrandIcon } from "@/components/ui/BrandIcon";

const networks = [
  { name: "instagram", label: "Instagram" },
  { name: "linkedin", label: "LinkedIn" },
  { name: "facebook", label: "Facebook" },
] as const;

export function SocialLinks() {
  const active = networks.filter(({ name }) => site.social[name]);
  if (active.length === 0) return null;
  return (
    <ul className="-ml-3 flex">
      {active.map(({ name, label }) => (
        <li key={name}>
          <a
            href={site.social[name]!}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 place-items-center text-muted transition-colors hover:text-accent-strong"
          >
            <BrandIcon name={name} />
            <span className="sr-only">{label} (abre em nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
