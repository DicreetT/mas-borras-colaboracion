"use client";

import Link from "next/link";
import { Check, Circle } from "lucide-react";
import type { CommunityProject, CommunityTask } from "@/domain/community/types";
import { getProjectMilestones, useDemo } from "./demo-state";

export function ProjectStepBoard({
  project,
  tasks,
}: {
  project: CommunityProject;
  tasks: CommunityTask[];
}) {
  const { state } = useDemo();
  const milestones = getProjectMilestones(project.slug, project.milestones, state);
  return (
    <section className="project-path" aria-labelledby="project-path-title">
      <div className="section-heading project-path-heading">
        <div>
          <p className="eyebrow">EL CAMINO DEL PROYECTO</p>
          <h2 id="project-path-title">Pasos para llevarlo a cabo</h2>
          <p>Cada paso tiene un foro para proponer, apoyar y conversar las ideas del equipo.</p>
        </div>
      </div>
      <div className="project-step-list">
        {milestones.map((milestone, index) => {
          const stepTasks = tasks.filter((task) => task.milestoneId === milestone.id);
          const completed = milestone.completed || state.completedMilestones.includes(`${project.slug}:${milestone.id}`);
          const href = `/proyectos/${encodeURIComponent(project.slug)}/pasos/${encodeURIComponent(milestone.id)}`;
          return (
            <article className="project-step" key={milestone.id}>
              <div className="project-step-marker" aria-hidden="true">
                {completed ? <Check size={18} /> : <Circle size={16} />}
              </div>
              <div className="project-step-body">
                <div className="project-step-title">
                  <div>
                    <span className="project-step-number">Paso {index + 1}</span>
                    <h3>
                      <Link href={href}>{milestone.title}</Link>
                    </h3>
                  </div>
                  <span className={`step-state ${completed ? "done" : ""}`}>
                    {completed ? "Completado" : "Pendiente"}
                  </span>
                </div>
                <p className="project-step-description">
                  {milestone.description ?? stepTasks[0]?.description ?? "Un espacio para construir este paso entre todas las personas que participan."}
                </p>
                {completed ? (
                  <span className="step-forum-cta step-forum-cta-closed" aria-label="Paso cerrado">
                    Paso cerrado · sin nuevas ideas
                  </span>
                ) : (
                  <Link className="c-button secondary step-forum-cta" href={href}>
                    Quiero colaborar en este paso →
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="project-path-note">
        Las ideas y conversaciones de cada paso viven dentro de su foro.
      </p>
    </section>
  );
}
