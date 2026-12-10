export const dynamic = "force-dynamic";

import { PageIntro } from "@/components/community/shared";
import { CommunityCalendar } from "@/components/community/calendar";
import { AdminCalendar } from "@/components/community/admin-calendar";
export const metadata = { title: "Calendario" };
export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ mes?: string }>;
}) {
  const { mes } = await searchParams;
  const currentMonth = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
  }).format(new Date());
  const month =
    mes && /^(20\d{2})-(0[1-9]|1[0-2])$/.test(mes) ? mes : currentMonth;
  return (
    <>
      <PageIntro
        eyebrow="TIEMPO PARA COMPARTIR"
        title="Nuestros próximos encuentros"
      >
        <p>
          Conversaciones, mañanas en el jardín y momentos para escucharnos.
          Todas las fechas son ficticias y se muestran en horario de Madrid.
        </p>
      </PageIntro>
      <CommunityCalendar key={month} initialMonth={month} />
      <AdminCalendar />
    </>
  );
}
