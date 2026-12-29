"use client";

import { useState } from "react";
import { kindLabels, type CalendarMonth, type EventKind } from "@/content/calendar";
import { monthLabel, monthWeeks, shortDate } from "@/lib/calendar";

const weekdays = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

const dayStyles: Record<EventKind, string> = {
  folha: "bg-brand text-white",
  tributo: "bg-accent text-white",
  feriado: "bg-line text-ink",
};
const dotStyles: Record<EventKind, string> = {
  folha: "bg-brand",
  tributo: "bg-accent",
  feriado: "bg-logo-gray",
};

export function MonthCalendar({ months, initial }: { months: CalendarMonth[]; initial: string }) {
  const [selected, setSelected] = useState(initial);
  const index = Math.max(0, months.findIndex(({ month }) => month === selected));
  const current = months[index];
  const label = monthLabel(current.month);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 aria-live="polite" className="text-3xl font-bold text-brand first-letter:uppercase">
          {label}
        </h2>
        {months.length > 1 && (
          <div className="flex gap-2">
            {[
              { text: "Mês anterior", target: months[index - 1] },
              { text: "Próximo mês", target: months[index + 1] },
            ].map(({ text, target }) => (
              <button
                key={text}
                type="button"
                disabled={!target}
                onClick={() => target && setSelected(target.month)}
                className="min-h-11 rounded-md border border-logo-gray px-4 font-semibold text-brand hover:border-accent disabled:opacity-40"
              >
                {text}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.55fr_1fr]">
        <div className="hidden md:block">
          <table className="w-full table-fixed border-separate border-spacing-1.5">
            <caption className="sr-only">Grade de {label}</caption>
            <thead>
              <tr>
                {weekdays.map((day) => (
                  <th key={day} scope="col" className="pb-1 text-sm font-semibold text-muted">
                    <abbr title={day} className="no-underline first-letter:uppercase">
                      {day.slice(0, 3)}
                    </abbr>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthWeeks(current).map((week, row) => (
                <tr key={row}>
                  {week.map((cell, column) =>
                    cell ? (
                      <td
                        key={column}
                        className={`h-20 rounded-md p-2 align-top ${cell.events[0] ? dayStyles[cell.events[0].kind] : "bg-surface text-muted"}`}
                      >
                        <span className="font-display font-bold">{cell.day}</span>
                        {cell.events.map((event) => (
                          <span key={event.title} className="block text-xs leading-snug font-semibold">
                            {event.short}
                          </span>
                        ))}
                      </td>
                    ) : (
                      <td key={column} />
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {(Object.keys(kindLabels) as EventKind[]).map((kind) => (
              <li key={kind} className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-3 rounded-sm ${dotStyles[kind]}`} />
                {kindLabels[kind]}
              </li>
            ))}
          </ul>
        </div>

        <ul>
          {current.events.map((event) => (
            <li key={`${event.day}-${event.title}`} className="flex gap-5 border-b border-line py-3.5 first:pt-0">
              <span className="w-14 shrink-0 font-display font-bold text-accent-strong">
                {shortDate(current.month, event.day)}
              </span>
              <span>
                <strong className="font-semibold text-brand">{event.title}</strong>
                {event.detail && <span className="block text-sm text-muted">{event.detail}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
