import { stages } from "@/content/tax-reform";

/** Cronograma completo, sobre fundo marinho. */
export function TimelineFull({ showBasis = false }: { showBasis?: boolean }) {
  return (
    <div>
      <div className="brand-rule hidden lg:block" />
      <ol className="grid gap-8 lg:grid-cols-4 lg:gap-6">
        {stages.map((stage) => (
          <li key={stage.period} className="border-l-2 border-accent-soft pl-5 lg:border-0 lg:pt-6 lg:pl-0">
            <p className="font-display text-2xl font-bold text-accent-soft">{stage.period}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{stage.title}</h3>
            <p className="mt-2 text-on-brand">{stage.text}</p>
            {showBasis && <p className="mt-3 text-sm text-accent-soft">{stage.basis}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
