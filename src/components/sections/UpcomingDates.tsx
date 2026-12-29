import { calendar } from "@/content/calendar";
import { monthLabel, pickMonth, shortDate, upcomingEvents } from "@/lib/calendar";
import { getToday } from "@/lib/today";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export async function UpcomingDates() {
  const today = await getToday();
  const current = pickMonth(calendar, today);
  if (!current) return null;
  const events = upcomingEvents(current, today);
  if (events.length === 0) return null;

  return (
    <Section
      id="calendario"
      title={`Obrigações de ${monthLabel(current.month)}`}
      intro="Próximos vencimentos de folha e tributos. As datas variam conforme regime, atividade e município: confirme o prazo da sua empresa."
    >
      <ul className="grid gap-x-10 md:grid-cols-2">
        {events.map((event) => (
          <li key={`${event.day}-${event.title}`} className="flex gap-5 border-t border-line py-4">
            <span className="w-16 shrink-0 font-display text-lg font-bold text-accent-strong">
              {shortDate(current.month, event.day)}
            </span>
            <span>
              <strong className="font-semibold text-brand">{event.title}</strong>
              {event.detail && <span className="block text-muted">{event.detail}</span>}
            </span>
          </li>
        ))}
      </ul>
      <TextLink href="/calendario" className="mt-6">
        Ver calendário completo
      </TextLink>
    </Section>
  );
}
