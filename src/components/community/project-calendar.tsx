"use client";

import Link from "next/link";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { events, eventDate, timeFormatter } from "@/data/community/demo";
import { isPublishedEvent, useDemo } from "./demo-state";

export function ProjectCalendar({ projectSlug }: { projectSlug: string }) {
  const { state } = useDemo();
  const projectEvents = [...events, ...state.customEvents]
    .filter(
      (event) =>
        event.project === projectSlug &&
        isPublishedEvent(event, state),
    )
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  const pendingCount = state.customEvents.filter(
    (event) => event.project === projectSlug && event.approvalStatus === "pending",
  ).length;

  return (
    <section className="c-panel project-calendar" aria-labelledby="project-calendar-title">
      <div className="project-calendar-heading">
        <div>
          <p className="eyebrow">FECHAS DEL PROYECTO</p>
          <h2 id="project-calendar-title">Calendario del proyecto</h2>
        </div>
        <CalendarDays size={28} strokeWidth={1.3} aria-hidden="true" />
      </div>
      <p className="fine-print">
        Aquí aparecen las fechas de sus pasos, encuentros y fases presenciales aceptadas por coordinación.
      </p>
      {projectEvents.length ? (
        <div className="project-calendar-list">
          {projectEvents.map((event) => (
            <article className="project-calendar-event" key={event.id}>
              <div className="project-calendar-date">
                <CalendarDays size={18} aria-hidden="true" />
                <strong>{eventDate(event)}</strong>
              </div>
              <div>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <span><Clock3 size={14} aria-hidden="true" /> {timeFormatter.format(new Date(event.start))} · <MapPin size={14} aria-hidden="true" /> {event.location}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="project-calendar-empty">Todavía no hay fechas aceptadas para este proyecto.</p>
      )}
      {state.session?.kind === "admin" && pendingCount ? (
        <p className="project-calendar-pending">Hay {pendingCount} fecha{pendingCount === 1 ? "" : "s"} pendiente{pendingCount === 1 ? "" : "s"} de aceptar en el calendario general.</p>
      ) : null}
      <Link className="text-link" href="/calendario">Ver calendario general</Link>
    </section>
  );
}
