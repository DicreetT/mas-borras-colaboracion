"use client";
import { improvements, projects, tasks } from "@/data/community/demo";
import { TaskCard } from "./task-card";
import { EmptyState, ImprovementCard } from "./shared";
export function CollaborationExplorer() {
  const matching = tasks;
  const grouped = projects
    .map((project) => ({
      project,
      tasks: matching.filter((task) => task.project === project.slug),
    }))
    .filter(({ tasks: projectTasks }) => projectTasks.length);
  return (
    <>
      <section className="c-panel collaboration-improvements" aria-labelledby="collaboration-improvements-title">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">CUIDADOS CONCRETOS</p>
            <h2 id="collaboration-improvements-title">Cuidados y mejoras del Mas</h2>
          </div>
          <span className="field-help">Puedes conocer cada propuesta y su avance</span>
        </div>
        <div className="improvement-stack home-scroll-list">
          {improvements.map((improvement) => <ImprovementCard key={improvement.slug} improvement={improvement} compact />)}
        </div>
      </section>
      <div className="section-toolbar">
        <h2>Oportunidades por proyecto</h2>
      </div>
      <p role="status" className="result-count">
        {matching.length}{" "}
        {matching.length === 1
          ? "oportunidad de ejemplo"
          : "oportunidades de ejemplo"}
        {" abiertas."}
      </p>
      <div className="opportunity-projects">
        {grouped.map(({ project, tasks: projectTasks }) => (
          <details className="opportunity-project" key={project.slug}>
            <summary>
              <span>
                <strong>{project.title}</strong>
                <small>{project.summary}</small>
              </span>
              <em>{projectTasks.length} {projectTasks.length === 1 ? "oportunidad" : "oportunidades"}</em>
            </summary>
            <div className="opportunity-task-list">
              {projectTasks.map((task) => <TaskCard task={task} key={task.id} />)}
            </div>
          </details>
        ))}
      </div>
      {!matching.length ? (
        <EmptyState>
          Aún no hay oportunidades publicadas. Puedes volver más adelante o compartir una idea.
        </EmptyState>
      ) : null}
    </>
  );
}
