/**
 * Calendário mensal de obrigações.
 *
 * Para publicar um novo mês, copie um bloco, troque `month` (AAAA-MM) e
 * confira cada data. O site escolhe sozinho o mês a exibir.
 *
 * ATENÇÃO: a CBS substitui PIS e Cofins nos fatos geradores de 2027. O vencimento
 * de 25/01/2027 ainda é de PIS/Cofins (competência 12/2026). De fevereiro
 * em diante, confira o vencimento da CBS antes de publicar.
 */
export type EventKind = "folha" | "tributo" | "feriado";

export type CalendarEvent = {
  day: number;
  /** Nome completo, usado na lista. */
  title: string;
  /** Nome curto, usado na grade. */
  short: string;
  detail?: string;
  kind: EventKind;
};

export type CalendarMonth = { month: string; events: CalendarEvent[] };

export const kindLabels: Record<EventKind, string> = {
  folha: "Folha de pagamento",
  tributo: "Tributos e encargos",
  feriado: "Feriado",
};

export const calendar: CalendarMonth[] = [
  {
    month: "2027-01",
    events: [
      { day: 1, title: "Feriado: Ano-Novo", short: "Ano-Novo", kind: "feriado" },
      { day: 7, title: "Pagamento dos salários", short: "Salários", detail: "5º dia útil", kind: "folha" },
      { day: 12, title: "ICMS", short: "ICMS", detail: "varia conforme a atividade", kind: "tributo" },
      { day: 20, title: "INSS e FGTS", short: "INSS e FGTS", detail: "competência 12/2026", kind: "tributo" },
      { day: 20, title: "Simples Nacional", short: "DAS", detail: "DAS, competência 12/2026", kind: "tributo" },
      { day: 25, title: "PIS e Cofins", short: "PIS e Cofins", detail: "competência 12/2026", kind: "tributo" },
      { day: 29, title: "IRPJ e CSLL", short: "IRPJ e CSLL", detail: "4º trimestre de 2026", kind: "tributo" },
    ],
  },
];
