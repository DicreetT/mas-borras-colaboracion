"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileText, MessageCircle, Send, UsersRound } from "lucide-react";
import type { CommunityTask } from "@/domain/community/types";
import { ParticipationButton, useDemo } from "./demo-state";

type RoomMessage = { id: number; author: string; text: string };

export function TaskCollaborationRoom({
  task,
  projectTitle,
}: {
  task: CommunityTask;
  projectTitle: string;
}) {
  const { state } = useDemo();
  const joined = state.tasks.includes(task.id);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<RoomMessage[]>([
    {
      id: 1,
      author: task.responsible,
      text: "Gracias por acercarte. Deja aquí tu saludo y te indicaremos el siguiente paso para colaborar.",
    },
  ]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: Date.now(), author: "Tú", text }]);
    setDraft("");
  }

  return (
    <>
      <Link className="text-link back-link" href={`/proyectos/${task.project}`}>
        Volver al proyecto
      </Link>
      <div className="collaboration-room-heading">
        <div>
          <p className="eyebrow">ESPACIO DE COLABORACIÓN</p>
          <h1>{task.title}</h1>
          <p>{projectTitle}</p>
        </div>
        <MessageCircle size={42} strokeWidth={1.2} aria-hidden="true" />
      </div>
      <div className="collaboration-room-grid">
        <main>
          <section className="c-panel room-intro-panel">
            <p>{task.description}</p>
            <p className="fine-print">Este espacio reúne a quienes colaboran en esta acción. Aquí se acuerdan tareas, dudas y próximos pasos antes de llevar nada al calendario general.</p>
            <ParticipationButton
              bucket="tasks"
              id={task.id}
              label="Quiero colaborar en esta acción"
              activeLabel="Ya estoy colaborando"
            />
            {joined ? <p className="room-joined"><CheckCircle2 size={17} aria-hidden="true" /> Ya formas parte de este espacio.</p> : null}
          </section>
          <section className="c-panel room-section">
            <div className="room-section-heading"><MessageCircle size={23} aria-hidden="true" /><h2>Foro de esta acción</h2></div>
            <p className="fine-print room-forum-note">Deja tu saludo en el foro y el equipo te indicará el siguiente paso para colaborar.</p>
            <div className="room-messages">
              {messages.map((message) => <article className="room-message" key={message.id}><strong>{message.author}</strong><p>{message.text}</p></article>)}
            </div>
            <form className="room-message-form" onSubmit={sendMessage}>
              <label htmlFor="room-message">Escribe al equipo</label>
              <textarea id="room-message" value={draft} onChange={(event) => setDraft(event.target.value)} rows={3} maxLength={500} placeholder="Por ejemplo: tengo una idea para la actividad..." />
              <button className="c-button" type="submit"><Send size={17} aria-hidden="true" /> Publicar en el foro</button>
            </form>
            <p className="fine-print">Demo local: el mensaje se queda en esta vista del navegador y no se envía todavía.</p>
          </section>
        </main>
        <aside>
          <section className="c-panel room-side-panel">
            <div className="room-section-heading"><UsersRound size={23} aria-hidden="true" /><h2>Personas y coordinación</h2></div>
            <p><strong>Acompaña:</strong> {task.responsible}</p>
            <p className="fine-print">La persona responsable organiza el siguiente paso y confirma si hace falta una reunión presencial.</p>
          </section>
          <section className="c-panel room-side-panel">
            <div className="room-section-heading"><FileText size={23} aria-hidden="true" /><h2>Materiales compartidos</h2></div>
            <p>Los enlaces, lecturas y documentos de esta acción se pueden reunir aquí.</p>
            <Link className="text-link" href="/biblioteca">Abrir la biblioteca</Link>
            <p className="fine-print">Cuando conectemos almacenamiento real, este será el lugar para adjuntar documentos del equipo.</p>
          </section>
        </aside>
      </div>
    </>
  );
}
