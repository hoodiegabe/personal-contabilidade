import { stages } from "@/content/tax-reform";
import { getToday } from "@/lib/today";

/** Resumo do cronograma, usado no hero. */
export async function TimelineCompact() {
  const year = Number((await getToday()).slice(0, 4));
  return (
    <div className="rounded-md border border-line bg-white p-6 sm:p-8">
      <h2 className="text-xl font-bold text-brand">Reforma Tributária, etapa por etapa</h2>
      <ol className="mt-6">
        {stages.map((stage) => {
          const current = year >= stage.from && year <= stage.to;
          return (
            <li
              key={stage.period}
              aria-current={current ? "step" : undefined}
              className="relative border-l-2 border-line pb-7 pl-6 last:border-transparent last:pb-0"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[7px] size-3 rounded-full border-2 ${current ? "border-accent bg-accent" : "border-logo-gray bg-white"}`}
              />
              <p className="flex flex-wrap items-center gap-x-3 font-display text-lg font-bold text-brand">
                {stage.period}
                {current && (
                  <span className="rounded-sm bg-brand px-2 py-0.5 font-sans text-xs font-semibold text-white">
                    Etapa atual
                  </span>
                )}
              </p>
              <p className="mt-0.5 text-muted">{stage.short}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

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
