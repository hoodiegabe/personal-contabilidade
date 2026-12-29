import { calendar } from "@/content/calendar";
import { pickMonth } from "@/lib/calendar";
import { pageMetadata } from "@/lib/metadata";
import { getToday } from "@/lib/today";
import { Container, PageHeader } from "@/components/ui/Section";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { MonthCalendar } from "@/components/sections/MonthCalendar";

export const metadata = pageMetadata(
  "Calendário de obrigações",
  "Calendário mensal com vencimentos de folha, INSS, FGTS, Simples Nacional, ICMS, IRPJ, CSLL e outros tributos.",
  "/calendario",
);

export default async function CalendarPage() {
  const current = pickMonth(calendar, await getToday());
  return (
    <>
      <PageHeader
        title="Calendário de obrigações"
        intro="Principais vencimentos de folha e tributos do mês. As datas variam conforme regime, atividade e município: confirme o prazo da sua empresa."
      />
      <Container className="py-14 sm:py-20">
        {current ? (
          <MonthCalendar
            months={[...calendar].sort((a, b) => a.month.localeCompare(b.month))}
            initial={current.month}
          />
        ) : (
          <p className="text-lg text-muted">O calendário deste mês está em atualização. Consulte os prazos pelo WhatsApp.</p>
        )}
      </Container>
      <ClosingCta
        title="Dúvida sobre um vencimento?"
        text="Confirme o prazo da sua empresa com a nossa equipe."
        label="Perguntar no WhatsApp"
        message="Olá! Vim pelo site e tenho uma dúvida sobre um vencimento."
      />
    </>
  );
}
