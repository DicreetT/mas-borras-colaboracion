"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowUp, Check, MessageCircle, Plus, Send, Trash2 } from "lucide-react";
import type { CommunityProject, Milestone } from "@/domain/community/types";
import { tasks } from "@/data/community/demo";
import { getProjectMilestones, useDemo } from "./demo-state";

type ForumComment = { id: number; author: string; text: string };

export function StepForum({
  project,
  milestone,
}: {
  project: CommunityProject;
  milestone: Milestone;
}) {
  const { state, completeMilestone, removeProposal, voteProposal } = useDemo();
  const currentMilestone = getProjectMilestones(project.slug, project.milestones, state).find((item) => item.id === milestone.id);
  const step = currentMilestone ?? { ...milestone, completed: true };
  const deleted = !currentMilestone;
  const ideas = deleted ? [] : state.proposals.filter(
    (proposal) => proposal.project === project.slug && proposal.stepId === step.id,
  );
  const stepTasks = tasks.filter(
    (task) => task.project === project.slug && task.milestoneId === step.id,
  );
  const [votes, setVotes] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState("");
  const [comments, setComments] = useState<ForumComment[]>([]);
  const isComplete = deleted || step.completed || state.completedMilestones.includes(`${project.slug}:${step.id}`);

  function toggleVote(id: string) {
    setVotes((current) => {
      const next = !current[id];
      voteProposal(id, next ? 1 : -1);
      return { ...current, [id]: next };
    });
  }

  function publishComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((current) => [...current, { id: Date.now(), author: "Tú", text }]);
    setDraft("");
  }

  return (
    <>
      <Link className="text-link back-link" href={`/proyectos/${project.slug}`}>
        Volver al proyecto
      </Link>
      <div className="step-forum-heading">
        <div>
          <p className="eyebrow">FORO DEL PASO</p>
          <h1>{step.title}</h1>
          <p>{project.title}</p>
        </div>
        <MessageCircle size={42} strokeWidth={1.2} aria-hidden="true" />
      </div>
      <section className="c-panel step-forum-intro">
        <p>
          Este paso se construye entre quienes participan. Puedes proponer una idea,
          apoyar la que te parezca más útil y explicar en el foro qué mejorarías.
        </p>
        {stepTasks.length ? (
          <p className="fine-print">
            El equipo ya ha señalado {stepTasks.length === 1 ? "una acción orientativa" : `${stepTasks.length} acciones orientativas`} para empezar.
          </p>
        ) : null}
        {!isComplete ? (
          <Link
            className="c-button"
            href={`/propuestas/nueva?proyecto=${encodeURIComponent(project.slug)}&paso=${encodeURIComponent(step.id)}`}
          >
            <Plus size={17} aria-hidden="true" />
            Proponer una idea
          </Link>
        ) : (
          <p className="step-forum-closed-note"><Check size={17} aria-hidden="true" /> El foro está cerrado para nuevas ideas porque el equipo ya finalizó este paso.</p>
        )}
        <div className={`step-completion ${isComplete ? "complete" : ""}`}>
          {isComplete ? (
            <p><Check size={17} aria-hidden="true" /> Este paso ya está marcado como completado.</p>
          ) : (
            <button className="c-button secondary" type="button" onClick={() => completeMilestone(project.slug, step.id)}>
              <Check size={17} aria-hidden="true" /> Dar este paso por finalizado
            </button>
          )}
        </div>
      </section>
      <section className="c-panel step-forum-ideas">
        <div className="section-toolbar">
          <div>
            <p className="eyebrow">IDEAS DEL PASO</p>
            <h2>Lo que estamos pensando</h2>
          </div>
          <span className="fine-print">{ideas.length} {ideas.length === 1 ? "idea" : "ideas"}</span>
        </div>
        {ideas.length ? (
          <div className="step-idea-list">
            {ideas.map((idea) => {
              const supported = Boolean(votes[idea.id]);
              return (
                <article className="step-idea-card" key={idea.id}>
                  <div className="step-idea-copy">
                    <div className="step-idea-title">
                      <h3>{idea.title}</h3>
                      <span className={`step-idea-status ${idea.status === "accepted" ? "accepted" : ""}`}>
                        {idea.status === "accepted" ? "Aceptada" : "En conversación"}
                      </span>
                    </div>
                    <p>{idea.description}</p>
                    {idea.purpose ? <small>{idea.purpose}</small> : null}
                    {(!idea.author || idea.author === (state.session?.name ?? "Tú")) ? (
                      <button className="forum-delete-button" type="button" onClick={() => removeProposal(idea.id)}>
                        <Trash2 size={14} aria-hidden="true" /> Eliminar mi idea
                      </button>
                    ) : null}
                  </div>
                  <button
                    className={`step-vote-button ${supported ? "supported" : ""}`}
                    type="button"
                    aria-pressed={supported}
                    disabled={isComplete}
                    onClick={() => toggleVote(idea.id)}
                  >
                    <ArrowUp size={17} aria-hidden="true" />
                    {isComplete ? "Paso cerrado" : supported ? "Apoyada" : "Apoyar"}
                    <span>{state.voteCounts[idea.id] ?? 0}</span>
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="step-forum-empty">
            <p>{isComplete ? "Este paso se cerró sin ideas publicadas." : "Aún no hay ideas para este paso. Puedes abrir la conversación."}</p>
            {!isComplete ? (
            <Link className="text-link" href={`/propuestas/nueva?proyecto=${encodeURIComponent(project.slug)}&paso=${encodeURIComponent(step.id)}`}>
                Ser la primera persona en proponer una idea
              </Link>
            ) : null}
          </div>
        )}
      </section>
      <section className="c-panel step-forum-comments">
        <div className="room-section-heading">
          <MessageCircle size={23} aria-hidden="true" />
          <h2>Conversación del paso</h2>
        </div>
        <p className="fine-print">Comenta qué te convence, qué cambiarías o cómo podríamos unir varias ideas.</p>
        <div className="step-comment-list">
          {comments.length ? comments.map((comment) => (
            <article className="step-comment" key={comment.id}>
              <strong>{comment.author}</strong>
              <p>{comment.text}</p>
              {comment.author === "Tú" ? (
                <button className="forum-delete-button" type="button" onClick={() => setComments((current) => current.filter((item) => item.id !== comment.id))}>
                  <Trash2 size={14} aria-hidden="true" /> Eliminar comentario
                </button>
              ) : null}
            </article>
          )) : <p className="step-forum-empty">Todavía no hay comentarios. Puedes dejar el primero.</p>}
        </div>
        <form className="room-message-form" onSubmit={publishComment}>
          <label htmlFor="step-forum-comment">Escribe en el foro</label>
          <textarea
            id="step-forum-comment"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            rows={3}
            maxLength={700}
            placeholder="Por ejemplo: me gusta esta idea y añadiría..."
          />
          <button className="c-button" type="submit">
            <Send size={17} aria-hidden="true" />
            Publicar comentario
          </button>
        </form>
        <p className="fine-print">Demo local: las reacciones y comentarios se quedan en esta vista del navegador.</p>
      </section>
    </>
  );
}
