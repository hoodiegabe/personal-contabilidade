import type { CalendarEvent, CalendarMonth } from "@/content/calendar";

const names = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

export function monthLabel(month: string) {
  const [year, number] = month.split("-").map(Number);
  return `${names[number - 1]} de ${year}`;
}

export function eventDate(month: string, day: number) {
  return `${month}-${String(day).padStart(2, "0")}`;
}

export function shortDate(month: string, day: number) {
  return `${String(day).padStart(2, "0")}/${month.slice(5)}`;
}

/**
 * Mês a exibir: o atual enquanto houver vencimentos pela frente; depois,
 * o próximo publicado. Sem nenhum dos dois, o calendário não aparece.
 */
export function pickMonth(months: CalendarMonth[], today: string) {
  const sorted = [...months].sort((a, b) => a.month.localeCompare(b.month));
  return (
    sorted.find(({ month, events }) =>
      events.some((event) => eventDate(month, event.day) >= today),
    ) ??
    sorted.find(({ month }) => month === today.slice(0, 7)) ??
    null
  );
}

export function upcomingEvents({ month, events }: CalendarMonth, today: string) {
  return events.filter(
    (event) => event.kind !== "feriado" && eventDate(month, event.day) >= today,
  );
}

export type DayCell = { day: number; events: CalendarEvent[] } | null;

export function monthWeeks({ month, events }: CalendarMonth): DayCell[][] {
  const [year, number] = month.split("-").map(Number);
  const offset = new Date(Date.UTC(year, number - 1, 1)).getUTCDay();
  const total = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const cells: DayCell[] = Array.from({ length: offset }, () => null);
  for (let day = 1; day <= total; day++) {
    cells.push({ day, events: events.filter((event) => event.day === day) });
  }
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}
