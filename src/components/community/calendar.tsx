"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { events, eventDate, teams, timeFormatter } from "@/data/community/demo";
import { EmptyState } from "./shared";
import { isPublishedEvent, ParticipationButton, useDemo } from "./demo-state";
const madridDate = (date: string) =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
export function CommunityCalendar({ initialMonth }: { initialMonth: string }) {
  const { state } = useDemo();
  const [month, setMonth] = useState(initialMonth);
  const [team, setTeam] = useState("");
  const [view, setView] = useState("month");
  const [year, monthNumber] = month.split("-").map(Number);
  const firstDay = new Date(Date.UTC(year, monthNumber - 1, 1));
  const monthLabel = new Intl.DateTimeFormat("es-ES", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(firstDay);
  const dayCount = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const offset = (firstDay.getUTCDay() + 6) % 7;
  const cells = Array.from(
    { length: Math.ceil((dayCount + offset) / 7) * 7 },
    (_, index) => {
      const day = index - offset + 1;
      return day > 0 && day <= dayCount ? day : null;
    },
  );
  const allEvents = [...events, ...state.customEvents].filter((event) => isPublishedEvent(event, state));
  const filtered = allEvents
    .filter(
      (event) =>
        (!team || event.team === team) &&
        madridDate(event.start).startsWith(month),
    )
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  function move(amount: number) {
    const date = new Date(Date.UTC(year, monthNumber - 1 + amount, 1));
    setMonth(
      `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`,
    );
  }
  return (
    <>
      <div className="calendar-toolbar">
        <div className="month-navigation">
          <button
            className="icon-button"
            aria-label="Mes anterior"
            onClick={() => move(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <h2 aria-live="polite">{monthLabel}</h2>
          <button
            className="icon-button"
            aria-label="Mes siguiente"
            onClick={() => move(1)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
        <label>
          Equipo
          <select value={team} onChange={(e) => setTeam(e.target.value)}>
            <option value="">Todos los equipos</option>
            {teams.map((team) => (
              <option value={team.slug} key={team.slug}>
                {team.name}
              </option>
            ))}
          </select>
        </label>
        <div
          className="segmented"
          role="group"
          aria-label="Vista del calendario"
        >
          <button
            onClick={() => setView("month")}
            aria-pressed={view === "month"}
          >
            Mes
          </button>
          <button
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
          >
            Lista
          </button>
        </div>
      </div>
      {view === "month" ? (
        <div className="calendar-scroll">
          <table className="community-calendar">
            <caption className="sr-only">
              Encuentros de {monthLabel}, horario de Madrid
            </caption>
            <thead>
              <tr>
                {[
                  "Lunes",
                  "Martes",
                  "Miércoles",
                  "Jueves",
                  "Viernes",
                  "Sábado",
                  "Domingo",
                ].map((day) => (
                  <th scope="col" key={day}>
                    <span className="day-full">{day}</span>
                    <abbr className="day-abbr" title={day}>
                      {day.slice(0, 1)}
                    </abbr>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: cells.length / 7 }, (_, week) => (
                <tr key={week}>
                  {cells.slice(week * 7, week * 7 + 7).map((day, i) => (
                    <td key={i} className={day ? "" : "outside-month"}>
                      {day ? (
                        <>
                          <span className="day-number">{day}</span>
                          {filtered
                            .filter(
                              (event) =>
                                Number(madridDate(event.start).slice(-2)) ===
                                day,
                            )
                            .map((event) => (
                              <a
                                key={event.id}
                                href={`#${event.id}`}
                                className={`calendar-event team-${event.team}`}
                                aria-label={`${event.title}, ${eventDate(event)}, ver detalles`}
                              >
                                <span>
                                  {timeFormatter.format(new Date(event.start))}
                                </span>
                                <span className="calendar-event-title">
                                  {event.title}
                                </span>
                                <span className="sr-only">, ver detalles</span>
                              </a>
                            ))}
                        </>
                      ) : null}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      <p className="result-count" role="status">
        {filtered.length}{" "}
        {filtered.length === 1
          ? "encuentro en"
          : "encuentros en"}{" "}
        {monthLabel}. Zona horaria: Europe/Madrid.
      </p>
      <div className="event-detail-list">
        {filtered.map((event) => (
          <article
            id={event.id}
            className="c-panel event-detail"
            key={event.id}
          >
            <p className="eyebrow">
              {event.team === "general"
                ? "Toda la comunidad"
                : teams.find((team) => team.slug === event.team)?.name ?? "Encuentro"}
            </p>
            <h2>{event.title}</h2>
            <p>
              <strong>
                {eventDate(event)} – {timeFormatter.format(new Date(event.end))}
              </strong>
            </p>
            <p>{event.description}</p>
            <p className="location">
              <MapPin size={20} aria-hidden="true" />
              {event.location}
            </p>
            <ParticipationButton
              bucket="events"
              id={event.id}
              label="Confirmar asistencia de ejemplo"
              activeLabel="Retirar mi asistencia"
            />
          </article>
        ))}
      </div>
      {!filtered.length ? (
        <EmptyState>
          Este mes no tiene encuentros publicados para la selección actual.
          Puedes cambiar de mes o equipo.
        </EmptyState>
      ) : null}
    </>
  );
}
