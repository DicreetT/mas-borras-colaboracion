"use client";

import { useState, type FormEvent } from "react";
import { CalendarPlus } from "lucide-react";
import { teams } from "@/data/community/demo";
import { useDemo } from "./demo-state";

export function AdminCalendar() {
  const { state, addEvent, reviewEvent } = useDemo();
  const [message, setMessage] = useState("");
  const directPendingEvents = state.customEvents.filter((event) => event.approvalStatus === "pending" && !event.dateRequestId);
  if (state.session?.kind !== "admin") return null;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (key: string) => String(form.get(key) ?? "").trim();
    const title = read("title");
    const date = read("date");
    const startTime = read("start") || "12:00";
    const endTime = read("end") || "13:00";
    if (!title || !date) {
      setMessage("Indica al menos un título y una fecha.");
      return;
    }
    const id = `admin-${crypto.randomUUID()}`;
    const saved = addEvent({
      id,
      title,
      description: read("description") || "Evento añadido por administración.",
      team: read("team") || "general",
      start: new Date(`${date}T${startTime}:00`).toISOString(),
      end: new Date(`${date}T${endTime}:00`).toISOString(),
      location: read("location") || "Por confirmar",
      source: "admin",
      approvalStatus: "accepted",
    });
    if (saved) {
      event.currentTarget.reset();
      setMessage("Evento guardado en el calendario local.");
    } else {
      setMessage("No se pudo guardar este evento en la demo.");
    }
  }
  return (
    <section className="c-panel admin-calendar">
      <div className="stay-options-heading">
        <div>
          <p className="eyebrow">ADMINISTRACIÓN LOCAL</p>
          <h2>Planificar un evento</h2>
        </div>
        <CalendarPlus size={30} strokeWidth={1.3} aria-hidden="true" />
      </div>
      <p>
        Añade reuniones de todos los grupos, avisos comunes o fechas de una actividad. En la demo se guardan en este navegador y aparecen para cualquier visitante de esta sesión local.
      </p>
      <form className="admin-event-form" onSubmit={submit}>
        <label>Título<input name="title" maxLength={120} required placeholder="Por ejemplo, reunión de todos los equipos" /></label>
        <div className="form-two-columns">
          <label>Fecha<input name="date" type="date" required /></label>
          <label>Equipo
            <select name="team" defaultValue="general">
              <option value="general">Toda la comunidad</option>
              {teams.map((team) => <option key={team.slug} value={team.slug}>{team.name}</option>)}
            </select>
          </label>
          <label>Empieza<input name="start" type="time" defaultValue="12:00" /></label>
          <label>Termina<input name="end" type="time" defaultValue="13:00" /></label>
        </div>
        <label>Lugar o enlace<input name="location" maxLength={180} placeholder="Encuentro online · enlace pendiente" /></label>
        <label>Descripción<textarea name="description" rows={3} maxLength={1000} placeholder="Qué conviene compartir con los grupos" /></label>
        <button className="c-button" type="submit">Añadir al calendario</button>
        <p className="action-message" role="status">{message}</p>
      </form>
      <div className="calendar-approval-list">
        <h3>Fechas pendientes de aceptar</h3>
        {directPendingEvents.length ? (
          directPendingEvents.map((event) => (
            <div className="calendar-approval-item" key={event.id}>
              <div>
                <strong>{event.title}</strong>
                <span>{new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "Europe/Madrid" }).format(new Date(event.start))} · {event.location}</span>
              </div>
              <button className="c-button secondary" type="button" onClick={() => reviewEvent(event.id, "accepted")}>Aceptar fecha</button>
            </div>
          ))
        ) : <p className="fine-print">No hay fechas directas pendientes. Las fechas de proyectos e ideas se revisan en las bandejas de solicitudes de Mi espacio.</p>}
      </div>
    </section>
  );
}
